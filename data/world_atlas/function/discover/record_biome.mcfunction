# バイオーム初発見の記録処理
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
function world_atlas:discover/extract_player_name
execute store result storage world_atlas:tmp day int 1 run time query day
scoreboard players set #calc world_atlas.tmp 0
execute store result score #calc world_atlas.tmp run data get storage world_atlas:state counts.total
scoreboard players add #calc world_atlas.tmp 1
execute store result storage world_atlas:state counts.total int 1 run scoreboard players get #calc world_atlas.tmp
data modify storage world_atlas:tmp req.day set from storage world_atlas:tmp day
function world_atlas:discover/record_biome_macro with storage world_atlas:tmp req
