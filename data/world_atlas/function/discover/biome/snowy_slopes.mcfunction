# バイオーム発見検知: minecraft:snowy_slopes
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"snowy_slopes",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:goat_horn",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.snowy_slopes{discovered:1b} run function world_atlas:discover/record_biome
