# バイオーム発見検知: minecraft:dripstone_caves
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"dripstone_caves",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:pointed_dripstone",badge:"",is_featured_264:0b,back_trigger:12}
execute unless data storage world_atlas:state biomes.dripstone_caves{discovered:1b} run function world_atlas:discover/record_biome
