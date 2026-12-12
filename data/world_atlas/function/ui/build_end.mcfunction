# end 一覧画面 Compound 構築
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"ジ・エンド図鑑 (全5種)",color:"light_purple",bold:true},body:[{type:"minecraft:plain_message",contents:{text:"The End のバイオーム一覧です。\nバイオームを選択するとトリガーログなしで詳細を表示します。",color:"white"}}],pause:false,after_action:"close",columns:1,actions:[],exit_action:{label:{text:"閉じる",color:"white"}}}
data modify storage world_atlas:tmp req set value {id:"the_end",dim_key:"the_end",dim_label:"The End",icon:"minecraft:end_stone",badge:"",is_featured_264:0b,back_trigger:30}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"end_highlands",dim_key:"the_end",dim_label:"The End",icon:"minecraft:chorus_fruit",badge:"",is_featured_264:0b,back_trigger:30}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"end_midlands",dim_key:"the_end",dim_label:"The End",icon:"minecraft:purpur_block",badge:"",is_featured_264:0b,back_trigger:30}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"small_end_islands",dim_key:"the_end",dim_label:"The End",icon:"minecraft:end_stone_bricks",badge:"",is_featured_264:0b,back_trigger:30}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:tmp req set value {id:"end_barrens",dim_key:"the_end",dim_label:"The End",icon:"minecraft:obsidian",badge:"",is_featured_264:0b,back_trigger:30}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:ui render.actions append value {label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
