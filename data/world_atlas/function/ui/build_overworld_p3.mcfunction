# overworld_p3 一覧画面 Compound 構築（マクロ改行なし）
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"オーバーワールド図鑑 (3/3)",color:"green",bold:true},body:[{type:"minecraft:plain_message",width:320,contents:{text:"オーバーワールド (3/3: 海洋・洞窟系 / 26.2・26.4含む)",color:"white"}},{type:"minecraft:plain_message",width:320,contents:{text:"カーソルで発見者/日数を確認、クリックでアイコン詳細を表示します。",color:"gray"}}],pause:false,after_action:"none",columns:3,actions:[],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
data modify storage world_atlas:ui render.actions append value {label:{text:"1/3 平原・森",color:"yellow"},width:105,tooltip:{text:"ページ 1/3 (平原・森林・サバンナ系) へ切替",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 10"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"2/3 山岳・荒野",color:"yellow"},width:105,tooltip:{text:"ページ 2/3 (山岳・ジャングル・荒野系) へ切替",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 11"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"[ 3/3 海・洞窟 ]",color:"aqua",bold:true},width:105,tooltip:{text:"現在表示中のページです",color:"aqua"}}
data modify storage world_atlas:tmp req set value {id:"snowy_beach",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:snowball",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"stony_shore",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:cobblestone",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"warm_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:brain_coral",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"lukewarm_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:tropical_fish",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"deep_lukewarm_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sea_pickle",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:kelp",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"deep_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:prismarine_shard",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"cold_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:cod",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"deep_cold_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:prismarine_crystals",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"frozen_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:salmon",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"deep_frozen_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:heart_of_the_sea",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"mushroom_fields",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:red_mushroom_block",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"dripstone_caves",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:pointed_dripstone",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"lush_caves",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:glow_berries",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"sulfur_caves",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sulfur",badge:" [26.2]",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"ice_caves",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:icicle",badge:" [26.4]",is_featured_264:1b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"deep_dark",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sculk_catalyst",badge:"",is_featured_264:0b,back_trigger:12,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:ui render.actions append value {label:{text:"トップ画面へ戻る",color:"yellow"},width:105,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
