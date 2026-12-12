# 詳細設計書: World Atlas Datapack (`world-atlas-datapack`)

本ドキュメントは [要件定義書](requirements.md) に基づく Minecraft Java Edition **26.4**（Data Pack Format `129.0`）向けデータパックの詳細設計を定義します。

---

## 1. ディレクトリ構成と名前空間

名前空間は `world_atlas` とし、Minecraft 1.21 以降（26.4 含む）の単数形ディレクトリ規約に準拠します。

```text
world-atlas-datapack/
├── AGENTS.md
├── README.md
├── pack.mcmeta
├── docs/
│   ├── requirements.md
│   └── design.md
├── scripts/
│   ├── biomes.mjs                  # 全67バイオーム・ディメンション定義マスタ
│   └── generate-datapack.mjs       # データパック一式生成スクリプト
├── tests/
│   └── validate-datapack.test.mjs  # 26.4仕様準拠・参照整合性・規約検証テスト
└── data/
    ├── minecraft/
    │   └── tags/
    │       ├── dialog/
    │       │   ├── pause_screen_additions.json
    │       │   └── quick_actions.json
    │       └── function/
    │           ├── load.json
    │           └── tick.json
    └── world_atlas/
        ├── advancement/
        │   ├── atlas_264/
        │   │   ├── root.json             # Lキー用 26.4 Deep Freeze 専用タブ
        │   │   └── ice_caves.json        # 26.4 Ice Caves 同期進捗 (hidden: true)
        │   ├── atlas/
        │   │   ├── root.json             # Lキー用 バイオーム図鑑タブ
        │   │   ├── dim_*.json            # ディメンション見出しノード (3種)
        │   │   ├── ow_group_*.json       # Overworld グループ見出しノード (3種)
        │   │   └── biome/
        │   │       └── <67個の同期進捗>.json
        │   └── discover/
        │       ├── dimension_changed.json
        │       └── biome/
        │           └── <67個の検知用隠し進捗>.json
        ├── dialog/
        │   └── launcher.json
        ├── function/
        │   ├── load.mcfunction
        │   ├── init_storage.mcfunction
        │   ├── tick.mcfunction
        │   ├── admin/
        │   │   ├── feedback_off.mcfunction
        │   │   ├── feedback_on.mcfunction
        │   │   ├── reset.mcfunction
        │   │   ├── status.mcfunction
        │   │   └── unlock_all_test.mcfunction
        │   ├── sync/
        │   │   ├── bump_version.mcfunction
        │   │   └── player.mcfunction
        │   ├── discover/
        │   │   ├── extract_player_name.mcfunction
        │   │   ├── on_dimension_change.mcfunction
        │   │   ├── check_current_dimension.mcfunction
        │   │   ├── register_dimension_macro.mcfunction
        │   │   ├── record_dimension_new.mcfunction
        │   │   ├── commit_dimension_macro.mcfunction
        │   │   ├── record_biome.mcfunction
        │   │   ├── record_biome_macro.mcfunction
        │   │   └── biome/
        │   │       └── <67個のバイオーム検知関数>.mcfunction
        │   └── ui/
        │       ├── dispatch.mcfunction
        │       ├── dispatch_biome_detail.mcfunction
        │       ├── show_dialog_macro.mcfunction
        │       ├── build_*.mcfunction      # 完全なDialog Compoundを構築するビルダー群
        │       ├── append_biome_*.mcfunction
        │       ├── open_*.mcfunction       # build_* + show_dialog_macro 実行
        │       └── biome/
        │           └── <67個のバイオーム詳細遷移関数>.mcfunction
        └── loot_table/
            └── player_head.json
```

---

## 2. スコアボード・Storage スキーマ設計

### 2.1 スコアボードオブジェクト

| オブジェクト名 | クライテリア | 用途 |
| :--- | :--- | :--- |
| `world_atlas` | `trigger` | 非 OP プレイヤーからの Dialog / チャット操作受付 |
| `world_atlas.tmp` | `dummy` | アクション番号判定・加算・サーバー同期バージョン保持（`#server_ver`）用の一時変数 |
| `world_atlas.ver` | `dummy` | 各プレイヤーの進捗図鑑同期済みバージョン（`#server_ver` と不一致時のみ同期実行） |

### 2.2 `world_atlas:state`（永続化データ）

サーバー再起動や `/reload` を跨いで保持される探索状態データです。

```snbt
{
  initialized: 1b,
  sync_version: 1,
  counts: {
    total: 0,
    overworld: 0,
    the_nether: 0,
    the_end: 0,
    dimensions: 0
  },
  biomes: {
    plains: { discovered: 0b, discoverer: "", day: 0 },
    ice_caves: { discovered: 0b, discoverer: "", day: 0 }
    // ... 全67種
  },
  dimensions: {
    "minecraft:overworld": {
      discovered: 1b,
      discoverer: "PlayerName",
      day: 0,
      is_vanilla: 1b,
      index: 0,
      trigger_id: 201
    }
  },
  dimension_list: [
    {
      id: "minecraft:overworld",
      discoverer: "PlayerName",
      day: 0,
      is_vanilla: 1b,
      index: 0,
      trigger_id: 201
    }
  ]
}
```

### 2.3 一時ストレージ

- `world_atlas:tmp`:
  - `player_name`: `minecraft:fill_player_head` 経由で抽出したプレイヤー名（失敗時の既定値は `"不明"`）
  - `day`: `time query day` の整数値
  - `dim_id`: `entity @s Dimension` から取得したディメンション ID 文字列
  - `dim_index`, `trigger_id`: 新規ディメンション登録時の連番インデックスおよびトリガー ID
  - `req`: バイオーム発見・詳細表示処理に渡すリクエスト構造体（`id`, `dim_key`, `dim_label`, `icon`, `badge`, `is_featured_264`, `back_trigger`）
- `world_atlas:ui`:
  - `render`: 完全な Dialog Compound（`type: "minecraft:multi_action"` を含む全フィールド）を保持し、`show_dialog_macro` に渡すほか、親画面ボタンの `action.dialog` へ埋め込む用途にも再利用する
  - `sub_featured_264`, `sub_ow_p1`, `sub_nether`, `sub_end`, `sub_dims`: Hub 埋め込み用の事前構築済みサブダイアログ Compound
  - `hub`: `show_hub_macro` 用の集計値および `ice_caves` 状態テキスト
  - `tmp_btn`, `tmp_detail`, `tmp_dims`, `tmp_dim_detail`, `cur_dim`: ボタン・詳細画面・ディメンション一覧構築用の一時データ

---

## 3. Trigger ID 設計（`world_atlas`）

非 OP プレイヤーがすべての画面遷移を行えるよう、動的生成の起点およびページ切替・再読込ボタンは `/trigger world_atlas set <ID>`（権限レベル `0`）を使用します。なお、Hub から各メニューおよび各一覧から詳細画面への通常の遷移には `show_dialog` 埋め込みを用いるため、閲覧中に `/trigger` ログは発生しません。

| ID 範囲 | 遷移先画面 |
| :--- | :--- |
| `1` | Atlas Hub（トップ画面） |
| `2` | 26.4 Deep Freeze 専用枠（`minecraft:ice_caves`） |
| `3` | 発見済みディメンション一覧（バニラ ＋ 将来・カスタム対応枠） |
| `10` | Overworld バイオーム一覧 ページ 1/3（#1〜20） |
| `11` | Overworld バイオーム一覧 ページ 2/3（#21〜40） |
| `12` | Overworld バイオーム一覧 ページ 3/3（#41〜57） |
| `20` | The Nether バイオーム一覧（全5種） |
| `30` | The End バイオーム一覧（全5種） |
| `99` | Dialog を明示的に閉じる（`dialog clear @s`） |
| `101` 〜 `167` | 各バイオーム詳細画面（`100 + index`、全67種に対応） |
| `201` 〜 `250` | 発見済みディメンション詳細画面（`dimension_list[ID - 201]` に対応） |
| その他（未定義値） | 異常値フォールバックとして Atlas Hub（`1`）へ遷移 |

---

## 4. 検知・記録・セキュリティ設計

### 4.1 バイオーム・ディメンション検知
- **バイオーム検知**: 全67種の隠し進捗（`display` なし）が `minecraft:location` トリガー（20 tick 毎のネイティブ評価）および 26.4 準拠 Predicate（`"type": "minecraft:location_check"`, `"predicate": {"biomes": "minecraft:<id>"}`）で判定し、`rewards.function` を発火します。
- **ディメンション検知**: `world_atlas:discover/dimension_changed` が `minecraft:changed_dimension`（条件なし）で発火し、報酬関数内で毎回 `advancement revoke` を行ってから `entity @s Dimension` を取得します。さらに各バイオーム関数側でも現在ディメンションの未登録チェックを行うことで、初期スポーン地点（Overworld）も確実に記録します。

### 4.2 プレイヤー名取得とインジェクション対策
- 一時的な `minecraft:item_display` をプレイヤー位置に召喚し、`loot replace entity ... container.0 loot world_atlas:player_head` で `minecraft:fill_player_head` を適用後、`item.components."minecraft:profile".name` を `world_atlas:tmp player_name` へコピーし、直後に `kill` で削除します。
- Dialog 画面でプレイヤー名を表示する際は、生の文字列展開ではなく `data modify storage ... set from storage ...` によって NBT テキストコンポーネントの `text` フィールドへ格納し、親構造ごとマクロ展開することで SNBT 構文破壊・インジェクションを防止します。

### 4.3 `/reload` 耐性と非破壊初期化
- `init_storage.mcfunction` は `initialized` フラグを確認して既存の `counts` / `dimensions` / `dimension_list` を保護しつつ、個別バイオームキー単位で `execute unless data storage world_atlas:state biomes.<id>` を確認するため、将来バイオームを追加して `/reload` しても過去の発見記録が失われません。

### 4.4 `after_action: "none"` による画面維持・`show_dialog` 遷移・UX 設計
- **ゲーム画面への戻り防止（`pause: false` + `after_action: "none"`）**:
  - Minecraft Java Edition の Dialog 仕様上、ボタン押下時は常に `after_action` が評価され、既定値 `"close"` のままだと次画面の到着や `show_dialog` 切替前にクライアントがゲーム画面へ戻る挙動が発生します。
  - 本データパックでは `launcher.json` を含む全 Dialog に `pause: false` と `after_action: "none"` を設定し、ボタン押下後も現在の Dialog を開いたまま待機させ、次画面でシームレスに上書き置換します。
  - 明示的に画面を閉じたい場合は `trigger world_atlas set 99`（`dialog clear @s`）を呼び出す「閉じる」ボタン／`exit_action` を使用します。サブ画面および詳細画面では `exit_action`（`Esc` キー）を「戻る」に割り当て、誤ってゲーム画面へ落ちない操作導線としています。
- **インライン `show_dialog` 埋め込み**:
  - 各画面ビルダー（`ui/build_*.mcfunction`）が独立した完全な `minecraft:multi_action` Dialog Compound を `world_atlas:ui render` に構築します。
  - バイオーム一覧・ディメンション一覧の各ボタンおよび Atlas Hub の 5 つの遷移先には事前構築した子ダイアログを `action: { type: "show_dialog", dialog: ... }` として埋め込みます。
- **ホバーツールチップと 3列タブレイアウト**:
  - 発見済みバイオーム・ディメンションボタンの `tooltip` に、NBT コピーで安全に格納した初発見者名と発見日数を表示し、詳細画面を開かなくても一覧上で確認可能としています。
  - Overworld 一覧は `columns: 3`・`width: 105` のコンパクトな 3列レイアウトとし、先頭 3ボタンを `1/3`・`2/3`・`3/3` のタブ切替バーとして配置しています。

### 4.5 `L` キー進捗図鑑タブと O(1) サーバー同期
- **2つの閲覧用進捗タブ**:
  - `world_atlas:atlas_264/root`（背景 `minecraft:block/packed_ice`）配下に `ice_caves` を配置した 26.4 Deep Freeze 専用タブ。
  - `world_atlas:atlas/root`（背景 `minecraft:block/stone_bricks`）配下にディメンション見出し（Overworld / Nether / End）、Overworld サブグループ（3種）、および全67バイオームを配置した図鑑タブ。
- **ネタバレ防止**: 67バイオームと `atlas_264/ice_caves` はすべて `hidden: true`、`show_toast: false`、`announce_to_chat: false`、`criteria.discovered.trigger: "minecraft:impossible"` とし、未発見時は進捗ツリーに表示されません。
- **O(1) バージョン同期**: サーバーは `world_atlas:state sync_version` とスコアボード `#server_ver world_atlas.tmp` を保持します。`tick.mcfunction` は `@a` に対して `unless score @s world_atlas.ver = #server_ver world_atlas.tmp` の 1 条件のみを評価し、初発見時・管理リセット時・テスト一括解放時および新規プレイヤー参加時にのみ `world_atlas:sync/player` を実行して全進捗を同期します。

### 4.6 コマンドフィードバック切替（管理者向け）
- `admin/feedback_off.mcfunction` および `admin/feedback_on.mcfunction` により、Java Edition 26.4 のゲームルール `send_command_feedback`（`false` / `true`）を切り替えます。実行時には他コマンドのフィードバックも影響を受ける旨をチャットに通知します。

---

## 5. 将来の新ディメンション・新バイオーム拡張手順

1. **自動検知のみで行う場合（追加作業不要）**:
   - 新しい公式ディメンション（*The Sift* 等）やカスタムディメンションへ誰かが入った時点で、`dimension_changed` 進捗が `entity @s Dimension` を自動取得し、`発見済みディメンション一覧` に追加されます。
2. **新ディメンションのバイオーム図鑑を追加する場合**:
   1. `scripts/biomes.mjs` の `DIMENSIONS` および `BIOMES` に新しいディメンション・バイオーム定義と代表アイコンを追加する。
   2. `scripts/generate-datapack.mjs` に新規ディメンション用の一覧遷移 ID（例: `40`）とボタンを追加する。
   3. `node scripts/generate-datapack.mjs` を実行して進捗 JSON と関数を再生成し、`node --test` で検証する。

---

## 6. 作業情報
- 作業担当モデル: Gemini 4 Neon
