# バイオーム発見検知: minecraft:cold_ocean
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"cold_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:cod",badge:"",is_featured_264:0b,back_trigger:12}
execute unless data storage world_atlas:state biomes.cold_ocean{discovered:1b} run function world_atlas:discover/record_biome
