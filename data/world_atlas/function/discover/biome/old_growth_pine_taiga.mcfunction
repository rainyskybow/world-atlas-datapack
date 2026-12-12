# バイオーム発見検知: minecraft:old_growth_pine_taiga
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"old_growth_pine_taiga",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:podzol",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.old_growth_pine_taiga{discovered:1b} run function world_atlas:discover/record_biome
