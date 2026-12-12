# バイオーム発見検知: minecraft:deep_dark
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"deep_dark",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sculk_catalyst",badge:"",is_featured_264:0b,back_trigger:12}
execute unless data storage world_atlas:state biomes.deep_dark{discovered:1b} run function world_atlas:discover/record_biome
