# バイオーム発見検知: minecraft:nether_wastes
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"nether_wastes",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:netherrack",badge:"",is_featured_264:0b,back_trigger:20}
execute unless data storage world_atlas:state biomes.nether_wastes{discovered:1b} run function world_atlas:discover/record_biome
