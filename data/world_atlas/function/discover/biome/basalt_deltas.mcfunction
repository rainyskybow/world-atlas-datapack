# バイオーム発見検知: minecraft:basalt_deltas
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"basalt_deltas",dim_key:"the_nether",dim_label:"The Nether",icon:"minecraft:basalt",badge:"",is_featured_264:0b,back_trigger:20}
execute unless data storage world_atlas:state biomes.basalt_deltas{discovered:1b} run function world_atlas:discover/record_biome
