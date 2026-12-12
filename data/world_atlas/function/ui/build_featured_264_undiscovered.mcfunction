# 26.4 特集枠（未発見表示）
data modify storage world_atlas:ui render.title set value {text:"[26.4 Deep Freeze 特集] ???",color:"aqua",bold:true}
data modify storage world_atlas:ui render.body set value [{type:"minecraft:item",item:{id:"minecraft:packed_ice_bricks"},description:{contents:{text:"26.4 Deep Freeze 新領域 (未発見)",color:"gray"}},show_decoration:false},{type:"minecraft:plain_message",contents:{text:"状態: ??? (未発見)\n寒冷バイオームの地下に広がる 26.4 の新バイオームを探検しよう。",color:"gray"}}]
data modify storage world_atlas:ui render.columns set value 2
data modify storage world_atlas:ui render.actions set value [{label:{text:"Overworld 地下・海一覧へ",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 12"}},{label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}]
data modify storage world_atlas:ui render.exit_action set value {label:{text:"閉じる",color:"white"}}
