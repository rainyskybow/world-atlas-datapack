# 現在ディメンションIDを取得して未登録なら記録する
data modify storage world_atlas:tmp dim_id set from entity @s Dimension
function world_atlas:discover/register_dimension_macro with storage world_atlas:tmp
