# サーバー全体のコマンドフィードバックをオフにする管理者用関数（JE 26.4: send_command_feedback）
gamerule send_command_feedback false
tellraw @s {"text":"[World Atlas 管理] コマンドフィードバック (send_command_feedback) をオフにしました。他のコマンド実行ログも非表示になります。","color":"yellow"}
