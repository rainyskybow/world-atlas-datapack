# トリガー値に応じた画面ディスパッチ（未知の値はトップ画面へフォールバック）
scoreboard players operation #action world_atlas.tmp = @s world_atlas
scoreboard players set @s world_atlas 0
scoreboard players set #handled world_atlas.tmp 0
execute if score #action world_atlas.tmp matches 1 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 1 run function world_atlas:ui/open_hub
execute if score #action world_atlas.tmp matches 2 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 2 run function world_atlas:ui/open_featured_264
execute if score #action world_atlas.tmp matches 3 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 3 run function world_atlas:ui/open_dimension_list
execute if score #action world_atlas.tmp matches 10 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 10 run function world_atlas:ui/open_overworld_p1
execute if score #action world_atlas.tmp matches 11 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 11 run function world_atlas:ui/open_overworld_p2
execute if score #action world_atlas.tmp matches 12 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 12 run function world_atlas:ui/open_overworld_p3
execute if score #action world_atlas.tmp matches 20 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 20 run function world_atlas:ui/open_nether
execute if score #action world_atlas.tmp matches 30 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 30 run function world_atlas:ui/open_end
execute if score #action world_atlas.tmp matches 99 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 99 run dialog clear @s
execute if score #action world_atlas.tmp matches 101..167 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 101..167 run function world_atlas:ui/dispatch_biome_detail
execute if score #action world_atlas.tmp matches 201..250 run scoreboard players set #handled world_atlas.tmp 1
execute if score #action world_atlas.tmp matches 201..250 run function world_atlas:ui/open_dimension_detail
execute if score #handled world_atlas.tmp matches 0 run function world_atlas:ui/open_hub
