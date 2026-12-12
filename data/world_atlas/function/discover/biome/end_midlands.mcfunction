# バイオーム発見検知: minecraft:end_midlands
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"end_midlands",dim_key:"the_end",dim_label:"The End",icon:"minecraft:purpur_block",badge:"",is_featured_264:0b,back_trigger:30}
execute unless data storage world_atlas:state biomes.end_midlands{discovered:1b} run function world_atlas:discover/record_biome
