# 発見済みディメンション一覧 Compound 構築（マクロ改行なし）
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"発見済みディメンション一覧",color:"yellow",bold:true},body:[{type:"minecraft:plain_message",width:280,contents:{text:"サーバーで発見されたディメンションの一覧です。",color:"white"}},{type:"minecraft:plain_message",width:280,contents:{text:"将来の新ディメンションやカスタムディメンションも進入時に自動登録されます。",color:"gray"}}],pause:false,after_action:"none",columns:1,actions:[],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
data remove storage world_atlas:ui tmp_dims
data modify storage world_atlas:ui tmp_dims set from storage world_atlas:state dimension_list
execute if data storage world_atlas:ui tmp_dims[0] run function world_atlas:ui/build_dim_buttons
execute unless data storage world_atlas:ui render.actions[0] run data modify storage world_atlas:ui render.actions append value {label:{text:"まだディメンション記録がありません (再読込)",color:"gray"},width:260,action:{type:"run_command",command:"trigger world_atlas set 3"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"トップ画面へ戻る",color:"yellow"},width:260,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
