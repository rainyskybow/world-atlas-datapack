# バイオーム発見検知: minecraft:warped_forest
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"warped_forest",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:warped_nylium",badge:"",is_featured_264:0b,back_trigger:20}
execute unless data storage world_atlas:state biomes.warped_forest{discovered:1b} run function world_atlas:discover/record_biome
