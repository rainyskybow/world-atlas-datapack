# overworld_p2 一覧画面 Compound 構築（マクロ改行なし）
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"オーバーワールド図鑑 (2/3)",color:"green",bold:true},body:[{type:"minecraft:plain_message",width:320,contents:{text:"オーバーワールド (2/3: 山岳・ジャングル・荒野系)",color:"white"}},{type:"minecraft:plain_message",width:320,contents:{text:"カーソルで発見者/日数を確認、クリックでアイコン詳細を表示します。",color:"gray"}}],pause:false,after_action:"none",columns:3,actions:[],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
data modify storage world_atlas:ui render.actions append value {label:{text:"1/3 平原・森",color:"yellow"},width:105,tooltip:{text:"ページ 1/3 (平原・森林・サバンナ系) へ切替",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 10"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"[ 2/3 山岳・荒野 ]",color:"aqua",bold:true},width:105,tooltip:{text:"現在表示中のページです",color:"aqua"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"3/3 海・洞窟",color:"yellow"},width:105,tooltip:{text:"ページ 3/3 (海洋・洞窟系 / 26.2・26.4含む) へ切替",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 12"}}
data modify storage world_atlas:tmp req set value {id:"windswept_hills",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:emerald_ore",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"windswept_gravelly_hills",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:gravel",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"windswept_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:spruce_log",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"windswept_savanna",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:coarse_dirt",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"jungle",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:jungle_sapling",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"sparse_jungle",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:melon",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"bamboo_jungle",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:bamboo",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"badlands",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:terracotta",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"eroded_badlands",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:red_sand",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"wooded_badlands",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:orange_terracotta",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"meadow",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:cornflower",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"cherry_grove",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:cherry_sapling",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"grove",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:powder_snow_bucket",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"snowy_slopes",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:goat_horn",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"frozen_peaks",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:blue_ice",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"jagged_peaks",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:stone",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"stony_peaks",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:calcite",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"river",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:clay_ball",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"frozen_river",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:ice",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"beach",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:turtle_egg",badge:"",is_featured_264:0b,back_trigger:11,btn_width:105}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:ui render.actions append value {label:{text:"トップ画面へ戻る",color:"yellow"},width:105,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
