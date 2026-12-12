# バイオーム発見検知: minecraft:crimson_forest
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"crimson_forest",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:crimson_nylium",badge:"",is_featured_264:0b,back_trigger:20}
execute unless data storage world_atlas:state biomes.crimson_forest{discovered:1b} run function world_atlas:discover/record_biome
