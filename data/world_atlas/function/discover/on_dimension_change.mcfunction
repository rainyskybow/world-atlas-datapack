# ディメンション変更イベントハンドラ（毎回進捗を取り消して再利用）
advancement revoke @s only world_atlas:discover/dimension_changed
function world_atlas:discover/check_current_dimension
