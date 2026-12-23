# メルカリ仕入れ利益試算ダッシュボード 仕様書

作成日: 2026-12-23
この1ファイルだけで実装を再開できるように書いてある。

---

## 0. 自宅での始め方

1. このフォルダ（`mercari-profit`）をまるごと自宅PCにコピーする
2. 自宅PCに Python 3.11 以上が入っていることを確認する（`python --version`）
3. このフォルダでClaude Codeを起動し、次のように入力する

```
SPEC.md を読んで、第8章の実装ステップ1から順に作って
```

APIキーが無くてもサンプルモードで画面が動くので、先に見た目を確認してから
APIの登録判断をしてよい。

---

## 1. 目的

せどり（安く仕入れてメルカリで売る）の候補商品について、
「いま仕入れたら、いくら儲かるか」を自動で一覧表示する。

- 仕入れ元の価格 … 楽天市場・Yahoo!ショッピングのAPIから自動取得
- メルカリの売値 … 手動で登録（理由は第2章）
- 利益計算・並べ替え・アラート … 自動
- 表示 … ローカルで動くWebダッシュボード（ブラウザで見る）

---

## 2. 前提と制約（重要・設計の根拠）

### 2-1. メルカリは自動取得しない

- メルカリには一般公開されたAPI（公式のデータ取得窓口）が無い
- 利用規約でスクレイピング（画面の機械的な読み取り）が禁止されている
- bot対策も入っており、回避する実装はしない

よって**メルカリの想定売価とSOLD件数は、画面から手入力する**設計にする。
一度入れれば使い回せるので、運用上の負担は小さい。

### 2-2. 追加パッケージをインストールしない

Python標準ライブラリのみで作る。

| 用途 | 使うもの（すべて標準） |
|---|---|
| HTTP取得 | `urllib.request` |
| JSON | `json` |
| DB | `sqlite3` |
| Webサーバー | `http.server` |
| 定期実行 | `time` + ループ |
| 日時 | `datetime` |

pip install は不要。フロントエンドもライブラリを使わず素のHTML+JavaScriptで書く。

### 2-3. 更新間隔

仕入れ元の価格は数分では動かない。既定は **10分間隔**。
設定で変更可能にするが、APIのレート制限（呼び出し回数の上限）を超えない範囲にすること。

### 2-4. 作業ルール

- コメントは日本語で書く
- `if` の波括弧（Pythonではインデント）を省略しない、1文でもブロックで書く
- ファイルの削除は人間が実行する。削除が必要な場合は手順の提案に留める
- 業務用リポジトリ（`D:\SVN_V4`、`C:\master`）には絶対に置かない

---

## 3. 全体構成

```
┌─────────────────────────────────────────────┐
│ worker.py  定期実行（既定10分ごと）           │
│   └→ fetch.py  楽天/Yahoo! APIから最安値取得  │
│        └→ store.py  SQLiteへ価格履歴を保存    │
└─────────────────────────────────────────────┘
                      │
                 db/mercari.db
                      │
┌─────────────────────────────────────────────┐
│ server.py  ローカルWebサーバー :8765          │
│   ├→ profit.py  利益計算                     │
│   └→ web/  ダッシュボード（自動更新）          │
└─────────────────────────────────────────────┘
```

worker.py と server.py は別プロセスで同時に動かす。
SQLiteを共有するだけなので、お互いを知らなくてよい。

---

## 4. ファイル構成

```
mercari-profit/
├─ SPEC.md               このファイル
├─ README.md             使い方（ステップ7で作る）
├─ config.json           設定・APIキー（gitに入れない）
├─ config.sample.json    設定の雛形（APIキー空）
├─ .gitignore            config.json と db/ を除外
├─ run_server.bat        ダッシュボード起動
├─ run_worker.bat        価格取得ワーカー起動
├─ src/
│  ├─ config.py          設定読み込み
│  ├─ store.py           SQLite入出力
│  ├─ profit.py          利益計算
│  ├─ fetch.py           仕入れ元API取得
│  ├─ worker.py          定期実行
│  └─ server.py          Webサーバー＋JSON API
├─ web/
│  ├─ index.html
│  ├─ app.js
│  └─ style.css
└─ db/
   └─ mercari.db         自動生成（初回起動時）
```

`.bat` ファイルはASCII文字のみで書くこと（日本語を入れるとcmdが行を分断して壊れる）。
日本語の説明は README.md に書く。

---

## 5. データベース設計（SQLite）

```sql
-- 監視対象の商品（ウォッチリスト）
CREATE TABLE IF NOT EXISTS watch_item (
    id                  INTEGER PRIMARY KEY AUTOINCREMENT,
    name                TEXT    NOT NULL,          -- 表示名
    keyword             TEXT    NOT NULL,          -- 仕入れ元の検索キーワード
    jan                 TEXT,                      -- JANコード（あれば精度が上がる）
    mercari_price       INTEGER,                   -- メルカリ想定売価（手入力）
    mercari_sold_count  INTEGER DEFAULT 0,         -- 直近30日のSOLD件数（手入力）
    mercari_updated_at  TEXT,                      -- 手入力の最終更新日時
    shipping_method     TEXT    DEFAULT 'nekopos', -- config.shipping のキー
    packing_cost        INTEGER DEFAULT 0,         -- 梱包費
    memo                TEXT,
    enabled             INTEGER DEFAULT 1,         -- 0=無効（論理削除）
    created_at          TEXT    NOT NULL
);

-- 仕入れ元価格の取得履歴
CREATE TABLE IF NOT EXISTS price_history (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id     INTEGER NOT NULL,
    source      TEXT    NOT NULL,   -- 'rakuten' / 'yahoo' / 'sample'
    price       INTEGER NOT NULL,   -- 送料込みに換算した仕入れ値
    shop        TEXT,
    url         TEXT,
    fetched_at  TEXT    NOT NULL,
    FOREIGN KEY (item_id) REFERENCES watch_item(id)
);

CREATE INDEX IF NOT EXISTS idx_price_item_time
    ON price_history(item_id, fetched_at DESC);

-- ワーカーの実行ログ
CREATE TABLE IF NOT EXISTS fetch_log (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    started_at   TEXT NOT NULL,
    finished_at  TEXT,
    ok_count     INTEGER DEFAULT 0,
    ng_count     INTEGER DEFAULT 0,
    message      TEXT
);
```

日時は `YYYY-MM-DD HH:MM:SS` 形式の文字列で統一する（SQLiteに日時型は無い）。

---

## 6. 利益計算の定義（profit.py の中核）

### 6-1. 計算式

```
売価        sell     = watch_item.mercari_price
販売手数料  fee      = floor(sell * fee_rate)        ← fee_rate = 0.10
発送送料    ship     = config.shipping[shipping_method].cost
仕入れ値    cost     = price_history の最新の最安値
梱包費      packing  = watch_item.packing_cost

粗利        profit   = sell - fee - ship - cost - packing
利益率      margin   = profit / sell
ROI         roi      = profit / (cost + ship + packing)
損益分岐    breakeven_cost = sell - fee - ship - packing
                       ↑ この金額より安く仕入れられれば黒字

月間期待利益 expected_monthly = profit * mercari_sold_count
```

### 6-2. 判定

- `profit >= config.alert.min_profit` **かつ** `margin >= config.alert.min_margin`
  → 「買い」判定。ダッシュボードで強調表示する
- `profit <= 0` → 赤字表示
- `mercari_price` が未入力 → 「売価未登録」として計算対象外（グレー表示）

### 6-3. 端数処理

メルカリ販売手数料は小数点以下切り捨て（`math.floor`）。
利益率・ROIは表示時に小数第1位までに丸める。計算途中では丸めない。

### 6-4. 並べ替えの既定

`expected_monthly` の降順。
「1個あたりの利益が大きい」より「月にいくら稼げるか」が実務的に重要なため。

---

## 7. 設定ファイル（config.json）

```json
{
  "mode": "sample",
  "fetch_interval_minutes": 10,
  "server_port": 8765,
  "mercari": {
    "fee_rate": 0.10
  },
  "shipping": {
    "nekopos":       { "label": "ネコポス",             "cost": 210 },
    "yupacket_post": { "label": "ゆうパケットポスト",   "cost": 215 },
    "compact":       { "label": "宅急便コンパクト",     "cost": 450 },
    "takkyubin_60":  { "label": "宅急便 60サイズ",      "cost": 750 },
    "takkyubin_80":  { "label": "宅急便 80サイズ",      "cost": 850 },
    "takkyubin_100": { "label": "宅急便 100サイズ",     "cost": 1050 },
    "none":          { "label": "送料なし(着払い等)",   "cost": 0 }
  },
  "purchase_shipping_default": 0,
  "alert": {
    "min_profit": 500,
    "min_margin": 0.15
  },
  "api": {
    "rakuten_application_id": "",
    "yahoo_client_id": ""
  }
}
```

### 7-1. mode

| 値 | 動作 |
|---|---|
| `sample` | APIを呼ばず、ダミー価格を返す。APIキー不要で画面確認できる |
| `live`   | 実際に楽天/Yahoo! APIを呼ぶ。APIキーが必要 |

`live` でAPIキーが空の場合は、起動時にエラーメッセージを出して終了する。

### 7-2. 送料の金額について（要確認）

上の送料は目安であり、**らくらくメルカリ便・ゆうゆうメルカリ便の料金は改定される**。
実装後、メルカリの公式料金表で一度確認して config.json を更新すること。
販売手数料10%は固定。

### 7-3. purchase_shipping_default

仕入れ元が「送料別」だった場合に、仕入れ値へ加算する送料の既定値。
楽天APIの `postageFlag` が 1（送料別）のときに使う。

---

## 8. 実装ステップ

### ステップ1　土台

- フォルダ構成（第4章）を作る
- `config.sample.json` を第7章の内容で作る
- `config.sample.json` を `config.json` にコピーする
- `.gitignore` に `config.json` と `db/` を書く
- `src/config.py` … config.json を読み込み、辞書で返す。
  見つからない場合は分かりやすいエラーを出す

### ステップ2　DB

- `src/store.py`
  - `init_db()` … 第5章のCREATE TABLEを実行（何度呼んでも安全に）
  - `list_items(include_disabled=False)` … ウォッチ商品を返す
  - `add_item(...)` / `update_item(id, ...)` / `disable_item(id)`
  - `add_price(item_id, source, price, shop, url)`
  - `latest_price(item_id)` … 最新の取得分のうち最安の1件
  - `price_history(item_id, limit=100)`
  - `add_fetch_log(...)` / `latest_fetch_log()`
- 動作確認：`python src/store.py` で初期化＋サンプル商品3件投入ができること

### ステップ3　利益計算

- `src/profit.py`
  - `calc(item, cost, config)` → 第6章の全項目を入れた辞書を返す
  - 売価未登録・仕入れ値未取得のケースを必ず扱う（Noneで落とさない）
- 動作確認：`python src/profit.py` で手計算と突き合わせる自己テストを出力する

### ステップ4　価格取得

- `src/fetch.py`
  - `fetch_sample(keyword)` … ダミー価格（キーワードのハッシュから
    毎回少しだけ変動する値を生成し、価格推移グラフが動くようにする）
  - `fetch_rakuten(keyword, app_id, config)`
  - `fetch_yahoo(keyword, client_id, config)`
  - `fetch_cheapest(item, config)` … mode に応じて上記を呼び分け、
    全ソースの中から最安の1件を返す
- APIの仕様は記憶で書かず、**実装時に公式ドキュメントを必ず確認する**
  - 楽天市場商品検索API: `https://app.rakuten.co.jp/services/api/IchibaItem/Search/`
    （パラメータ: `applicationId`, `keyword`, `hits`, `sort`）
  - Yahoo!ショッピング商品検索API: `https://shopping.yahooapis.jp/ShoppingWebService/V3/itemSearch`
    （`appid`, `query`, `results`）
- 送料別の商品は `purchase_shipping_default` を加算して「送料込み換算」にする
- 連続呼び出しの間に1秒のsleepを入れる（レート制限対策）
- 通信エラー・JSONパース失敗は例外を潰さずログに残し、その商品だけスキップする

### ステップ5　ワーカー

- `src/worker.py`
  - 起動時に1回取得 → 以後 `fetch_interval_minutes` ごとにループ
  - 各ループで `fetch_log` に開始・終了・成功件数・失敗件数を記録
  - Ctrl+C で綺麗に止まるようにする（KeyboardInterruptを捕まえる）
  - 標準出力に `[2026-12-23 10:00:00] 12件取得 OK=11 NG=1` 形式で進捗を出す

### ステップ6　Webサーバー

- `src/server.py` … `http.server.ThreadingHTTPServer` を使う

| メソッド | パス | 内容 |
|---|---|---|
| GET | `/` | `web/index.html` を返す |
| GET | `/web/*` | 静的ファイル |
| GET | `/api/items` | 全商品＋最新仕入れ値＋利益計算結果 |
| POST | `/api/items` | 商品追加 |
| PUT | `/api/items/{id}` | 商品更新（売価・SOLD件数・送料区分など） |
| DELETE | `/api/items/{id}` | 無効化（物理削除はしない） |
| GET | `/api/items/{id}/history` | 価格推移 |
| POST | `/api/fetch` | 今すぐ取得（手動実行） |
| GET | `/api/status` | 最終取得時刻・次回予定・件数 |

- `localhost` からのアクセスのみ受け付ける（`127.0.0.1` にバインド）
- パストラバーサル（`../` で外のファイルを読む攻撃）を防ぐため、
  静的ファイルのパスは `web/` 配下に正規化してから開く

### ステップ7　ダッシュボード

- `web/index.html` + `app.js` + `style.css`
- 機能
  - 商品一覧テーブル：商品名 / メルカリ売価 / 最安仕入れ値 / 送料 / 手数料 /
    粗利 / 利益率 / ROI / 月間期待利益 / 損益分岐仕入れ値 / 最終取得時刻
  - 既定で月間期待利益の降順。列ヘッダクリックで並べ替え
  - 「買い」判定行を強調、赤字行をグレーアウト
  - `fetch_interval_minutes` と同じ間隔で `/api/items` を再取得して自動更新
    （画面上部に「最終更新 HH:MM:SS」と次回更新までのカウントダウンを出す）
  - 商品の追加フォーム、行クリックでメルカリ売価・SOLD件数を編集するモーダル
  - 価格推移はライブラリを使わず、インラインSVGの折れ線で描く
- ダークモード対応は不要。画面は明るい配色で固定してよい

### ステップ8　仕上げ

- `run_server.bat` / `run_worker.bat`（ASCIIのみ）
- `README.md`（日本語）… セットアップ手順、APIキーの取り方、起動方法、
  送料表の更新方法、よくあるエラー

---

## 9. APIキーの取得（人間の作業）

どちらも無料・登録5分程度。

| サービス | 登録先 | config.json のキー |
|---|---|---|
| 楽天ウェブサービス | https://webservice.rakuten.co.jp/ | `api.rakuten_application_id` |
| Yahoo!デベロッパーネットワーク | https://e.developer.yahoo.co.jp/register | `api.yahoo_client_id` |

取得後、`config.json` の `mode` を `sample` から `live` に変える。

---

## 10. 使わないと決めたもの（再検討用のメモ）

| 候補 | 不採用の理由 |
|---|---|
| メルカリのスクレイピング | 規約違反・bot対策あり。採用しない |
| ヤフオク!落札相場API | 一般提供が終了している可能性が高い。実装前に要確認 |
| Amazon PA-API | アソシエイト審査（売上実績）が必要でハードルが高い |
| Keepa API | 有料（月額）。相場精度が欲しくなった段階で検討 |
| FastAPI / requests / pandas | 追加インストールが必要。標準ライブラリで足りる |

---

## 11. 将来の拡張候補

- 複数の仕入れ元を横断して最安ショップを比較（すでに `source` 列で対応済み）
- 価格が損益分岐を下回ったときのデスクトップ通知・メール通知
- JANコード検索による商品同定の精度向上
- 仕入れ・販売の実績記録（実際の粗利との差分を見て想定売価を補正する）
- 在庫・発送管理まで広げる

---

## 12. 未決事項

- [ ] 送料表の金額を公式料金表で確認する（第7章 7-2）
- [ ] 楽天・Yahoo! APIのレスポンス構造を公式ドキュメントで確認する（ステップ4）
- [ ] 監視したい商品ジャンルを決める（ウォッチリストの初期データ用）
- [ ] 自宅PCのPythonバージョン確認（3.11以上を想定）
