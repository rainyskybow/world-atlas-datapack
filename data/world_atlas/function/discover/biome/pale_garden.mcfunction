# バイオーム発見検知: minecraft:pale_garden
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"pale_garden",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:pale_oak_sapling",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.pale_garden{discovered:1b} run function world_atlas:discover/record_biome
