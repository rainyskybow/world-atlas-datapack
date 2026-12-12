# 直接トリガー呼び出しによるバイオーム詳細画面表示
data modify storage world_atlas:ui render.actions set value []
function world_atlas:ui/append_biome_button
data modify storage world_atlas:ui render set from storage world_atlas:ui tmp_detail
function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
