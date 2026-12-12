# 毎tick処理: トリガー維持、O(1)進捗図鑑同期チェック、UI操作プレイヤーのディスパッチ
scoreboard players enable @a world_atlas
execute as @a unless score @s world_atlas.ver = #server_ver world_atlas.tmp run function world_atlas:sync/player
execute as @a[scores={world_atlas=1..}] run function world_atlas:ui/dispatch
