# 26.4 Deep Freeze 特集枠 Compound の構築
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run function world_atlas:ui/build_featured_264_discovered
execute unless data storage world_atlas:state biomes.ice_caves{discovered:1b} run function world_atlas:ui/build_featured_264_undiscovered
