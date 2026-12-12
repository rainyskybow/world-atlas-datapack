# 発見済みディメンション一覧構築
data modify storage world_atlas:ui render.title set value {text:"発見済みディメンション一覧",color:"yellow",bold:true}
data modify storage world_atlas:ui render.body set value [{type:"minecraft:plain_message",contents:{text:"サーバーで発見されたディメンションの一覧です。\n将来の新ディメンションやカスタムディメンションも進入時に自動登録されます。",color:"white"}}]
data modify storage world_atlas:ui render.columns set value 1
data modify storage world_atlas:ui render.actions set value []
data modify storage world_atlas:ui tmp_dims set from storage world_atlas:state dimension_list
execute if data storage world_atlas:ui tmp_dims[0] run function world_atlas:ui/build_dim_buttons
execute unless data storage world_atlas:ui render.actions[0] run data modify storage world_atlas:ui render.actions append value {label:{text:"まだディメンション記録がありません (再読込)",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 3"}}
data modify storage world_atlas:ui render.exit_action set value {label:{text:"トップ画面へ戻る",color:"white"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
function world_atlas:ui/show_multi_action_macro with storage world_atlas:ui render
