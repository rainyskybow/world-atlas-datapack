# バイオーム発見検知: minecraft:meadow
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"meadow",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:cornflower",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.meadow{discovered:1b} run function world_atlas:discover/record_biome
