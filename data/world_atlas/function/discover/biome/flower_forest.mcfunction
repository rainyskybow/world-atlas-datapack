# バイオーム発見検知: minecraft:flower_forest
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"flower_forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:allium",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.flower_forest{discovered:1b} run function world_atlas:discover/record_biome
