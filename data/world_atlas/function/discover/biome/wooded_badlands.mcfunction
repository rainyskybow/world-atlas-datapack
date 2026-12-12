# バイオーム発見検知: minecraft:wooded_badlands
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"wooded_badlands",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:orange_terracotta",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.wooded_badlands{discovered:1b} run function world_atlas:discover/record_biome
