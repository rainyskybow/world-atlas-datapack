# バイオーム詳細（未発見：名称・アイコンは伏せる）
data modify storage world_atlas:ui render.title set value {text:"??? (未発見)",color:"gray",bold:true}
$data modify storage world_atlas:ui render.body set value [{type:"minecraft:item",item:{id:"minecraft:spyglass"},description:{contents:{text:"未発見のバイオーム",color:"gray"}},show_decoration:false},{type:"minecraft:plain_message",contents:{text:"状態: ??? (未発見)\n所属: $(dim_label)\nこのバイオームはまだサーバーの誰も発見していません。",color:"gray"}}]
data modify storage world_atlas:ui render.columns set value 2
$data modify storage world_atlas:ui render.actions set value [{label:{text:"一覧へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set $(back_trigger)"}},{label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}]
data modify storage world_atlas:ui render.exit_action set value {label:{text:"閉じる",color:"white"}}
