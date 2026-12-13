# バイオーム初発見の書き込みとサーバー全体通知・進捗同期マクロ
scoreboard players set #calc world_atlas.tmp 0
$execute store result score #calc world_atlas.tmp run data get storage world_atlas:state counts.$(dim_key)
scoreboard players add #calc world_atlas.tmp 1
$execute store result storage world_atlas:state counts.$(dim_key) int 1 run scoreboard players get #calc world_atlas.tmp
$data modify storage world_atlas:state biomes.$(id) set value {discovered:1b,discoverer:"",day:$(day)}
$data modify storage world_atlas:state biomes.$(id).discoverer set from storage world_atlas:tmp player_name
$execute if data storage world_atlas:tmp req{is_featured_264:1b} run tellraw @a ["",{"text":"[World Atlas | 26.4 Deep Freeze] ","color":"aqua","bold":true},{"nbt":"player_name","storage":"world_atlas:tmp","color":"yellow"},{"text":" が最新バージョンの領域「","color":"white"},{"translate":"biome.minecraft.$(id)","color":"aqua","bold":true},{"text":"」を初発見しました！ (全体 ","color":"white"},{"nbt":"counts.total","storage":"world_atlas:state","color":"green"},{"text":"/67)","color":"white"}]
$execute unless data storage world_atlas:tmp req{is_featured_264:1b} run tellraw @a ["",{"text":"[World Atlas] ","color":"gold","bold":true},{"nbt":"player_name","storage":"world_atlas:tmp","color":"yellow"},{"text":" が「","color":"white"},{"translate":"biome.minecraft.$(id)","color":"green","bold":true},{"text":"$(badge)」($(dim_label)) を初発見しました！ (全体 ","color":"white"},{"nbt":"counts.total","storage":"world_atlas:state","color":"green"},{"text":"/67)","color":"white"}]
execute if data storage world_atlas:tmp req{is_featured_264:1b} as @a at @s run playsound minecraft:ui.toast.challenge_complete master @s ~ ~ ~ 0.8 1.0
execute unless data storage world_atlas:tmp req{is_featured_264:1b} as @a at @s run playsound minecraft:entity.player.levelup master @s ~ ~ ~ 0.7 1.2
function world_atlas:sync/bump_version
