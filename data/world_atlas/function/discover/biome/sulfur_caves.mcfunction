# バイオーム発見検知: minecraft:sulfur_caves
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"sulfur_caves",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sulfur",badge:" [26.2]",is_featured_264:0b,back_trigger:12}
execute unless data storage world_atlas:state biomes.sulfur_caves{discovered:1b} run function world_atlas:discover/record_biome
