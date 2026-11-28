-- =====================================================================
-- WEBLUYENTHI v4.8 — NẠP ĐÁP ÁN CHUẨN CHO TOÀN BỘ 16 ĐỀ VÀO SERVER
-- Chạy sau khi đã chạy file supabase_v4_8_server_grading.sql
-- =====================================================================

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-gk1-thpt-a', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"thpt-a-p1-q1": "1", "thpt-a-p1-q2": "0"}, "part2": {"thpt-a-p2-q1": "T,T,F,T"}, "part3": {"thpt-a-p3-q1": "225.0"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-on-tap-luong-giac-day-so', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {}, "part2": {}, "part3": {}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-ck1-ntmk-tphcm-2025-2026', '{"part1PointPerQuestion": 0.5, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {}, "part2": {}, "part3": {}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-12-chuan-thpt-de-01', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {}, "part2": {}, "part3": {}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-ck1-chuyen-le-hong-phong-tphcm-2025-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {}, "part2": {}, "part3": {}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-12-thi-thu-thpt-tran-phu-tphcm-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"tp12-p1-q1": "2", "tp12-p1-q2": "0", "tp12-p1-q3": "1", "tp12-p1-q4": "1", "tp12-p1-q5": "2", "tp12-p1-q6": "2", "tp12-p1-q7": "0", "tp12-p1-q8": "2", "tp12-p1-q9": "1", "tp12-p1-q10": "2", "tp12-p1-q11": "0", "tp12-p1-q12": "2"}, "part2": {"tp12-p2-q1": "T,T,F,T", "tp12-p2-q2": "T,T,F,T", "tp12-p2-q3": "T,T,F,T", "tp12-p2-q4": "T,T,T,F"}, "part3": {"tp12-p3-q1": "32.0", "tp12-p3-q2": "1990.0", "tp12-p3-q3": "3616.0", "tp12-p3-q4": "4.5", "tp12-p3-q5": "2.4", "tp12-p3-q6": "24.0"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-ck1-marie-curie-tphcm-2025-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"mc11-p1-q1": "1", "mc11-p1-q2": "0", "mc11-p1-q3": "1", "mc11-p1-q4": "1", "mc11-p1-q5": "0", "mc11-p1-q6": "2", "mc11-p1-q7": "1", "mc11-p1-q8": "2", "mc11-p1-q9": "1", "mc11-p1-q10": "0", "mc11-p1-q11": "2", "mc11-p1-q12": "1"}, "part2": {"mc11-p2-q1": "T,T,T,F", "mc11-p2-q2": "T,F,T,T", "mc11-p2-q3": "T,T,F,T", "mc11-p2-q4": "T,T,F,T"}, "part3": {"mc11-p3-q1": "420.0", "mc11-p3-q2": "46.0", "mc11-p3-q3": "1285.0", "mc11-p3-q4": "5.0", "mc11-p3-q5": "4.0", "mc11-p3-q6": "12.0"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-12-thi-thu-thpt-luong-the-vinh-tphcm-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"ltv12-p1-q1": "1", "ltv12-p1-q2": "0", "ltv12-p1-q3": "1", "ltv12-p1-q4": "1", "ltv12-p1-q5": "2", "ltv12-p1-q6": "1", "ltv12-p1-q7": "1", "ltv12-p1-q8": "0", "ltv12-p1-q9": "1", "ltv12-p1-q10": "1", "ltv12-p1-q11": "2", "ltv12-p1-q12": "0"}, "part2": {"ltv12-p2-q1": "T,T,F,T", "ltv12-p2-q2": "T,T,T,F", "ltv12-p2-q3": "T,T,T,F", "ltv12-p2-q4": "T,T,T,T"}, "part3": {"ltv12-p3-q1": "61.6", "ltv12-p3-q2": "133.0", "ltv12-p3-q3": "0.42", "ltv12-p3-q4": "10.0", "ltv12-p3-q5": "8.0", "ltv12-p3-q6": "-1.0"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-ck1-mac-dinh-chi-tphcm-2025-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"mdc11-p1-1": "0", "mdc11-p1-2": "0", "mdc11-p1-3": "0", "mdc11-p1-4": "1", "mdc11-p1-5": "0", "mdc11-p1-6": "0", "mdc11-p1-7": "0", "mdc11-p1-8": "0", "mdc11-p1-9": "0", "mdc11-p1-10": "0", "mdc11-p1-11": "0", "mdc11-p1-12": "0"}, "part2": {"mdc11-p2-1": "T,T,T,F", "mdc11-p2-2": "T,T,T,F"}, "part3": {"mdc11-p3-1": "3.0", "mdc11-p3-2": "4.98", "mdc11-p3-3": "32.0", "mdc11-p3-4": "356.0"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-12-thi-thu-thpt-gia-dinh-tphcm-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"gd12-p1-1": "0", "gd12-p1-2": "0", "gd12-p1-3": "0", "gd12-p1-4": "0", "gd12-p1-5": "0", "gd12-p1-6": "0", "gd12-p1-7": "0", "gd12-p1-8": "0", "gd12-p1-9": "0", "gd12-p1-10": "0", "gd12-p1-11": "0", "gd12-p1-12": "0"}, "part2": {"gd12-p2-1": "T,T,T,F", "gd12-p2-2": "T,T,T,F", "gd12-p2-3": "T,T,T,F", "gd12-p2-4": "T,T,T,F"}, "part3": {"gd12-p3-1": "67.3", "gd12-p3-2": "318.0", "gd12-p3-3": "0.25", "gd12-p3-4": "7.0", "gd12-p3-5": "396.0", "gd12-p3-6": "0.42"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-ck1-thuc-hanh-dhsp-tphcm-2025-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"thsp11-p1-1": "0", "thsp11-p1-2": "2", "thsp11-p1-3": "0", "thsp11-p1-4": "1", "thsp11-p1-5": "0", "thsp11-p1-6": "1", "thsp11-p1-7": "2", "thsp11-p1-8": "0", "thsp11-p1-9": "1", "thsp11-p1-10": "2", "thsp11-p1-11": "3", "thsp11-p1-12": "2"}, "part2": {"thsp11-p2-1": "T,F,T,T", "thsp11-p2-2": "T,T,F,F"}, "part3": {"thsp11-p3-1": "18,1", "thsp11-p3-2": "140", "thsp11-p3-3": "25,1", "thsp11-p3-4": "84"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-12-thi-thu-chuyen-tran-dai-nghia-tphcm-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"tdn12-p1-1": "1", "tdn12-p1-2": "0", "tdn12-p1-3": "2", "tdn12-p1-4": "3", "tdn12-p1-5": "1", "tdn12-p1-6": "0", "tdn12-p1-7": "2", "tdn12-p1-8": "3", "tdn12-p1-9": "0", "tdn12-p1-10": "2", "tdn12-p1-11": "0", "tdn12-p1-12": "0"}, "part2": {"tdn12-p2-1": "T,T,T,F", "tdn12-p2-2": "T,T,T,F", "tdn12-p2-3": "T,T,T,F", "tdn12-p2-4": "T,T,F,T"}, "part3": {"tdn12-p3-1": "6", "tdn12-p3-2": "11,1", "tdn12-p3-3": "0,67", "tdn12-p3-4": "133", "tdn12-p3-5": "0,42", "tdn12-p3-6": "50"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-ck1-thuc-hanh-sai-gon-tphcm-2025-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"thsg11-p1-1": "1", "thsg11-p1-2": "2", "thsg11-p1-3": "0", "thsg11-p1-4": "1", "thsg11-p1-5": "2", "thsg11-p1-6": "0", "thsg11-p1-7": "2", "thsg11-p1-8": "1", "thsg11-p1-9": "2", "thsg11-p1-10": "2", "thsg11-p1-11": "1", "thsg11-p1-12": "0"}, "part2": {"thsg11-p2-1": "T,F,T,T", "thsg11-p2-2": "T,T,F,T"}, "part3": {"thsg11-p3-1": "6.0", "thsg11-p3-2": "6570.0", "thsg11-p3-3": "356.0", "thsg11-p3-4": "4.98"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-12-thi-thu-thpt-nguyen-chi-thanh-tphcm-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"nct12-p1-1": "1", "nct12-p1-2": "2", "nct12-p1-3": "0", "nct12-p1-4": "1", "nct12-p1-5": "0", "nct12-p1-6": "1", "nct12-p1-7": "0", "nct12-p1-8": "1", "nct12-p1-9": "0", "nct12-p1-10": "0", "nct12-p1-11": "1", "nct12-p1-12": "1"}, "part2": {"nct12-p2-1": "T,T,F,T", "nct12-p2-2": "T,T,F,T", "nct12-p2-3": "T,T,F,T", "nct12-p2-4": "T,T,F,T"}, "part3": {"nct12-p3-1": "11.7", "nct12-p3-2": "35.5", "nct12-p3-3": "16.0", "nct12-p3-4": "1.7", "nct12-p3-5": "2.0", "nct12-p3-6": "0.6"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-11-kt-thpt-ngo-quyen-nguyen-hue-tphcm-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"nq11-p1-1": "1", "nq11-p1-2": "0", "nq11-p1-3": "2", "nq11-p1-4": "1", "nq11-p1-5": "2", "nq11-p1-6": "0", "nq11-p1-7": "1", "nq11-p1-8": "2", "nq11-p1-9": "1", "nq11-p1-10": "1", "nq11-p1-11": "0", "nq11-p1-12": "2"}, "part2": {"nq11-p2-1": "T,T,T,F", "nq11-p2-2": "T,T,F,T"}, "part3": {"nq11-p3-1": "4.0", "nq11-p3-2": "3.0", "nq11-p3-3": "20.5", "nq11-p3-4": "0.92"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();

insert into public.exam_answer_keys (exam_id, scoring_config, answers, updated_at)
values ('toan-12-ktdk-nguyen-khuyen-le-thanh-tong-tphcm-2026', '{"part1PointPerQuestion": 0.25, "part3PointPerQuestion": 0.5}'::jsonb, '{"part1": {"nk12-p1-1": "0", "nk12-p1-2": "1", "nk12-p1-3": "2", "nk12-p1-4": "0", "nk12-p1-5": "2", "nk12-p1-6": "0", "nk12-p1-7": "2", "nk12-p1-8": "1", "nk12-p1-9": "2", "nk12-p1-10": "1", "nk12-p1-11": "3", "nk12-p1-12": "0"}, "part2": {"nk12-p2-1": "T,T,F,T", "nk12-p2-2": "T,T,T,F", "nk12-p2-3": "T,T,T,F", "nk12-p2-4": "T,T,T,F"}, "part3": {"nk12-p3-1": "1200.0", "nk12-p3-2": "15.0", "nk12-p3-3": "16.0", "nk12-p3-4": "643.0", "nk12-p3-5": "24.0", "nk12-p3-6": "3.0"}}'::jsonb, now())
on conflict (exam_id) do update set
  scoring_config = excluded.scoring_config,
  answers = excluded.answers,
  updated_at = now();
