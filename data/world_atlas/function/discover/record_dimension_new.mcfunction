# 新規ディメンションの初発見記録
function world_atlas:discover/extract_player_name
execute store result storage world_atlas:tmp day int 1 run time query day
scoreboard players set #calc world_atlas.tmp 0
execute store result score #calc world_atlas.tmp run data get storage world_atlas:state counts.dimensions
execute store result storage world_atlas:tmp dim_index int 1 run scoreboard players get #calc world_atlas.tmp
scoreboard players add #calc world_atlas.tmp 201
execute store result storage world_atlas:tmp trigger_id int 1 run scoreboard players get #calc world_atlas.tmp
scoreboard players set #calc world_atlas.tmp 0
execute store result score #calc world_atlas.tmp run data get storage world_atlas:state counts.dimensions
scoreboard players add #calc world_atlas.tmp 1
execute store result storage world_atlas:state counts.dimensions int 1 run scoreboard players get #calc world_atlas.tmp
function world_atlas:discover/commit_dimension_macro with storage world_atlas:tmp
