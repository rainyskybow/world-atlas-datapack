# 進捗図鑑同期バージョンを更新して全プレイヤーへ再同期を促す
scoreboard players add #server_ver world_atlas.tmp 1
execute store result storage world_atlas:state sync_version int 1 run scoreboard players get #server_ver world_atlas.tmp
