# バイオーム発見検知: minecraft:soul_sand_valley
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"soul_sand_valley",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:soul_sand",badge:"",is_featured_264:0b,back_trigger:20}
execute unless data storage world_atlas:state biomes.soul_sand_valley{discovered:1b} run function world_atlas:discover/record_biome
