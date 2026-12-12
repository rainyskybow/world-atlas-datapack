# 毎tick処理: トリガー維持とUI操作プレイヤーのディスパッチのみを実行
scoreboard players enable @a world_atlas
execute as @a[scores={world_atlas=1..}] run function world_atlas:ui/dispatch
