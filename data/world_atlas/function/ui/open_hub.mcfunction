# トップ画面（Atlas Hub）構築（軽量版・未初期化ガードおよび既定値フォールバック付き）
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
data modify storage world_atlas:ui hub set value {total:0,overworld:0,the_nether:0,the_end:0,dimensions:0,ice_status:"未発見",ice_color:"gray"}
execute if data storage world_atlas:state counts.total run data modify storage world_atlas:ui hub.total set from storage world_atlas:state counts.total
execute if data storage world_atlas:state counts.overworld run data modify storage world_atlas:ui hub.overworld set from storage world_atlas:state counts.overworld
execute if data storage world_atlas:state counts.the_nether run data modify storage world_atlas:ui hub.the_nether set from storage world_atlas:state counts.the_nether
execute if data storage world_atlas:state counts.the_end run data modify storage world_atlas:ui hub.the_end set from storage world_atlas:state counts.the_end
execute if data storage world_atlas:state counts.dimensions run data modify storage world_atlas:ui hub.dimensions set from storage world_atlas:state counts.dimensions
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_status set value "発見済み"
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_color set value "aqua"
function world_atlas:ui/build_hub_shell_macro with storage world_atlas:ui hub
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
