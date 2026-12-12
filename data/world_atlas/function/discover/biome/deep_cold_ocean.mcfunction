# バイオーム発見検知: minecraft:deep_cold_ocean
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"deep_cold_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:prismarine_crystals",badge:"",is_featured_264:0b,back_trigger:12}
execute unless data storage world_atlas:state biomes.deep_cold_ocean{discovered:1b} run function world_atlas:discover/record_biome
