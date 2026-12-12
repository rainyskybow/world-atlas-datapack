# バイオーム発見検知: minecraft:small_end_islands
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"small_end_islands",dim_key:"the_end",dim_label:"The End",icon:"minecraft:end_stone_bricks",badge:"",is_featured_264:0b,back_trigger:30}
execute unless data storage world_atlas:state biomes.small_end_islands{discovered:1b} run function world_atlas:discover/record_biome
