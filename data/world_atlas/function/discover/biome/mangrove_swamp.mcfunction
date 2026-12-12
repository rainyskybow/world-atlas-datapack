# バイオーム発見検知: minecraft:mangrove_swamp
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"mangrove_swamp",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:mangrove_propagule",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.mangrove_swamp{discovered:1b} run function world_atlas:discover/record_biome
