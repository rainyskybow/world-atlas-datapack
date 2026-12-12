# バイオーム発見検知: minecraft:windswept_savanna
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"windswept_savanna",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:coarse_dirt",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.windswept_savanna{discovered:1b} run function world_atlas:discover/record_biome
