# バイオーム発見検知: minecraft:warm_ocean
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"warm_ocean",dim_key:"overworld",dim_label:"Overworld",icon:"minecraft:brain_coral",badge:"",is_featured_264:0b,back_trigger:12}
execute unless data storage world_atlas:state biomes.warm_ocean{discovered:1b} run function world_atlas:discover/record_biome
