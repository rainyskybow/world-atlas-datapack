# 発見済みバイオームのインライン詳細ダイアログおよびボタン構築
$data modify storage world_atlas:ui tmp_detail set value {type:"minecraft:multi_action",title:{translate:"biome.minecraft.$(id)",color:"green",bold:true},body:[{type:"minecraft:item",item:{id:"$(icon)"},description:{contents:{translate:"biome.minecraft.$(id)",color:"green"}},show_decoration:false},{type:"minecraft:plain_message",contents:{text:"状態: 発見済み\n所属: $(dim_label)$(badge)\n初発見者: ",color:"white",extra:[{text:"",color:"aqua"},{text:"\n発見日: 0日目",color:"yellow"}]}}],pause:false,after_action:"close",columns:2,actions:[{label:{text:"一覧へ戻る (再読込)",color:"white"},action:{type:"run_command",command:"trigger world_atlas set $(back_trigger)"}},{label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}],exit_action:{label:{text:"閉じる",color:"white"}}}
$data modify storage world_atlas:ui tmp_detail.body[1].contents.extra[0].text set from storage world_atlas:state biomes.$(id).discoverer
$data modify storage world_atlas:tmp day set from storage world_atlas:state biomes.$(id).day
function world_atlas:ui/set_tmp_detail_day with storage world_atlas:tmp
$data modify storage world_atlas:ui tmp_btn set value {label:{translate:"biome.minecraft.$(id)",color:"green",extra:[{text:"$(badge)",color:"aqua"}]},action:{type:"show_dialog",dialog:{}}}
data modify storage world_atlas:ui tmp_btn.action.dialog set from storage world_atlas:ui tmp_detail
data modify storage world_atlas:ui render.actions append from storage world_atlas:ui tmp_btn
