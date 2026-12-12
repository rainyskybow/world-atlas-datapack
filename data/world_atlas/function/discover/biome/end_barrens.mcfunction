# バイオーム発見検知: minecraft:end_barrens
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"end_barrens",dim_key:"the_end",dim_label:"The End",icon:"minecraft:obsidian",badge:"",is_featured_264:0b,back_trigger:30}
execute unless data storage world_atlas:state biomes.end_barrens{discovered:1b} run function world_atlas:discover/record_biome
