# インライン詳細ダイアログとツールチップへ発見日数を設定するマクロ
$data modify storage world_atlas:ui tmp_detail.body[3].contents.text set value "発見日: $(day)日目"
$data modify storage world_atlas:ui tmp_btn.tooltip.extra[2].text set value " | 発見日: $(day)日目"
