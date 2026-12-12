# dimension_list から対象ディメンション要素を読み込むマクロ
$data modify storage world_atlas:ui cur_dim set from storage world_atlas:state dimension_list[$(dim_idx)]
