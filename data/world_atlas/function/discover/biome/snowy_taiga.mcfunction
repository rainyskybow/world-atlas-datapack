# バイオーム発見検知: minecraft:snowy_taiga
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"snowy_taiga",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:sweet_berries",badge:"",is_featured_264:0b,back_trigger:10}
execute unless data storage world_atlas:state biomes.snowy_taiga{discovered:1b} run function world_atlas:discover/record_biome
