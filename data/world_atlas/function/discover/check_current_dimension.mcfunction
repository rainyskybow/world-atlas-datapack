# 現在ディメンションIDを取得して未登録なら記録する
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data modify storage world_atlas:tmp dim_id set from entity @s Dimension
function world_atlas:discover/register_dimension_macro with storage world_atlas:tmp
