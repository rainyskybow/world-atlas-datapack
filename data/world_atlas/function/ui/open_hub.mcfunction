# トップ画面（Atlas Hub）構築：5つのサブ画面をインライン埋め込みして表示
function world_atlas:ui/build_featured_264
data modify storage world_atlas:ui sub_featured_264 set from storage world_atlas:ui render
function world_atlas:ui/build_overworld_p1
data modify storage world_atlas:ui sub_ow_p1 set from storage world_atlas:ui render
function world_atlas:ui/build_nether
data modify storage world_atlas:ui sub_nether set from storage world_atlas:ui render
function world_atlas:ui/build_end
data modify storage world_atlas:ui sub_end set from storage world_atlas:ui render
function world_atlas:ui/build_dimension_list
data modify storage world_atlas:ui sub_dims set from storage world_atlas:ui render
data modify storage world_atlas:ui hub set from storage world_atlas:state counts
data modify storage world_atlas:ui hub.ice_status set value "未発見"
data modify storage world_atlas:ui hub.ice_color set value "gray"
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_status set value "発見済み"
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_color set value "aqua"
function world_atlas:ui/build_hub_shell_macro with storage world_atlas:ui hub
data modify storage world_atlas:ui render.actions[0].action.dialog set from storage world_atlas:ui sub_featured_264
data modify storage world_atlas:ui render.actions[1].action.dialog set from storage world_atlas:ui sub_ow_p1
data modify storage world_atlas:ui render.actions[2].action.dialog set from storage world_atlas:ui sub_nether
data modify storage world_atlas:ui render.actions[3].action.dialog set from storage world_atlas:ui sub_end
data modify storage world_atlas:ui render.actions[4].action.dialog set from storage world_atlas:ui sub_dims
function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
