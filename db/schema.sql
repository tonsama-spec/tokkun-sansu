-- ============================================================
-- とっくん算数 データベース定義（Supabase / PostgreSQL）
--
-- 使いかた:
--   Supabase ダッシュボード → SQL Editor にこのファイルの中身を貼って Run。
--   何度実行しても同じ結果になるように書いてある（既にあるものは作り直さない）。
--
-- 前提:
--   ログイン機能は無く、anon（公開）キーだけでアクセスする。
--   つまり「このアプリのURLを知っている人は誰でも読み書きできる」。
--   子どもの学習記録なので実害は小さいが、個人情報は入れないこと。
-- ============================================================

-- ---------- 1) きろく（プレイ履歴） ----------
create table if not exists tokkun_history (
  id        text primary key,
  mode_key  text        not null,
  correct   integer     not null,
  total     integer     not null,
  seconds   real,
  played_at timestamptz not null
);
create index if not exists tokkun_history_played_at_idx on tokkun_history (played_at);

-- ---------- 2) かんじ せいせき（「おぼえた」の判定もと） ----------
create table if not exists tokkun_kanji_stats (
  kanji      text primary key,
  seen       integer     not null default 0,
  correct    integer     not null default 0,
  updated_at timestamptz not null default now()
);

-- ---------- 3) ならった かんじ（学校でならった＝問題に出してよい字） ----------
create table if not exists tokkun_kanji_learned (
  kanji      text primary key,
  learned    boolean     not null default false,
  updated_at timestamptz not null default now()
);

-- ---------- 4) おかね（増えた・減ったの台帳） ----------
-- もちがね ＝ sum(earn) - sum(spend)。
-- 「合計額」を1つの数字で持つと、2台の端末で同時に遊んだときに
-- かた方の加算が消えてしまうので、1件ずつの行として持つ。
create table if not exists tokkun_money_ledger (
  id         text primary key,
  kind       text        not null check (kind in ('earn', 'spend')),
  amount     integer     not null,
  reason     text,
  created_at timestamptz not null default now()
);
create index if not exists tokkun_money_ledger_created_at_idx on tokkun_money_ledger (created_at);

-- ---------- 5) そのほかの小さな設定 ----------
-- key は 'grade_anchor'（学年と進級の基準年度） /
--        'daily_task_modes'（きょうのもくひょう5つ） /
--        'daily_bonus_dates'（日課ボーナスをもらった日）
create table if not exists tokkun_state (
  key        text primary key,
  value      jsonb       not null,
  updated_at timestamptz not null default now()
);

-- ---------- 6) パラメータ（六角形の「ちから」） ----------
-- 1ラウンド＝1行。合計は sum(points) で出す。
-- おかねの台帳とおなじ理由で「合計」を1つの数字で持たない（2台で遊ぶと片方の加算が消えるため）。
--   grade    … 学年（1・2・3）。学年ごとに六角形を分けて表示する。
--   axis     … keisan / bunsho / tokei / okane / kanji / kotoba の6つ
--   mode_key … どのモードでためたか（うちわけ表示につかう。例: add10）
create table if not exists tokkun_param_ledger (
  id         text        primary key,
  grade      integer     not null,
  axis       text        not null,
  mode_key   text        not null,
  points     integer     not null,
  created_at timestamptz not null default now()
);
create index if not exists tokkun_param_ledger_created_at_idx on tokkun_param_ledger (created_at);
create index if not exists tokkun_param_ledger_grade_axis_idx on tokkun_param_ledger (grade, axis);

-- ---------- 7) まちがえた問題（マイページの「🔁 復習する」でまとめて出しなおす） ----------
-- 1件＝1回のまちがい。question はそのときの問題データをそのまま（{a,b,op}や{hour,minute}など、
-- モードごとに形がちがう）持つので jsonb。復習で出しなおしたら消す（きろくではないので残さない）。
create table if not exists tokkun_mistakes (
  id         text        primary key,
  mode_key   text        not null,
  question   jsonb       not null,
  created_at timestamptz not null default now()
);
create index if not exists tokkun_mistakes_created_at_idx on tokkun_mistakes (created_at);

-- ---------- 8) きろくの明細（きろくを1件タップしたときに出す「1問ずつの中み」） ----------
-- 1ラウンド＝1行。id は そのラウンドの きろく（tokkun_history）と おなじ id にしてあるので、
-- きろくを1件けしたら、この行も おなじ id で けせる。
--   items … 出した じゅんばんに [{q:問題文, a:せいかい, c:こたえたの, ok:合っていたか, s:秒}, ...]
--           モードごとに 形が ちがわないよう、ぜんぶ 画面に出す 文字列に して から 入れる。
create table if not exists tokkun_round_details (
  id         text        primary key,
  mode_key   text        not null,
  items      jsonb       not null,
  created_at timestamptz not null default now()
);
create index if not exists tokkun_round_details_created_at_idx on tokkun_round_details (created_at);

-- ============================================================
-- むかし作ったテーブルに主キーが無いと upsert が失敗する（エラー 42P10）ので、
-- 無ければ付ける。重複行があって付けられないときは NOTICE を出して先へすすむ。
-- ============================================================
do $$
begin
  if not exists (
    select 1 from pg_index i join pg_class c on c.oid = i.indrelid
    where c.relname = 'tokkun_kanji_stats' and i.indisprimary
  ) then
    alter table tokkun_kanji_stats add primary key (kanji);
  end if;
exception when others then
  raise notice 'tokkun_kanji_stats の主キー設定をスキップ: %', sqlerrm;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_index i join pg_class c on c.oid = i.indrelid
    where c.relname = 'tokkun_kanji_learned' and i.indisprimary
  ) then
    alter table tokkun_kanji_learned add primary key (kanji);
  end if;
exception when others then
  raise notice 'tokkun_kanji_learned の主キー設定をスキップ: %', sqlerrm;
end $$;

-- ============================================================
-- RLS（行レベルセキュリティ）: anon キーで読み書きできるようにする。
-- ポリシーが無いと SELECT は「空っぽ」、INSERT は エラー42501 になり、
-- しかもアプリ側は警告を出すだけなので「同期していないのに気づかない」状態になる。
-- ============================================================
do $$
declare
  t text;
begin
  foreach t in array array[
    'tokkun_history',
    'tokkun_kanji_stats',
    'tokkun_kanji_learned',
    'tokkun_money_ledger',
    'tokkun_param_ledger',
    'tokkun_state',
    'tokkun_mistakes',
    'tokkun_round_details'
  ] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists tokkun_anon_all on %I', t);
    execute format(
      'create policy tokkun_anon_all on %I for all to anon using (true) with check (true)', t);
  end loop;
end $$;

-- ============================================================
-- 確認用（必要なときに手で実行する）
-- ============================================================
-- テーブルと主キーの確認
--   select c.relname, i.indisprimary, a.attname
--     from pg_class c
--     join pg_index i on i.indrelid = c.oid
--     join pg_attribute a on a.attrelid = c.oid and a.attnum = any(i.indkey)
--    where c.relname like 'tokkun_%' and i.indisprimary;
--
-- ポリシーの確認
--   select tablename, policyname, roles, cmd from pg_policies where tablename like 'tokkun_%';
--
-- 件数の確認
--   select 'history' src, count(*) from tokkun_history
--   union all select 'kanji_stats', count(*) from tokkun_kanji_stats
--   union all select 'kanji_learned', count(*) from tokkun_kanji_learned
--   union all select 'money_ledger', count(*) from tokkun_money_ledger
--   union all select 'param_ledger', count(*) from tokkun_param_ledger
--   union all select 'state', count(*) from tokkun_state
--   union all select 'mistakes', count(*) from tokkun_mistakes
--   union all select 'round_details', count(*) from tokkun_round_details;
--
-- パラメータの合計（学年・軸ごと）
--   select grade, axis, sum(points) from tokkun_param_ledger group by grade, axis order by grade, axis;
--
-- もちがね の確認
--   select coalesce(sum(amount) filter (where kind = 'earn'), 0)
--        - coalesce(sum(amount) filter (where kind = 'spend'), 0) as balance
--     from tokkun_money_ledger;
