# 直接トリガー呼び出しによるバイオーム詳細画面表示
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
data modify storage world_atlas:ui render set value {actions:[]}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:ui render set from storage world_atlas:ui tmp_detail
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
