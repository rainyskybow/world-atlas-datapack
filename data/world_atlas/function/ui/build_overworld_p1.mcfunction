# overworld_p1 一覧画面 Compound 構築
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"オーバーワールド図鑑 (1/3)",color:"green",bold:true},body:[{type:"minecraft:plain_message",contents:{text:"オーバーワールド (1/3: 平原・森林・サバンナ系)\nバイオームを選択するとトリガーログなしで詳細を表示します。",color:"white"}}],pause:false,after_action:"close",columns:2,actions:[],exit_action:{label:{text:"閉じる",color:"white"}}}
data modify storage world_atlas:tmp req set value {id:"plains",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:grass_block",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"sunflower_plains",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sunflower",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"snowy_plains",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:snow_block",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"ice_spikes",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:packed_ice",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"desert",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sand",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"swamp",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:lily_pad",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"mangrove_swamp",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:mangrove_propagule",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:oak_sapling",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"flower_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:allium",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"birch_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:birch_sapling",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"dark_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:dark_oak_sapling",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"pale_garden",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:pale_oak_sapling",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"dappled_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:red_shrub",badge:" [26.3]",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"old_growth_birch_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:birch_log",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"old_growth_pine_taiga",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:podzol",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"old_growth_spruce_taiga",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:mossy_cobblestone",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"taiga",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:spruce_sapling",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"snowy_taiga",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sweet_berries",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"savanna",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:acacia_sapling",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"savanna_plateau",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:acacia_log",badge:"",is_featured_264:0b,back_trigger:10}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:ui render.actions append value {label:{text:"次のページ (2/3)",color:"yellow"},action:{type:"run_command",command:"trigger world_atlas set 11"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
