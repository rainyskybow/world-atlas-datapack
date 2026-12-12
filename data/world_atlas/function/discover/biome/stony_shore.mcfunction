# バイオーム発見検知: minecraft:stony_shore
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"stony_shore",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:cobblestone",badge:"",is_featured_264:0b,back_trigger:12}
execute unless data storage world_atlas:state biomes.stony_shore{discovered:1b} run function world_atlas:discover/record_biome
