# open_nether 一覧画面構築
data modify storage world_atlas:ui render.title set value {text:"ネザー図鑑 (全5種)",color:"red",bold:true}
data modify storage world_atlas:ui render.body set value [{type:"minecraft:plain_message",contents:{text:"The Nether のバイオーム一覧です。\nバイオームを選択すると発見詳細を表示します。",color:"white"}}]
data modify storage world_atlas:ui render.columns set value 1
data modify storage world_atlas:ui render.actions set value []
execute if data storage world_atlas:state biomes.nether_wastes{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.nether_wastes",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 158"}}
execute unless data storage world_atlas:state biomes.nether_wastes{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 158"}}
execute if data storage world_atlas:state biomes.warped_forest{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.warped_forest",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 159"}}
execute unless data storage world_atlas:state biomes.warped_forest{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 159"}}
execute if data storage world_atlas:state biomes.crimson_forest{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.crimson_forest",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 160"}}
execute unless data storage world_atlas:state biomes.crimson_forest{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 160"}}
execute if data storage world_atlas:state biomes.soul_sand_valley{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.soul_sand_valley",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 161"}}
execute unless data storage world_atlas:state biomes.soul_sand_valley{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 161"}}
execute if data storage world_atlas:state biomes.basalt_deltas{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.basalt_deltas",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 162"}}
execute unless data storage world_atlas:state biomes.basalt_deltas{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 162"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
data modify storage world_atlas:ui render.exit_action set value {label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
function world_atlas:ui/show_multi_action_macro with storage world_atlas:ui render
