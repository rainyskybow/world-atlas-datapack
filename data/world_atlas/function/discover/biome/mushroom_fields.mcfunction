# バイオーム発見検知: minecraft:mushroom_fields
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"mushroom_fields",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:red_mushroom_block",badge:"",is_featured_264:0b,back_trigger:12}
execute unless data storage world_atlas:state biomes.mushroom_fields{discovered:1b} run function world_atlas:discover/record_biome
