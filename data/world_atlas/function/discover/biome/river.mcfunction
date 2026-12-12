# バイオーム発見検知: minecraft:river
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"river",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:clay_ball",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.river{discovered:1b} run function world_atlas:discover/record_biome
