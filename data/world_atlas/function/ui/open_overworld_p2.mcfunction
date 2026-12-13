# overworld_p2 一覧画面の表示
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
function world_atlas:ui/build_overworld_p2
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
