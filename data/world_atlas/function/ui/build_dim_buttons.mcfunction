# ディメンション一覧ボタン再帰生成
function world_atlas:ui/build_dim_button_macro with storage world_atlas:ui tmp_dims[0]
data remove storage world_atlas:ui tmp_dims[0]
execute if data storage world_atlas:ui tmp_dims[0] run function world_atlas:ui/build_dim_buttons
