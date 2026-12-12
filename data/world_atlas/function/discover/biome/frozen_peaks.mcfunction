# バイオーム発見検知: minecraft:frozen_peaks
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"frozen_peaks",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:blue_ice",badge:"",is_featured_264:0b,back_trigger:11}
execute unless data storage world_atlas:state biomes.frozen_peaks{discovered:1b} run function world_atlas:discover/record_biome
