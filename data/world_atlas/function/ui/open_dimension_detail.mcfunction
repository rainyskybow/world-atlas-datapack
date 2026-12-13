# ディメンション詳細画面のインデックス解決
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
scoreboard players operation #calc world_atlas.tmp = #action world_atlas.tmp
scoreboard players remove #calc world_atlas.tmp 201
execute store result storage world_atlas:tmp dim_idx int 1 run scoreboard players get #calc world_atlas.tmp
data remove storage world_atlas:ui cur_dim
function world_atlas:ui/load_dimension_detail_macro with storage world_atlas:tmp
execute unless data storage world_atlas:ui cur_dim run function world_atlas:ui/open_dimension_list
execute if data storage world_atlas:ui cur_dim run function world_atlas:ui/show_dimension_detail_macro with storage world_atlas:ui cur_dim
