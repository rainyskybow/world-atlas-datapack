# nether 一覧画面 Compound 構築（マクロ改行なし）
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"ネザー図鑑 (全5種)",color:"red",bold:true},body:[{type:"minecraft:plain_message",width:280,contents:{text:"The Nether のバイオーム一覧です。",color:"white"}},{type:"minecraft:plain_message",width:280,contents:{text:"カーソルで発見者/日数を確認、クリックでアイコン詳細を表示します。",color:"gray"}}],pause:false,after_action:"none",columns:1,actions:[],exit_action:{label:{text:"トップ画面へ戻る",color:"white"},width:200,action:{type:"run_command",command:"trigger world_atlas set 1"}}}
data modify storage world_atlas:tmp req set value {id:"nether_wastes",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:netherrack",badge:"",is_featured_264:0b,back_trigger:20,btn_width:240}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"warped_forest",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:warped_nylium",badge:"",is_featured_264:0b,back_trigger:20,btn_width:240}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"crimson_forest",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:crimson_nylium",badge:"",is_featured_264:0b,back_trigger:20,btn_width:240}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"soul_sand_valley",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:soul_sand",badge:"",is_featured_264:0b,back_trigger:20,btn_width:240}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"basalt_deltas",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:basalt",badge:"",is_featured_264:0b,back_trigger:20,btn_width:240}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:ui render.actions append value {label:{text:"メニューを閉じる",color:"gray"},width:240,tooltip:{text:"図鑑を閉じてゲームへ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 99"}}
