# World Atlas Datapack (`world-atlas-datapack`)

Minecraft Java Edition **26.4**（"Deep Freeze" / Data Pack Format `129.0`）向けの、サーバー全員で共有できる探索図鑑データパックです。

## 主な特徴
- **サーバー全員共有の探索図鑑**: いずれかのプレイヤーが未発見のバイオーム・ディメンションに到達すると、サーバー全体で図鑑が解放されます。
- **26.4 Deep Freeze 専用別枠**: 最新バージョン 26.4 で追加された `minecraft:ice_caves`（氷の洞窟）をトップ画面の別枠でフィーチャーします（26.2 `minecraft:sulfur_caves` / 26.3 `minecraft:dappled_forest` にもバージョンバッジを表示）。
- **自然生成 67バイオーム網羅**: Overworld 57種・The Nether 5種・The End 5種の計67種に対応。未発見項目は `???` で伏せられ、初発見者名と発見時のゲーム内日数を記録します。
- **将来の新ディメンション拡張対応**: `minecraft:changed_dimension` とプレイヤー `Dimension` NBT により、将来の公式新ディメンション（*The Sift* 等）やカスタムディメンションも自動検知・登録できる構造を備えています。
- **OP権限不要のバニラ Dialog GUI & `L` キー進捗図鑑**: ポーズ画面・クイックアクション（`G` キー）・`/trigger` から開ける Dialog GUI に加え、`L` キーの進捗画面（「26.4 Deep Freeze」タブ＋「バイオーム図鑑」タブ）でも全員同期で閲覧できます（クライアント MOD・リソースパック不要）。
- **快適なメニュー遷移・ツールチップ閲覧**: 動的画面は `after_action: "none"` によりボタン選択ごとにゲーム画面へ戻らず操作でき、Overworld は 3列タブ表示、各ボタンではホバーツールチップだけで初発見者・発見日数を確認できます（`Esc` キー／フッターの「閉じる」ボタンでどの画面からでも即座に終了でき、各画面内の戻るボタンで前の画面へ移動）。

## 導入手順
1. リポジトリの `pack.mcmeta` と `data/` ディレクトリを含むフォルダ（または ZIP 化したファイル）を、サーバーの `<ワールドフォルダ>/datapacks/world-atlas-datapack/` に配置します。
2. サーバーを起動している場合は `/reload` を実行します（未起動の場合はそのまま起動します）。
3. 確認として管理者で `/function world_atlas:admin/status` を実行し、現在の集計が表示されれば導入完了です。

## 使い方（全プレイヤー共通・OP不要）
- **`L` キー（進捗画面）から図鑑を見る**: 通常の進捗画面を開くと「World Atlas: 26.4 Deep Freeze」と「World Atlas: バイオーム図鑑」タブが追加されており、サーバー全員の発見状況と自動同期されます（未発見バイオームは非表示のためネタバレしません）。
- **ポーズ画面から開く**: Esc キーでポーズ画面を開き、追加された「World Atlas 図鑑」ボタンを選択します。
- **クイックアクションから開く**: Minecraft のクイックアクションキー（Quick Actions / 既定 `G` キー）から「World Atlas 図鑑」を呼び出します。
- **コマンドから直接開く**: チャット欄で `/trigger world_atlas set 1` を実行すると、図鑑のトップ画面を直接開きます（操作中にゲーム画面へ戻ることなく閲覧でき、一覧からの詳細遷移では `/trigger` ログも発生しません）。
  - `/trigger world_atlas set 2`: 26.4 Deep Freeze 特集枠（Ice Caves）を直接開きます。
  - `/trigger world_atlas set 3`: 発見済みディメンション一覧を直接開きます。
  - 一覧画面ではボタンにカーソルを合わせるだけで初発見者・発見日数をツールチップ確認でき、画面内の戻るボタンで前画面・トップ画面へ移動、`Esc` キーまたは下部「閉じる」ボタンでどの画面からでも終了できます。

## 管理者向けコマンド（OP 権限レベル 2 以上）
- `/function world_atlas:admin/status`: サーバー全体およびディメンション別の発見数サマリーを自分宛に表示します。
- `/function world_atlas:admin/feedback_off`: サーバー全体のコマンドフィードバック（`send_command_feedback`）をオフにし、`/trigger` 実行ログ等を非表示にします（他のコマンド実行結果も非表示になります）。
- `/function world_atlas:admin/feedback_on`: サーバー全体のコマンドフィードバック（`send_command_feedback`）をオンに戻します。
- `/function world_atlas:admin/reset`: サーバーの発見記録ストレージと全プレイヤーの検知・図鑑用進捗を初期化します。
- `/function world_atlas:admin/unlock_all_test`: GUI 表示確認テスト用に、全67バイオームを一括解放状態にします。

## 開発・テスト手順（Node.js 20+）
1. データパックの再生成:
   ```sh
   node scripts/generate-datapack.mjs
   ```
2. 自動検証テスト（26.4 スキーマ準拠・参照整合性・規約チェック）の実行:
   ```sh
   node --test tests/validate-datapack.test.mjs
   ```

## 将来の新ディメンション・バイオーム拡張方法
新しい公式ディメンションやカスタムディメンション自体は進入時に自動登録されます。新ディメンション配下のバイオーム一覧も図鑑へ追加したい場合は、[詳細設計書 (`docs/design.md`)](docs/design.md) の「将来の新ディメンション・新バイオーム拡張手順」に沿って `scripts/biomes.mjs` を更新し再生成してください。

## ドキュメント
- [要件定義書 (`docs/requirements.md`)](docs/requirements.md)
- [詳細設計書 (`docs/design.md`)](docs/design.md)
- [AIエージェント開発ガイドライン (`AGENTS.md`)](AGENTS.md)

## 作業情報
- 作業担当モデル: Gemini 4 Neon
