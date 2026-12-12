# バイオーム発見検知: minecraft:desert
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"desert",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sand",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.desert{discovered:1b} run function world_atlas:discover/record_biome
