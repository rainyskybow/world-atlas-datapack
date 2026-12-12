# バイオーム発見検知: minecraft:ice_caves
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"ice_caves",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:icicle",badge:" [26.4]",is_featured_264:1b,back_trigger:12}
execute unless data storage world_atlas:state biomes.ice_caves{discovered:1b} run function world_atlas:discover/record_biome
