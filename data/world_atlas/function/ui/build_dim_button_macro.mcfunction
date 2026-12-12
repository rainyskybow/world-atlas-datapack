# 個別ディメンションボタン追加マクロ
$data modify storage world_atlas:ui render.actions append value {label:{text:"$(id) ($(day)日目)",color:"yellow"},action:{type:"run_command",command:"trigger world_atlas set $(trigger_id)"}}
