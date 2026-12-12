# プレイヤー名取得: item_display 経由で minecraft:fill_player_head のプロファイル名を取得
data modify storage world_atlas:tmp player_name set value "不明"
execute at @s run summon minecraft:item_display ~ ~ ~ {Tags:["world_atlas.name_probe"]}
execute at @s run loot replace entity @n[type=minecraft:item_display,tag=world_atlas.name_probe,distance=..1] container.0 loot world_atlas:player_head
execute at @s run data modify storage world_atlas:tmp player_name set from entity @n[type=minecraft:item_display,tag=world_atlas.name_probe,distance=..1] item.components."minecraft:profile".name
kill @e[type=minecraft:item_display,tag=world_atlas.name_probe]
