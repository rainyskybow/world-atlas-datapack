# 発見状態に応じてインライン詳細ダイアログ付きボタンを構築するマクロ
$execute if data storage world_atlas:state biomes.$(id){discovered:1b} run function world_atlas:ui/append_biome_btn_discovered with storage world_atlas:tmp req
$execute unless data storage world_atlas:state biomes.$(id){discovered:1b} run function world_atlas:ui/append_biome_btn_undiscovered with storage world_atlas:tmp req
