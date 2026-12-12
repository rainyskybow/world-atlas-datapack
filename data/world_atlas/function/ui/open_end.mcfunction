# open_end 一覧画面構築
data modify storage world_atlas:ui render.title set value {text:"ジ・エンド図鑑 (全5種)",color:"light_purple",bold:true}
data modify storage world_atlas:ui render.body set value [{type:"minecraft:plain_message",contents:{text:"The End のバイオーム一覧です。\nバイオームを選択すると発見詳細を表示します。",color:"white"}}]
data modify storage world_atlas:ui render.columns set value 1
data modify storage world_atlas:ui render.actions set value []
execute if data storage world_atlas:state biomes.the_end{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.the_end",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 163"}}
execute unless data storage world_atlas:state biomes.the_end{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 163"}}
execute if data storage world_atlas:state biomes.end_highlands{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.end_highlands",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 164"}}
execute unless data storage world_atlas:state biomes.end_highlands{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 164"}}
execute if data storage world_atlas:state biomes.end_midlands{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.end_midlands",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 165"}}
execute unless data storage world_atlas:state biomes.end_midlands{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 165"}}
execute if data storage world_atlas:state biomes.small_end_islands{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.small_end_islands",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 166"}}
execute unless data storage world_atlas:state biomes.small_end_islands{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 166"}}
execute if data storage world_atlas:state biomes.end_barrens{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{translate:"biome.minecraft.end_barrens",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 167"}}
execute unless data storage world_atlas:state biomes.end_barrens{discovered:1b} run data modify storage world_atlas:ui render.actions append value {label:{text:"??? [未発見]",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 167"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
data modify storage world_atlas:ui render.exit_action set value {label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
function world_atlas:ui/show_multi_action_macro with storage world_atlas:ui render
