# トップ画面（Atlas Hub）構築
data modify storage world_atlas:ui hub set from storage world_atlas:state counts
data modify storage world_atlas:ui hub.ice_status set value "未発見"
data modify storage world_atlas:ui hub.ice_color set value "gray"
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_status set value "発見済み"
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_color set value "aqua"
function world_atlas:ui/show_hub_macro with storage world_atlas:ui hub
