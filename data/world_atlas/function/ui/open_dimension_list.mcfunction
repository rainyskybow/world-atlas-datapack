# 発見済みディメンション一覧の表示
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
function world_atlas:discover/check_current_dimension
data remove storage world_atlas:ui render
function world_atlas:ui/build_dimension_list
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
