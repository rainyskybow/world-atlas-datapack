# トップ画面（Atlas Hub）構築（軽量版・未初期化ガード付き）
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data modify storage world_atlas:ui hub set from storage world_atlas:state counts
data modify storage world_atlas:ui hub.ice_status set value "未発見"
data modify storage world_atlas:ui hub.ice_color set value "gray"
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_status set value "発見済み"
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_color set value "aqua"
function world_atlas:ui/build_hub_shell_macro with storage world_atlas:ui hub
function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
