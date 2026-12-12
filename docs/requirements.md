# 要件定義書: World Atlas Datapack (Minecraft Java Edition 26.4)

## 1. プロジェクト概要

| 項目 | 内容 |
| :--- | :--- |
| **プロジェクト名** | World Atlas Datapack (`world-atlas-datapack`) |
| **対象ゲーム** | Minecraft: Java Edition **26.4**（"Deep Freeze" ドロップ / 2026年12月8日リリース） |
| **Data Pack Format** | **`129.0`**（`min_format: [129, 0]`, `max_format: [129, 0]`） |
| **対応環境** | バニラ Java Edition マルチプレイサーバー（クライアント側 MOD / リソースパック不要） |
| **UI 言語** | 日本語 UI（バイオーム名等の公式翻訳要素はバニラ翻訳キー `biome.minecraft.<id>` を活用） |

### 設計コンセプト
サーバー内のいずれかのプレイヤーが発見したディメンションおよびバイオームを**サーバー全体で共有の図鑑として記録し、OP権限のない全プレイヤーがいつでもバニラ GUI（`/dialog`）で閲覧できる**データパックを構築する。

将来の公式アップデートによる新ディメンション（2027年予定の *The Sift* 等）やデータパックによるカスタムディメンションにも無理なく拡張できるよう**ディメンション軸の階層構造**を採用しつつ、初期リリースでは 26.4 時点で自然生成される**全67種のバイオーム**の探索図鑑を実装し、特に最新バージョン **26.4 の新バイオーム `minecraft:ice_caves` をトップ画面の専用別枠**で大きくフィーチャーする。

---

## 2. 対象スコープと対象外

### 2.1 対象スコープ（In Scope）

1. **ディメンション管理（3基本ディメンション ＋ 将来・カスタム自動検知枠）**
   - バニラ基本ディメンション（3種）:
     - `minecraft:overworld`（オーバーワールド）
     - `minecraft:the_nether`（ネザー）
     - `minecraft:the_end`（ジ・エンド）
   - 拡張ディメンション枠:
     - 未知・カスタム・将来の公式ディメンション（例: *The Sift* やカスタムワールド）への進入を自動検知し、発見済みディメンション一覧へ動的に追加・記録する。

2. **対象バイオーム一覧（自然生成 67種）**
   - バニラ Java Edition 26.4 の自然生成バイオーム **全67種** を対象とする。

#### Overworld (`minecraft:overworld`) — 57種
| # | バイオーム ID | バージョン注記・扱い | # | バイオーム ID | バージョン注記・扱い |
| :---: | :--- | :--- | :---: | :--- | :--- |
| 1 | `minecraft:plains` | 通常 | 30 | `minecraft:wooded_badlands` | 通常 |
| 2 | `minecraft:sunflower_plains` | 通常 | 31 | `minecraft:meadow` | 通常 |
| 3 | `minecraft:snowy_plains` | 通常 | 32 | `minecraft:cherry_grove` | 通常 |
| 4 | `minecraft:ice_spikes` | 通常 | 33 | `minecraft:grove` | 通常 |
| 5 | `minecraft:desert` | 通常 | 34 | `minecraft:snowy_slopes` | 通常 |
| 6 | `minecraft:swamp` | 通常 | 35 | `minecraft:frozen_peaks` | 通常 |
| 7 | `minecraft:mangrove_swamp` | 通常 | 36 | `minecraft:jagged_peaks` | 通常 |
| 8 | `minecraft:forest` | 通常 | 37 | `minecraft:stony_peaks` | 通常 |
| 9 | `minecraft:flower_forest` | 通常 | 38 | `minecraft:river` | 通常 |
| 10 | `minecraft:birch_forest` | 通常 | 39 | `minecraft:frozen_river` | 通常 |
| 11 | `minecraft:dark_forest` | 通常 | 40 | `minecraft:beach` | 通常 |
| 12 | `minecraft:pale_garden` | 通常 | 41 | `minecraft:snowy_beach` | 通常 |
| 13 | `minecraft:dappled_forest` | `[26.3]` バッジ表示 | 42 | `minecraft:stony_shore` | 通常 |
| 14 | `minecraft:old_growth_birch_forest` | 通常 | 43 | `minecraft:warm_ocean` | 通常 |
| 15 | `minecraft:old_growth_pine_taiga` | 通常 | 44 | `minecraft:lukewarm_ocean` | 通常 |
| 16 | `minecraft:old_growth_spruce_taiga` | 通常 | 45 | `minecraft:deep_lukewarm_ocean` | 通常 |
| 17 | `minecraft:taiga` | 通常 | 46 | `minecraft:ocean` | 通常 |
| 18 | `minecraft:snowy_taiga` | 通常 | 47 | `minecraft:deep_ocean` | 通常 |
| 19 | `minecraft:savanna` | 通常 | 48 | `minecraft:cold_ocean` | 通常 |
| 20 | `minecraft:savanna_plateau` | 通常 | 49 | `minecraft:deep_cold_ocean` | 通常 |
| 21 | `minecraft:windswept_hills` | 通常 | 50 | `minecraft:frozen_ocean` | 通常 |
| 22 | `minecraft:windswept_gravelly_hills` | 通常 | 51 | `minecraft:deep_frozen_ocean` | 通常 |
| 23 | `minecraft:windswept_forest` | 通常 | 52 | `minecraft:mushroom_fields` | 通常 |
| 24 | `minecraft:windswept_savanna` | 通常 | 53 | `minecraft:dripstone_caves` | 通常 |
| 25 | `minecraft:jungle` | 通常 | 54 | `minecraft:lush_caves` | 通常 |
| 26 | `minecraft:sparse_jungle` | 通常 | 55 | `minecraft:sulfur_caves` | `[26.2]` バッジ表示 |
| 27 | `minecraft:bamboo_jungle` | 通常 | 56 | `minecraft:ice_caves` | **`[26.4 別枠]`**（Overworld 内にも計上） |
| 28 | `minecraft:badlands` | 通常 | 57 | `minecraft:deep_dark` | 通常 |
| 29 | `minecraft:eroded_badlands` | 通常 | | | |

#### The Nether (`minecraft:the_nether`) — 5種
| # | バイオーム ID | 扱い |
| :---: | :--- | :--- |
| 1 | `minecraft:nether_wastes` | 通常 |
| 2 | `minecraft:warped_forest` | 通常 |
| 3 | `minecraft:crimson_forest` | 通常 |
| 4 | `minecraft:soul_sand_valley` | 通常 |
| 5 | `minecraft:basalt_deltas` | 通常 |

#### The End (`minecraft:the_end`) — 5種
| # | バイオーム ID | 扱い |
| :---: | :--- | :--- |
| 1 | `minecraft:the_end` | 通常 |
| 2 | `minecraft:end_highlands` | 通常 |
| 3 | `minecraft:end_midlands` | 通常 |
| 4 | `minecraft:small_end_islands` | 通常 |
| 5 | `minecraft:end_barrens` | 通常 |

### 2.2 対象外（Out of Scope）
- **非自然生成バイオーム**: `minecraft:the_void`（スーパーフラット / 技術用プレースホルダー）は図鑑の対象から除外する。
- **発見座標（X, Y, Z）の記録・表示**: ネタバレ防止およびデータ軽量化のため記録・表示しない。
- **テレポート / ワープ機能**: 図鑑からの移動機能は持たせない。
- **クライアント MOD・カスタムリソースパック**: バニラ標準機能のみで完結させる。

---

## 3. 機能要件（Functional Requirements）

### FR-1: バイオーム発見検知
- `display` を持たない**隠し進捗（Hidden Advancement）**と `minecraft:location` トリガー（20 tick 毎のネイティブ判定）を用いて、プレイヤーの各バイオームへの到達を自動検知する。
- 条件 Predicate には 26.4 準拠の `"type": "minecraft:location_check"` と `"predicate": { "biomes": "minecraft:<id>" }` を使用する。
- 検知後は `rewards.function` を呼び出し、サーバー側の発見処理を行う。

### FR-2: サーバー全員共有・初発見記録
- 発見状態はサーバー共通のコマンド `storage` に永続化する。
- あるバイオームをサーバー上で**初めて誰かが発見した瞬間**に、以下を記録してサーバー全員に解放する。
  1. 発見済みフラグ（`discovered: 1b`）
  2. **初発見者のプレイヤー名**（`minecraft:fill_player_head` ルートテーブルを用いて一時エンティティ経由で `components."minecraft:profile".name` を取得し `storage` へ保存）
  3. **発見時のゲーム内経過日数**（`time query day` の整数値）
  4. サーバー全体・ディメンション別の発見数カウント更新
- 2人目以降が同じバイオームに到達しても、初発見者・発見日数の上書きや再通知は行わない。

### FR-3: 初発見チャット通知＆サウンド演出
- 未発見だったバイオーム（または未知・新規ディメンション）がサーバー上で初めて発見された際、オンライン中の**全プレイヤー**に向けて以下を配信する。
  - **チャット通知**: 初発見者名、発見されたバイオーム名（`translate: "biome.minecraft.<id>"`）、ディメンション／バージョンバッジ、サーバー全体の発見進捗（`X / 67`）を含む装飾テキスト。
  - **サウンド演出**: 全プレイヤーの位置で達成感を演出するサウンドを再生する。
  - **26.4 特別演出**: `minecraft:ice_caves`（26.4）の初発見時は、通常より華やかなチャット強調表示および特別なサウンド演出を行う。

### FR-4: 26.4 Deep Freeze 専用別枠表示
- トップ画面（Atlas Hub）の最上段・目立つ位置に **「[26.4 特集] 26.4 Deep Freeze 特集枠」** を独立した別枠セクション／ボタンとして配置し、`minecraft:ice_caves` の発見状態（`???` または `氷の洞窟`）を即座に確認・詳細画面へ遷移できるようにする。
- 詳細画面・特集枠の代表アイコンには、26.4 で追加された検証済みアイテム ID（`minecraft:icicle`、`minecraft:ice_crystal`、`minecraft:packed_ice_bricks` 等）を使用する。
- 進捗集計上、`minecraft:ice_caves` は全体 `67` 種および Overworld `57` 種の母数にも含め、Overworld 一覧内にも `[26.4]` バッジ付きで表示して整合性を保つ。
- 同年ドロップの `minecraft:sulfur_caves` には `[26.2]`、`minecraft:dappled_forest` には `[26.3]` のバッジを Overworld 一覧内で表示する。

### FR-5: 全員閲覧可能な Dialog GUI（OP権限不要）
- **起動導線**:
  - ポーズ画面追加ボタン（`data/minecraft/tags/dialog/pause_screen_additions.json`）
  - クイックアクションキー（`data/minecraft/tags/dialog/quick_actions.json`）
  - チャットからの `/trigger <objective>` コマンド実行
- **非 OP プレイヤー対応・滑らかな画面遷移（ゲーム画面戻り防止）**:
  - すべての Dialog 画面（`launcher.json` および動的ダイアログ）は `pause: false` かつ `after_action: "none"` を採用し、ボタンを押した瞬間にクライアントがゲーム画面へ戻らず、次のダイアログへ直接切り替わるようにする。
  - トップ画面およびランチャーのフッター（`exit_action` / `Esc` キー）は明示的な閉じるトリガー（`trigger world_atlas set 99` -> `dialog clear @s`）を実行し、サブ画面・詳細画面の `exit_action`（`Esc` キー）は親画面へ戻る遷移を割り当てる。
  - 初回起動およびページ切替等の再読込が必要な操作は `run_command` で `/trigger <objective> set <action_id>`（権限レベル `0`）を実行し、トップ画面 → 各メニュー → 各詳細画面は `show_dialog` 埋め込みにより `/trigger` ログを抑える。
- **操作性・視認性の向上（ツールチップ・3列タブバー）**:
  - 各バイオーム・ディメンション・メニューボタンにホバーツールチップ（`tooltip`）を設定し、クリック前でもカーソルを合わせるだけで初発見者名・発見日数・所属ディメンションを確認できるようにする（未発見バイオームはネタバレしない `???` ツールチップを表示）。
  - Overworld 一覧は 3列グリッド＋最上段のタブ切替バー（`1/3`, `2/3`, `3/3`）と適切なボタン幅（`width`）で構成し、一覧性を高める。
- **`L` キー進捗図鑑タブ（サーバー全員自動同期）**:
  - 通常の進捗画面（`L` キー）に「`World Atlas: 26.4 Deep Freeze`」専用タブと「`World Atlas: バイオーム図鑑`」タブを追加し、ワンキーでアイコン付き図鑑を閲覧できるようにする。
  - 未発見バイオームは進捗定義上で `hidden: true` とし、誰か1人が発見した時点でオンラインの全プレイヤーおよび新規参加プレイヤーへ自動同期（トースト通知・全体チャット重複なし）する。
- **未発見・発見済みの表示**:
  - 未発見バイオームは一覧上で **`???`**（ロック状態表示）として伏せ、ツールチップでも名称やヒントを漏らさない（任意で未発見数を把握できるようにする）。
  - 発見済みバイオームは正式名（`{"translate": "biome.minecraft.<id>"}`）、必要に応じてバージョンバッジを表示し、クリックで**バイオーム詳細画面**へ遷移する。
  - 詳細画面では代表アイテムアイコン（`minecraft:item` 要素）、所属ディメンション、**初発見者名**、**発見日数（○日目）**を表示する。

### FR-6: 将来の新ディメンション拡張機能
- **自動検知**: `minecraft:changed_dimension`（`conditions: {}`）を使用した隠し進捗を実装し、報酬関数内で毎回 `advancement revoke` を行いつつ `entity @s Dimension` を `storage` へ読み取る。
- **未知・カスタムディメンション登録**: 読み取ったディメンション ID が未登録（または未発見）の場合、初発見者名・発見日数を記録し、`発見済みディメンション一覧` へ自動的に登録する（将来実装される *The Sift* 等の公式ディメンションや、他データパックのカスタムディメンションにも対応）。
- **データ駆動の拡張性**: `storage` のスキーマを `dimensions.<dim_id>` と `biomes.<biome_id>` の疎結合な構造に分離し、将来新ディメンションと新バイオーム群が追加された際も、コア GUI ロジックを全面改修せずにエントリと進捗 JSON を追加するだけで対応可能とする。

### FR-7: 管理者向け機能（OP 権限レベル 2 以上）
- `/reload` 時に既存の探索記録を破壊せず、不足しているマスタ定義・スコアボード・トリガーのみを安全に初期化する機能。
- テスト・サーバーリセット用のデータ初期化コマンド（明示的な管理者用 function 実行）。
- デバッグ用に特定バイオーム／ディメンションの発見状態をテスト切替する補助関数。
- サーバー全体のコマンドフィードバック（Java Edition 26.4 ゲームルール `send_command_feedback`）を切り替える管理者用関数（`admin/feedback_off`・`admin/feedback_on`）。

---

## 4. 画面構成・遷移設計（GUI Screen Flow）

```mermaid
flowchart TD
    Entry["起動導線: ポーズ画面 / クイックアクション / /trigger"] --> Hub["Atlas Hub (トップ画面)"]

    Hub --> Summary["全体進捗サマリー (X / 67 発見済み)"]
    Hub --> Featured264["[26.4 特集] 26.4 Deep Freeze 専用枠 (Ice Caves)"]
    Hub --> DimSelect["ディメンション別図鑑メニュー"]
    Hub --> ExtDims["発見済みディメンション一覧 (将来・カスタム対応枠)"]

    Featured264 --> IceDetail["Ice Caves 詳細画面 (発見済み時: 発見者・日数 / 未発見時: ???案内)"]

    DimSelect --> ListOW["Overworld 一覧 (57種・縦スクロール)"]
    DimSelect --> ListNether["The Nether 一覧 (5種)"]
    DimSelect --> ListEnd["The End 一覧 (5種)"]

    ListOW --> BiomeDetail["バイオーム詳細画面 (アイコン + 初発見者 + 発見日数)"]
    ListNether --> BiomeDetail
    ListEnd --> BiomeDetail

    ExtDims --> DimDetail["ディメンション詳細画面 (ID + 初発見者 + 発見日数 + 対応バイオーム数)"]
```

### 各画面の仕様方針
- **Atlas Hub（`minecraft:multi_action`）**: 全体達成率、26.4 専用ボタン（状態に応じてラベル変化）、Overworld / Nether / End の各達成率付きボタン、発見済みディメンション一覧ボタンを配置する。
- **ディメンション別バイオーム一覧（`minecraft:multi_action`）**: バニラ Dialog のネイティブ縦スクロール機能を活用し、ボタン一覧を 2列または 3列で表示する（必要に応じて発見済み/未発見の視認性を色・記号で区別）。フッターの `exit_action` で Hub へ戻る。
- **バイオーム／ディメンション詳細画面（`minecraft:multi_action` または `minecraft:notice`）**: `body` に `minecraft:item`（代表アイテム）と `minecraft:plain_message`（初発見者名・ゲーム内日数・解説/バッジ）を並べ、戻るボタンで元の画面へ戻れるようにする。

---

## 5. 非機能要件（Non-Functional Requirements）

1. **サーバー負荷の最小化**
   - 毎 tick 全プレイヤーに対してバイオーム判定コマンドを走らせず、Minecraft ネイティブの `minecraft:location` 進捗（20 tick 毎評価）および `minecraft:changed_dimension` イベント駆動を採用する。
   - `tick` 関数は `@a[scores={<trigger>=1..}]`（GUI 操作を行ったプレイヤーのみ）およびトリガーの `scoreboard players enable` 維持のみに限定する。
2. **純バニラ互換性・安全性**
   - Minecraft Java Edition 26.4 バニラサーバーで追加プラグイン・MOD なしに動作する。
   - 非 OP プレイヤーが `/trigger` 以外の権限が必要なコマンドを誤って踏まない構造にする。
3. **データ永続性と `/reload` 耐性**
   - 発見データは `minecraft:storage` に保存し、サーバー再起動や `/reload` によって消去・上書きされない設計とする（初回初期化フラグによるガード）。

---

## 6. Minecraft 26.4 技術仕様・制約まとめ

| 項目 | 26.4 での仕様・制約 | 本データパックでの対応方針 |
| :--- | :--- | :--- |
| **`pack.mcmeta`** | `pack_format` は非推奨。`min_format` / `max_format` が必須（`129.0`） | `"min_format": [129, 0]`, `"max_format": [129, 0]` を指定 |
| **Predicate 構文** | 26.3+ で `"condition"` が **`"type"`（必須）** に変更。配列略記や `minecraft:reference` は廃止 | すべての進捗・Predicate JSON を `"type": "minecraft:location_check"` 準拠で生成 |
| **Dialog 動的表示** | Dialog 内のテキストコンポーネントは `nbt` / `score` / `selector` を直接解決しない（MC-297871） | サーバー `storage` を引数にマクロ関数（`function ... with storage ...`）を呼び、インライン SNBT の `/dialog show @s { ... }` を動的生成 |
| **Dialog Item Body** | 装飾表示フラグのキーは複数形ではなく単数形 `show_decoration` | スキーマ厳守（`show_decoration: false` / `true`） |
| **非 OP からの操作** | Dialog の `run_command` はプレイヤー権限で実行される（`/dialog` は権限レベル 2） | ボタンは `/trigger`（権限レベル 0）のみを発行し、サーバー側 tick 関数で `/dialog show` を代理実行 |
| **プレイヤー名の取得** | プレイヤーエンティティ NBT から直接文字列の名前を取得するタグが存在しない | `minecraft:fill_player_head` ルートテーブルでプレイヤーの頭を生成し、`components."minecraft:profile".name` を `storage` へコピー後、一時エンティティを削除 |
| **ゲーム内日数取得** | 経過日数はコマンド経由で取得が必要 | `execute store result storage ... int 1 run time query day` で取得 |

---

## 7. 今後の進め方・マイルストーン

1. **Phase 1: 要件定義・GitHub リポジトリ確定（現在）**
   - 要件定義書（本書）のレビュー・確定
   - GitHub Public リポジトリ名の決定および初回 Push
2. **Phase 2: 詳細設計**
   - 名前空間（Namespace）、`storage` JSON/NBT データ構造、`/trigger` アクション ID テーブル、67バイオームそれぞれの代表アイテムアイコン対応表の設計
3. **Phase 3: データパック実装**
   - ジェネレータスクリプトを活用した 67 バイオーム進捗 JSON・登録データの自動生成（表記ゆれ・スキーマミス防止）
   - ディメンション自動検知、初発見記録・通知、マクロによる動的 Dialog GUI 関数の実装
4. **Phase 4: 検証・テスト**
   - 全 JSON / `mcfunction` の静的構文・スキーマ検証（26.4 準拠チェック）
   - Java Edition 26.4 実機（マルチサーバー／非 OP アカウント）での動作確認手順の整備
