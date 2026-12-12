# バイオーム発見検知: minecraft:birch_forest
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"birch_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:birch_sapling",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.birch_forest{discovered:1b} run function world_atlas:discover/record_biome
