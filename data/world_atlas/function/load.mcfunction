# World Atlas 初期化処理（リロード安全）
scoreboard objectives add world_atlas trigger
scoreboard objectives add world_atlas.tmp dummy
scoreboard objectives add world_atlas.ver dummy
function world_atlas:init_storage
scoreboard players enable @a world_atlas
execute as @a run function world_atlas:discover/check_current_dimension
