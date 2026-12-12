# 発見状態に応じてバイオーム詳細画面を構築するマクロ
$execute if data storage world_atlas:state biomes.$(id){discovered:1b} run function world_atlas:ui/build_biome_detail_discovered with storage world_atlas:tmp req
$execute unless data storage world_atlas:state biomes.$(id){discovered:1b} run function world_atlas:ui/build_biome_detail_undiscovered with storage world_atlas:tmp req
function world_atlas:ui/show_multi_action_macro with storage world_atlas:ui render
