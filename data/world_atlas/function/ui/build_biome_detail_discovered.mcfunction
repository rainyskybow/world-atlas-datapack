# バイオーム詳細（発見済み）
$data modify storage world_atlas:ui render.title set value {translate:"biome.minecraft.$(id)",color:"green",bold:true}
$data modify storage world_atlas:ui render.body set value [{type:"minecraft:item",item:{id:"$(icon)"},description:{contents:{translate:"biome.minecraft.$(id)",color:"green"}},show_decoration:false},{type:"minecraft:plain_message",contents:{text:"状態: 発見済み\n所属: $(dim_label)$(badge)\n初発見者: ",color:"white",extra:[{text:"",color:"aqua"},{text:"\n発見日: 0日目",color:"yellow"}]}}]
$data modify storage world_atlas:ui render.body[1].contents.extra[0].text set from storage world_atlas:state biomes.$(id).discoverer
$data modify storage world_atlas:tmp day set from storage world_atlas:state biomes.$(id).day
function world_atlas:ui/set_biome_detail_day with storage world_atlas:tmp
data modify storage world_atlas:ui render.columns set value 2
$data modify storage world_atlas:ui render.actions set value [{label:{text:"一覧へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set $(back_trigger)"}},{label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}]
data modify storage world_atlas:ui render.exit_action set value {label:{text:"閉じる",color:"white"}}
