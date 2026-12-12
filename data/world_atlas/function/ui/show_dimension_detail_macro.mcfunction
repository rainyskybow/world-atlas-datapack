# ディメンション詳細画面表示マクロ
$data modify storage world_atlas:ui render.title set value {text:"ディメンション詳細: $(id)",color:"yellow",bold:true}
$data modify storage world_atlas:ui render.body set value [{type:"minecraft:item",item:{id:"minecraft:ender_eye"},description:{contents:{text:"ディメンション ID: $(id)",color:"yellow"}},show_decoration:false},{type:"minecraft:plain_message",contents:{text:"状態: 発見済み\n初発見者: ",color:"white",extra:[{text:"",color:"aqua"},{text:"\n発見日: $(day)日目\n拡張メモ: バニラ基本3ディメンション以外の未知・カスタムディメンションも自動記録されます。",color:"white"}]}}]
execute if data storage world_atlas:ui cur_dim{id:"minecraft:overworld"} run data modify storage world_atlas:ui render.body[0].item.id set value "minecraft:grass_block"
execute if data storage world_atlas:ui cur_dim{id:"minecraft:the_nether"} run data modify storage world_atlas:ui render.body[0].item.id set value "minecraft:netherrack"
execute if data storage world_atlas:ui cur_dim{id:"minecraft:the_end"} run data modify storage world_atlas:ui render.body[0].item.id set value "minecraft:end_stone"
data modify storage world_atlas:ui render.body[1].contents.extra[0].text set from storage world_atlas:ui cur_dim.discoverer
data modify storage world_atlas:ui render.columns set value 1
data modify storage world_atlas:ui render.actions set value [{label:{text:"ディメンション一覧へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 3"}},{label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}]
execute if data storage world_atlas:ui cur_dim{id:"minecraft:overworld"} run data modify storage world_atlas:ui render.actions prepend value {label:{text:"Overworld バイオーム一覧を見る",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 10"}}
execute if data storage world_atlas:ui cur_dim{id:"minecraft:the_nether"} run data modify storage world_atlas:ui render.actions prepend value {label:{text:"The Nether バイオーム一覧を見る",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 20"}}
execute if data storage world_atlas:ui cur_dim{id:"minecraft:the_end"} run data modify storage world_atlas:ui render.actions prepend value {label:{text:"The End バイオーム一覧を見る",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 30"}}
data modify storage world_atlas:ui render.exit_action set value {label:{text:"閉じる",color:"white"}}
function world_atlas:ui/show_multi_action_macro with storage world_atlas:ui render
