# ディメンション未発見判定マクロ
$execute unless data storage world_atlas:state dimensions."$(dim_id)" run function world_atlas:discover/record_dimension_new with storage world_atlas:tmp
