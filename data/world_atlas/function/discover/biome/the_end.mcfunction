# バイオーム発見検知: minecraft:the_end
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"the_end",dim_key:"the_end",dim_label:"The End",icon:"minecraft:end_stone",badge:"",is_featured_264:0b,back_trigger:30}
execute unless data storage world_atlas:state biomes.the_end{discovered:1b} run function world_atlas:discover/record_biome
