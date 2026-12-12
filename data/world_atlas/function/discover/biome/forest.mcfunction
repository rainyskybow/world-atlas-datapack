# バイオーム発見検知: minecraft:forest
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"forest",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:oak_sapling",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.forest{discovered:1b} run function world_atlas:discover/record_biome
