# バイオーム発見検知: minecraft:sparse_jungle
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"sparse_jungle",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:melon",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.sparse_jungle{discovered:1b} run function world_atlas:discover/record_biome
