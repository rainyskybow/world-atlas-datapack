# バイオーム発見検知: minecraft:ice_spikes
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"ice_spikes",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:packed_ice",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.ice_spikes{discovered:1b} run function world_atlas:discover/record_biome
