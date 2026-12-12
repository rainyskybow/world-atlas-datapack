# バイオーム発見検知: minecraft:beach
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"beach",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:turtle_egg",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.beach{discovered:1b} run function world_atlas:discover/record_biome
