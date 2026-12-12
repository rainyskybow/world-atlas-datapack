# バイオーム発見検知: minecraft:sunflower_plains
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"sunflower_plains",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sunflower",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.sunflower_plains{discovered:1b} run function world_atlas:discover/record_biome
