# ディメンション記録の書き込みと全体通知マクロ
$data modify storage world_atlas:state dimensions."$(dim_id)" set value {discovered:1b,discoverer:"",day:$(day),index:$(dim_index),trigger_id:$(trigger_id)}
$data modify storage world_atlas:state dimensions."$(dim_id)".discoverer set from storage world_atlas:tmp player_name
$data modify storage world_atlas:tmp new_dim_entry set value {id:"$(dim_id)",discoverer:"",day:$(day),index:$(dim_index),trigger_id:$(trigger_id)}
data modify storage world_atlas:tmp new_dim_entry.discoverer set from storage world_atlas:tmp player_name
data modify storage world_atlas:state dimension_list append from storage world_atlas:tmp new_dim_entry
$tellraw @a ["",{"text":"[World Atlas] ","color":"light_purple","bold":true},{"nbt":"player_name","storage":"world_atlas:tmp","color":"yellow"},{"text":" が新たなディメンション「$(dim_id)」を初発見しました！","color":"white"}]
execute as @a at @s run playsound minecraft:entity.experience_orb.pickup master @s ~ ~ ~ 0.8 1.0
