# バイオーム発見検知: minecraft:dark_forest
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"dark_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:dark_oak_sapling",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.dark_forest{discovered:1b} run function world_atlas:discover/record_biome
