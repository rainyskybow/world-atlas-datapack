# バイオーム発見検知: minecraft:eroded_badlands
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"eroded_badlands",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:red_sand",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.eroded_badlands{discovered:1b} run function world_atlas:discover/record_biome
