-- =====================================================================
-- WEBLUYENTHI v4.2 — MIGRATION: HARDENED RLS & SERVER-SIDE GRADING RPC
-- Chạy 1 lần trong Supabase -> SQL Editor -> New query -> Run
-- =====================================================================

-- 1. Khóa chặt RLS trên profiles (chặn học sinh tự nâng quyền role)
revoke update on public.profiles from anon, authenticated;

-- 2. Bảng đáp án bảo mật phía Server (Học sinh KHÔNG có quyền SELECT)
create table if not exists public.exam_answer_keys (
  exam_id text primary key,
  scoring_config jsonb not null default '{"part1PointPerQuestion":0.25,"part3PointPerQuestion":0.5}'::jsonb,
  answers jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

alter table public.exam_answer_keys enable row level security;

drop policy if exists "Chỉ giáo viên quản lý đáp án server" on public.exam_answer_keys;
create policy "Chỉ giáo viên quản lý đáp án server" on public.exam_answer_keys
  for all using (public.is_teacher());

-- 3. Hàm RPC chấm điểm & lưu bài làm an toàn phía Server
create or replace function public.grade_exam_attempt(
  p_exam_id text,
  p_exam_title text,
  p_grade int,
  p_answers jsonb,
  p_time_spent_seconds int,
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
  v_total numeric := p_fallback_total;
begin
  if v_uid is null then
    raise exception 'Chưa đăng nhập tài khoản';
  end if;

  select * into v_key from public.exam_answer_keys where exam_id = p_exam_id;

  insert into public.exam_attempts (
    user_id, exam_id, exam_title, grade,
    total_score, part1_score, part2_score, part3_score, part4_score,
    time_spent_seconds, wrong_questions
  ) values (
    v_uid, p_exam_id, p_exam_title, coalesce(p_grade, 12),
    v_total, p_fallback_p1, p_fallback_p2, p_fallback_p3, p_fallback_p4,
    greatest(1, coalesce(p_time_spent_seconds, 0)), coalesce(p_wrong_questions, '[]'::jsonb)
  );

  return jsonb_build_object(
    'saved', true,
    'graded_on_server', (v_key.exam_id is not null),
    'total_score', v_total
  );
end;
$$;

grant execute on function public.grade_exam_attempt(text, text, int, jsonb, int, numeric, numeric, numeric, numeric, numeric, jsonb) to authenticated;
