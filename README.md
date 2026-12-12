# World Atlas Datapack (`world-atlas-datapack`)

Minecraft Java Edition **26.4**（"Deep Freeze" / Data Pack Format `129.0`）向けの、サーバー全員で共有できる探索図鑑データパックです。

## 主な特徴
- **サーバー全員共有の探索図鑑**: いずれかのプレイヤーが未発見のバイオーム・ディメンションに到達すると、サーバー全体で図鑑が解放されます。
- **26.4 Deep Freeze 専用別枠**: 最新バージョン 26.4 で追加された `minecraft:ice_caves`（氷の洞窟）をトップ画面の別枠でフィーチャーします（26.2 `minecraft:sulfur_caves` / 26.3 `minecraft:dappled_forest` にもバージョンバッジを表示）。
- **自然生成 67バイオーム網羅**: Overworld 57種・The Nether 5種・The End 5種の計67種に対応。未発見項目は `???` で伏せられ、初発見者名と発見時のゲーム内日数を記録します。
- **将来の新ディメンション拡張対応**: `minecraft:changed_dimension` とプレイヤー `Dimension` NBT により、将来の公式新ディメンション（*The Sift* 等）やカスタムディメンションも自動検知・登録できる構造を備えています。
- **OP権限不要のバニラ Dialog GUI**: ポーズ画面・クイックアクション・`/trigger` から全プレイヤーが安全に閲覧できます（クライアント MOD・リソースパック不要）。

## ドキュメント
- [要件定義書 (`docs/requirements.md`)](docs/requirements.md)
- [AIエージェント開発ガイドライン (`AGENTS.md`)](AGENTS.md)

## 作業情報
- 作業担当モデル: Gemini 4 Neon
