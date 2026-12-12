# 26.4 特集枠（発見済み表示）
data modify storage world_atlas:ui render.title set value {text:"[26.4 Deep Freeze 特集] 氷の洞窟",color:"aqua",bold:true}
data modify storage world_atlas:ui render.body set value [{type:"minecraft:item",item:{id:"minecraft:icicle"},description:{contents:{translate:"biome.minecraft.ice_caves",color:"aqua"}},show_decoration:false},{type:"minecraft:plain_message",contents:{text:"状態: 発見済み (サーバー全員に解放)\n所属ディメンション: Overworld\n初発見者: ",color:"white",extra:[{text:"",color:"aqua"},{text:"\n発見日: 0日目",color:"yellow"}]}}]
data modify storage world_atlas:ui render.body[1].contents.extra[0].text set from storage world_atlas:state biomes.ice_caves.discoverer
data modify storage world_atlas:tmp day set from storage world_atlas:state biomes.ice_caves.day
function world_atlas:ui/set_biome_detail_day with storage world_atlas:tmp
data modify storage world_atlas:ui render.columns set value 2
data modify storage world_atlas:ui render.actions set value [{label:{text:"Overworld 地下・海一覧へ",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 12"}},{label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}]
data modify storage world_atlas:ui render.exit_action set value {label:{text:"閉じる",color:"white"}}
