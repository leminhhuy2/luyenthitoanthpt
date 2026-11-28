-- =====================================================================
-- WEBLUYENTHI v4.8 — P0-1: TRUE SERVER-SIDE GRADING & HARDENED RLS
-- Chạy 1 lần trong Supabase -> SQL Editor -> New query -> Run
-- =====================================================================

-- 1. Khóa quyền ghi trực tiếp từ trình duyệt vào bảng điểm & bảng đáp án
revoke update on public.profiles from anon, authenticated;
revoke insert, update, delete on public.exam_attempts from anon, authenticated;

-- Đảm bảo học sinh chỉ được xem lịch sử điểm của chính mình, giáo viên xem tất cả
alter table public.exam_attempts enable row level security;
drop policy if exists "Học sinh tự ghi điểm trực tiếp" on public.exam_attempts;
drop policy if exists "Users can insert own exam attempts" on public.exam_attempts;
drop policy if exists "Học sinh xem điểm của mình" on public.exam_attempts;
create policy "Học sinh xem điểm của mình" on public.exam_attempts
  for select using (auth.uid() = user_id or public.is_teacher());

-- 2. Bảng đáp án bảo mật phía Server (Học sinh KHÔNG có quyền SELECT)
create table if not exists public.exam_answer_keys (
  exam_id text primary key,
  scoring_config jsonb not null default '{"part1PointPerQuestion":0.25,"part3PointPerQuestion":0.5}'::jsonb,
  answers jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

alter table public.exam_answer_keys enable row level security;
revoke all on public.exam_answer_keys from anon, authenticated;
drop policy if exists "Chỉ giáo viên quản lý đáp án server" on public.exam_answer_keys;
create policy "Chỉ giáo viên quản lý đáp án server" on public.exam_answer_keys
  for all using (public.is_teacher());

-- 3. Hàm phụ trợ chuyển đổi số thập phân / phân số (vd: '4,5', '4.5', '9/2') trên Server
create or replace function public.wl_parse_math_num(p_raw text)
returns numeric
language plpgsql
immutable
as $$
declare
  v_clean text;
  v_parts text[];
  v_num numeric;
  v_den numeric;
begin
  if p_raw is null then return null; end if;
  v_clean := replace(trim(p_raw), ',', '.');
  v_clean := regexp_replace(v_clean, '\s+', '', 'g');
  if v_clean = '' then return null; end if;

  if position('/' in v_clean) > 0 then
    v_parts := string_to_array(v_clean, '/');
    if array_length(v_parts, 1) = 2 then
      v_num := v_parts[1]::numeric;
      v_den := v_parts[2]::numeric;
      if v_den <> 0 then
        return v_num / v_den;
      end if;
    end if;
    return null;
  end if;

  return v_clean::numeric;
exception when others then
  return null;
end;
$$;

-- 4. Hàm RPC chấm điểm thực sự phía Server (KHÔNG tin điểm tính từ trình duyệt ở chế độ thi)
drop function if exists public.grade_exam_attempt(text, text, int, jsonb, int, numeric, numeric, numeric, numeric, numeric, jsonb);

create or replace function public.grade_exam_attempt(
  p_exam_id text,
  p_exam_title text,
  p_grade int,
  p_answers jsonb,
  p_time_spent_seconds int,
  p_exam_mode text default 'practice',
  p_fallback_total numeric default 0,
  p_fallback_p1 numeric default 0,
  p_fallback_p2 numeric default 0,
  p_fallback_p3 numeric default 0,
  p_fallback_p4 numeric default 0,
  p_wrong_questions jsonb default '[]'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_key record;
  v_p1_pts numeric := 0.25;
  v_p3_pts numeric := 0.5;
  v_s1 numeric := 0;
  v_s2 numeric := 0;
  v_s3 numeric := 0;
  v_s4 numeric := 0;
  v_total numeric := 0;
  v_graded_on_server boolean := false;
  v_wrong jsonb := '[]'::jsonb;
  v_qid text;
  v_expected jsonb;
  v_user_val text;
  v_exp_arr text[];
  v_matched int;
  v_i int;
  v_sub_user text;
  v_sub_exp text;
  v_num_user numeric;
  v_num_exp numeric;
begin
  if v_uid is null then
    raise exception 'Chưa đăng nhập tài khoản';
  end if;

  select * into v_key from public.exam_answer_keys where exam_id = p_exam_id;

  if v_key.exam_id is not null then
    v_graded_on_server := true;
    v_p1_pts := coalesce((v_key.scoring_config->>'part1PointPerQuestion')::numeric, 0.25);
    v_p3_pts := coalesce((v_key.scoring_config->>'part3PointPerQuestion')::numeric, 0.5);

    -- Chấm Phần I (Trắc nghiệm 4 lựa chọn)
    for v_qid, v_expected in
      select key, value from jsonb_each(coalesce(v_key.answers->'part1', '{}'::jsonb))
    loop
      v_user_val := p_answers->'part1'->>v_qid;
      if v_user_val is not null and trim(v_user_val) = trim(v_expected #>> '{}') then
        v_s1 := v_s1 + v_p1_pts;
      else
        v_wrong := v_wrong || to_jsonb(v_qid);
      end if;
    end loop;

    -- Chấm Phần II (Đúng/Sai 4 ý: 0.1 / 0.25 / 0.5 / 1.0 điểm)
    for v_qid, v_expected in
      select key, value from jsonb_each(coalesce(v_key.answers->'part2', '{}'::jsonb))
    loop
      v_exp_arr := string_to_array(upper(replace(v_expected #>> '{}', ' ', '')), ',');
      v_matched := 0;
      for v_i in 0..3 loop
        v_sub_exp := coalesce(v_exp_arr[v_i + 1], '');
        v_sub_user := upper(coalesce(
          p_answers->'part2'->v_qid->>(v_i::text),
          p_answers->'part2'->v_qid->>chr(97 + v_i),
          ''
        ));
        if (v_sub_user in ('TRUE', 'T', 'Đ', '1') and v_sub_exp in ('TRUE', 'T', 'Đ', '1'))
           or (v_sub_user in ('FALSE', 'F', 'S', '0') and v_sub_exp in ('FALSE', 'F', 'S', '0')) then
          v_matched := v_matched + 1;
        end if;
      end loop;

      if v_matched = 1 then v_s2 := v_s2 + 0.1;
      elsif v_matched = 2 then v_s2 := v_s2 + 0.25;
      elsif v_matched = 3 then v_s2 := v_s2 + 0.5;
      elsif v_matched = 4 then v_s2 := v_s2 + 1.0;
      end if;

      if v_matched < 4 then
        v_wrong := v_wrong || to_jsonb(v_qid);
      end if;
    end loop;

    -- Chấm Phần III (Trả lời ngắn: hỗ trợ số thập phân, dấu phẩy và phân số)
    for v_qid, v_expected in
      select key, value from jsonb_each(coalesce(v_key.answers->'part3', '{}'::jsonb))
    loop
      v_user_val := p_answers->'part3'->>v_qid;
      v_num_user := public.wl_parse_math_num(v_user_val);
      v_num_exp := public.wl_parse_math_num(v_expected #>> '{}');
      if v_num_user is not null and v_num_exp is not null and abs(v_num_user - v_num_exp) <= 0.001 then
        v_s3 := v_s3 + v_p3_pts;
      elsif v_user_val is not null and lower(trim(v_user_val)) = lower(trim(v_expected #>> '{}')) then
        v_s3 := v_s3 + v_p3_pts;
      else
        v_wrong := v_wrong || to_jsonb(v_qid);
      end if;
    end loop;

    -- Phần IV (Tự luận tự chấm, chỉ chấp nhận trong khoảng [0, 4] cho chế độ luyện tập)
    if lower(coalesce(p_exam_mode, 'practice')) <> 'strict' then
      v_s4 := least(4.0, greatest(0, coalesce(p_fallback_p4, 0)));
    end if;

    v_total := round(v_s1 + v_s2 + v_s3 + v_s4, 2);
  else
    -- Chế độ phòng thi thật KHÔNG BAO GIỜ chấp nhận điểm gửi từ trình duyệt nếu thiếu answer key
    if lower(coalesce(p_exam_mode, 'practice')) = 'strict' then
      raise exception 'Đề thi (%) chưa có bộ đáp án chuẩn trên máy chủ để chấm phòng thi.', p_exam_id;
    end if;

    -- Chế độ luyện tập tự do (ví dụ: Đề luyện nhanh ngẫu nhiên / Leitner / Bù lỗ hổng)
    v_graded_on_server := false;
    v_s1 := greatest(0, least(10, coalesce(p_fallback_p1, 0)));
    v_s2 := greatest(0, least(10, coalesce(p_fallback_p2, 0)));
    v_s3 := greatest(0, least(10, coalesce(p_fallback_p3, 0)));
    v_s4 := greatest(0, least(10, coalesce(p_fallback_p4, 0)));
    v_total := greatest(0, least(10, coalesce(p_fallback_total, 0)));
    v_wrong := coalesce(p_wrong_questions, '[]'::jsonb);
  end if;

  insert into public.exam_attempts (
    user_id, exam_id, exam_title, grade,
    total_score, part1_score, part2_score, part3_score, part4_score,
    time_spent_seconds, wrong_questions
  ) values (
    v_uid, p_exam_id, p_exam_title, coalesce(p_grade, 12),
    v_total, round(v_s1, 2), round(v_s2, 2), round(v_s3, 2), round(v_s4, 2),
    greatest(1, coalesce(p_time_spent_seconds, 0)), v_wrong
  );

  return jsonb_build_object(
    'saved', true,
    'graded_on_server', v_graded_on_server,
    'total_score', v_total,
    'part1_score', round(v_s1, 2),
    'part2_score', round(v_s2, 2),
    'part3_score', round(v_s3, 2),
    'part4_score', round(v_s4, 2),
    'wrong_questions', v_wrong
  );
end;
$$;

grant execute on function public.grade_exam_attempt(text, text, int, jsonb, int, text, numeric, numeric, numeric, numeric, numeric, jsonb) to authenticated;
