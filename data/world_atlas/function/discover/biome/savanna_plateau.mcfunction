# バイオーム発見検知: minecraft:savanna_plateau
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"savanna_plateau",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:acacia_log",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.savanna_plateau{discovered:1b} run function world_atlas:discover/record_biome
