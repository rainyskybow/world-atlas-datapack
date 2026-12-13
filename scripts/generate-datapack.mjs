/**
 * World Atlas Datapack (Minecraft Java Edition 26.4) 自動生成スクリプト。
 * scripts/biomes.mjs のマスタ定義をもとに data/ 配下の全ファイルを生成します。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BIOMES, DIMENSIONS } from './biomes.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');

/**
 * ファイルを LF 改行で書き出します。親ディレクトリが存在しない場合は自動作成します。
 */
function writeText(relPath, content) {
  const fullPath = path.join(ROOT_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const normalized = content.replace(/\r\n/g, '\n');
  fs.writeFileSync(fullPath, normalized.endsWith('\n') ? normalized : `${normalized}\n`, 'utf8');
}

/**
 * JSON ファイルを整形して書き出します。
 */
function writeJson(relPath, obj) {
  writeText(relPath, `${JSON.stringify(obj, null, 2)}\n`);
}

/**
 * バイオーム一覧ボタン（show_dialog インライン詳細埋め込み + ツールチップ）を動的生成する mcfunction 行を組み立てます。
 */
function buildBiomeListButtons(biomeList, btnWidth) {
  const lines = [];
  for (const b of biomeList) {
    const featuredFlag = b.isFeatured264 ? '1b' : '0b';
    lines.push(
      `data modify storage world_atlas:tmp req set value {id:"${b.id}",dim_key:"${b.dimKey}",dim_label:"${b.dimLabel}",icon:"${b.icon}",badge:"${b.badge}",is_featured_264:${featuredFlag},back_trigger:${b.backTrigger},btn_width:${btnWidth}}`,
      'function world_atlas:ui/append_biome_button',
    );
  }
  return lines;
}

/**
 * Overworld のページ番号に対応する Lキー進捗図鑑の親ノード ID を返します。
 */
function getAtlasParentId(biome) {
  if (biome.dimKey === 'overworld') {
    return `world_atlas:atlas/ow_group_${biome.page}`;
  }
  return `world_atlas:atlas/dim_${biome.dimKey}`;
}

/**
 * 既存の data/ を再生成します。
 */
export function generateDatapack() {
  fs.rmSync(DATA_DIR, { recursive: true, force: true });

  // 1. Minecraft タグ定義
  writeJson('data/minecraft/tags/function/load.json', {
    values: ['world_atlas:load'],
  });
  writeJson('data/minecraft/tags/function/tick.json', {
    values: ['world_atlas:tick'],
  });
  writeJson('data/minecraft/tags/dialog/pause_screen_additions.json', {
    values: ['world_atlas:launcher'],
  });
  writeJson('data/minecraft/tags/dialog/quick_actions.json', {
    values: ['world_atlas:launcher'],
  });

  // 2. ランチャーダイアログ（ポーズ画面・クイックアクション導線）
  writeJson('data/world_atlas/dialog/launcher.json', {
    type: 'minecraft:multi_action',
    title: { text: 'World Atlas - 探索図鑑', color: 'gold', bold: true },
    external_title: { text: 'World Atlas 図鑑', color: 'gold' },
    body: [
      {
        type: 'minecraft:plain_message',
        width: 280,
        contents: {
          text: 'サーバー全員で発見状況を共有するディメンション・バイオーム図鑑です。',
          color: 'white',
        },
      },
      {
        type: 'minecraft:plain_message',
        width: 280,
        contents: {
          text: 'チャットから /trigger world_atlas set 1 や Lキーの進捗タブでも閲覧できます。',
          color: 'gray',
        },
      },
    ],
    pause: false,
    after_action: 'close',
    columns: 1,
    actions: [
      {
        label: { text: '探索図鑑トップを開く', color: 'green', bold: true },
        tooltip: { text: '全体進捗・各ディメンション一覧へ移動します', color: 'gray' },
        width: 240,
        action: { type: 'run_command', command: 'trigger world_atlas set 1' },
      },
      {
        label: { text: '[26.4 特集] Deep Freeze 枠を開く', color: 'aqua', bold: true },
        tooltip: { text: '26.4 新領域「氷の洞窟」の発見状況を直接確認します', color: 'aqua' },
        width: 240,
        action: { type: 'run_command', command: 'trigger world_atlas set 2' },
      },
      {
        label: { text: '発見済みディメンション一覧を開く', color: 'yellow' },
        tooltip: { text: 'バニラ・将来の新ディメンション・カスタムディメンションを確認します', color: 'yellow' },
        width: 240,
        action: { type: 'run_command', command: 'trigger world_atlas set 3' },
      },
    ],
    exit_action: {
      label: { text: '閉じる', color: 'white' },
      width: 160,
    },
  });

  // 3. プレイヤー名取得用ルートテーブル
  writeJson('data/world_atlas/loot_table/player_head.json', {
    type: 'minecraft:generic',
    pools: [
      {
        rolls: 1,
        entries: [
          {
            type: 'minecraft:item',
            name: 'minecraft:player_head',
            functions: [
              {
                function: 'minecraft:fill_player_head',
                entity: 'this',
              },
            ],
          },
        ],
      },
    ],
  });

  // 4. Lキー用 進捗図鑑タブ（26.4 Deep Freeze 専用タブ + 全バイオーム図鑑タブ）
  writeJson('data/world_atlas/advancement/atlas_264/root.json', {
    display: {
      icon: { id: 'minecraft:icicle' },
      title: { text: 'World Atlas: 26.4 Deep Freeze', color: 'aqua', bold: true },
      description: { text: '最新バージョン 26.4 の新領域図鑑（サーバー全員共有）' },
      background: 'minecraft:block/packed_ice',
      frame: 'task',
      show_toast: false,
      announce_to_chat: false,
      hidden: false,
    },
    criteria: {
      always: {
        trigger: 'minecraft:tick',
      },
    },
  });

  writeJson('data/world_atlas/advancement/atlas_264/ice_caves.json', {
    parent: 'world_atlas:atlas_264/root',
    display: {
      icon: { id: 'minecraft:ice_crystal' },
      title: { translate: 'biome.minecraft.ice_caves' },
      description: { text: '26.4 Deep Freeze で追加された氷の洞窟（誰か1人の発見で全員解放）' },
      frame: 'challenge',
      show_toast: false,
      announce_to_chat: false,
      hidden: true,
    },
    criteria: {
      discovered: {
        trigger: 'minecraft:impossible',
      },
    },
  });

  writeJson('data/world_atlas/advancement/atlas/root.json', {
    display: {
      icon: { id: 'minecraft:compass' },
      title: { text: 'World Atlas: バイオーム図鑑', color: 'gold', bold: true },
      description: { text: 'サーバー全員で共有する全67バイオーム図鑑（Lキー閲覧用）' },
      background: 'minecraft:block/stone_bricks',
      frame: 'task',
      show_toast: false,
      announce_to_chat: false,
      hidden: false,
    },
    criteria: {
      always: {
        trigger: 'minecraft:tick',
      },
    },
  });

  for (const dim of DIMENSIONS) {
    const dimCount = BIOMES.filter((b) => b.dimKey === dim.key).length;
    writeJson(`data/world_atlas/advancement/atlas/dim_${dim.key}.json`, {
      parent: 'world_atlas:atlas/root',
      display: {
        icon: { id: dim.icon },
        title: { text: `${dim.label} (${dimCount}種)` },
        description: { text: `${dim.label} に属するバイオーム一覧` },
        frame: 'task',
        show_toast: false,
        announce_to_chat: false,
        hidden: false,
      },
      criteria: {
        always: {
          trigger: 'minecraft:tick',
        },
      },
    });
  }

  const owGroups = [
    {
      page: 1,
      icon: 'minecraft:oak_sapling',
      title: '平原・森林・サバンナ系 (20種)',
      desc: 'Overworld 地上バイオーム 前半',
    },
    {
      page: 2,
      icon: 'minecraft:cherry_sapling',
      title: '山岳・ジャングル・荒野系 (20種)',
      desc: 'Overworld 地上・山岳バイオーム 後半',
    },
    {
      page: 3,
      icon: 'minecraft:icicle',
      title: '海洋・洞窟系 [26.2/26.4含む] (17種)',
      desc: 'Overworld 海洋および地下洞窟バイオーム',
    },
  ];
  for (const grp of owGroups) {
    writeJson(`data/world_atlas/advancement/atlas/ow_group_${grp.page}.json`, {
      parent: 'world_atlas:atlas/dim_overworld',
      display: {
        icon: { id: grp.icon },
        title: { text: grp.title },
        description: { text: grp.desc },
        frame: 'task',
        show_toast: false,
        announce_to_chat: false,
        hidden: false,
      },
      criteria: {
        always: {
          trigger: 'minecraft:tick',
        },
      },
    });
  }

  // 5. ディメンション変更検知進捗（隠し進捗）
  writeJson('data/world_atlas/advancement/discover/dimension_changed.json', {
    criteria: {
      changed: {
        trigger: 'minecraft:changed_dimension',
        conditions: {},
      },
    },
    rewards: {
      function: 'world_atlas:discover/on_dimension_change',
    },
  });

  // 6. 全67バイオーム検知進捗・Lキー進捗・報酬関数・UI遷移関数
  for (const b of BIOMES) {
    writeJson(`data/world_atlas/advancement/discover/biome/${b.id}.json`, {
      criteria: {
        visited: {
          trigger: 'minecraft:location',
          conditions: {
            player: {
              type: 'minecraft:location_check',
              predicate: {
                biomes: `minecraft:${b.id}`,
              },
            },
          },
        },
      },
      rewards: {
        function: `world_atlas:discover/biome/${b.id}`,
      },
    });

    const frame = b.isFeatured264 ? 'challenge' : b.badge ? 'goal' : 'task';
    writeJson(`data/world_atlas/advancement/atlas/biome/${b.id}.json`, {
      parent: getAtlasParentId(b),
      display: {
        icon: { id: b.icon },
        title: { translate: `biome.minecraft.${b.id}` },
        description: { text: `${b.dimLabel}${b.badge}（サーバー全員共有・発見済み）` },
        frame,
        show_toast: false,
        announce_to_chat: false,
        hidden: true,
      },
      criteria: {
        discovered: {
          trigger: 'minecraft:impossible',
        },
      },
    });

    const featuredFlag = b.isFeatured264 ? '1b' : '0b';
    writeText(
      `data/world_atlas/function/discover/biome/${b.id}.mcfunction`,
      `# バイオーム発見検知: minecraft:${b.id}
function world_atlas:discover/check_current_dimension
data modify storage world_atlas:tmp req set value {id:"${b.id}",dim_key:"${b.dimKey}",dim_label:"${b.dimLabel}",icon:"${b.icon}",badge:"${b.badge}",is_featured_264:${featuredFlag},back_trigger:${b.backTrigger}}
execute unless data storage world_atlas:state biomes.${b.id}{discovered:1b} run function world_atlas:discover/record_biome
`,
    );

    writeText(
      `data/world_atlas/function/ui/biome/${b.id}.mcfunction`,
      `# バイオーム詳細画面表示リクエスト: minecraft:${b.id}
data modify storage world_atlas:tmp req set value {id:"${b.id}",dim_key:"${b.dimKey}",dim_label:"${b.dimLabel}",icon:"${b.icon}",badge:"${b.badge}",is_featured_264:${featuredFlag},back_trigger:${b.backTrigger},btn_width:200}
function world_atlas:ui/open_biome_detail
`,
    );
  }

  // 7. コア関数群（load / init_storage / tick / sync）
  writeText(
    'data/world_atlas/function/load.mcfunction',
    `# World Atlas 初期化処理（リロード安全）
scoreboard objectives add world_atlas trigger
scoreboard objectives add world_atlas.tmp dummy
scoreboard objectives add world_atlas.ver dummy
function world_atlas:init_storage
scoreboard players enable @a world_atlas
execute as @a run function world_atlas:discover/check_current_dimension
`,
  );

  const initLines = [
    '# 永続ストレージ初期化（既存の発見記録は破壊しない）',
    'execute unless data storage world_atlas:state initialized run data merge storage world_atlas:state {initialized:1b,sync_version:1,counts:{total:0,overworld:0,the_nether:0,the_end:0,dimensions:0},biomes:{},dimensions:{},dimension_list:[]}',
    'execute unless data storage world_atlas:state sync_version run data modify storage world_atlas:state sync_version set value 1',
    'execute store result score #server_ver world_atlas.tmp run data get storage world_atlas:state sync_version',
    'execute unless data storage world_atlas:state counts run data modify storage world_atlas:state counts set value {total:0,overworld:0,the_nether:0,the_end:0,dimensions:0}',
    'execute unless data storage world_atlas:state counts.total run data modify storage world_atlas:state counts.total set value 0',
    'execute unless data storage world_atlas:state counts.overworld run data modify storage world_atlas:state counts.overworld set value 0',
    'execute unless data storage world_atlas:state counts.the_nether run data modify storage world_atlas:state counts.the_nether set value 0',
    'execute unless data storage world_atlas:state counts.the_end run data modify storage world_atlas:state counts.the_end set value 0',
    'execute unless data storage world_atlas:state counts.dimensions run data modify storage world_atlas:state counts.dimensions set value 0',
    'execute unless data storage world_atlas:state biomes run data modify storage world_atlas:state biomes set value {}',
    'execute unless data storage world_atlas:state dimensions run data modify storage world_atlas:state dimensions set value {}',
    'execute unless data storage world_atlas:state dimension_list run data modify storage world_atlas:state dimension_list set value []',
  ];
  for (const b of BIOMES) {
    initLines.push(
      `execute unless data storage world_atlas:state biomes.${b.id} run data modify storage world_atlas:state biomes.${b.id} set value {discovered:0b,discoverer:"",day:0}`,
    );
  }
  writeText('data/world_atlas/function/init_storage.mcfunction', initLines.join('\n'));

  writeText(
    'data/world_atlas/function/tick.mcfunction',
    `# 毎tick処理: トリガー維持、O(1)進捗図鑑同期チェック、UI操作プレイヤーのディスパッチ
scoreboard players enable @a world_atlas
execute as @a unless score @s world_atlas.ver = #server_ver world_atlas.tmp run function world_atlas:sync/player
execute as @a[scores={world_atlas=1..}] run function world_atlas:ui/dispatch
`,
  );

  writeText(
    'data/world_atlas/function/sync/bump_version.mcfunction',
    `# 進捗図鑑同期バージョンを更新して全プレイヤーへ再同期を促す
scoreboard players add #server_ver world_atlas.tmp 1
execute store result storage world_atlas:state sync_version int 1 run scoreboard players get #server_ver world_atlas.tmp
`,
  );

  const syncPlayerLines = [
    '# プレイヤー単位で Lキー進捗図鑑の解放状態をサーバー共有状態と同期する',
    'function world_atlas:discover/check_current_dimension',
    'execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run advancement grant @s only world_atlas:atlas_264/ice_caves',
    'execute unless data storage world_atlas:state biomes.ice_caves{discovered:1b} run advancement revoke @s only world_atlas:atlas_264/ice_caves',
  ];
  for (const b of BIOMES) {
    syncPlayerLines.push(
      `execute if data storage world_atlas:state biomes.${b.id}{discovered:1b} run advancement grant @s only world_atlas:atlas/biome/${b.id}`,
      `execute unless data storage world_atlas:state biomes.${b.id}{discovered:1b} run advancement revoke @s only world_atlas:atlas/biome/${b.id}`,
    );
  }
  syncPlayerLines.push('scoreboard players operation @s world_atlas.ver = #server_ver world_atlas.tmp');
  writeText('data/world_atlas/function/sync/player.mcfunction', syncPlayerLines.join('\n'));

  // 8. 発見処理・プレイヤー名抽出・通知関数群
  writeText(
    'data/world_atlas/function/discover/extract_player_name.mcfunction',
    `# プレイヤー名取得: item_display 経由で minecraft:fill_player_head のプロファイル名を取得
data modify storage world_atlas:tmp player_name set value "不明"
execute at @s run summon minecraft:item_display ~ ~ ~ {Tags:["world_atlas.name_probe"]}
execute at @s run loot replace entity @n[type=minecraft:item_display,tag=world_atlas.name_probe,distance=..1] container.0 loot world_atlas:player_head
execute at @s run data modify storage world_atlas:tmp player_name set from entity @n[type=minecraft:item_display,tag=world_atlas.name_probe,distance=..1] item.components."minecraft:profile".name
kill @e[type=minecraft:item_display,tag=world_atlas.name_probe]
`,
  );

  writeText(
    'data/world_atlas/function/discover/on_dimension_change.mcfunction',
    `# ディメンション変更イベントハンドラ（毎回進捗を取り消して再利用）
advancement revoke @s only world_atlas:discover/dimension_changed
function world_atlas:discover/check_current_dimension
`,
  );

  writeText(
    'data/world_atlas/function/discover/check_current_dimension.mcfunction',
    `# 現在ディメンションIDを取得して未登録なら記録する
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data modify storage world_atlas:tmp dim_id set from entity @s Dimension
function world_atlas:discover/register_dimension_macro with storage world_atlas:tmp
`,
  );

  writeText(
    'data/world_atlas/function/discover/register_dimension_macro.mcfunction',
    `# ディメンション未発見判定マクロ
$execute unless data storage world_atlas:state dimensions."$(dim_id)" run function world_atlas:discover/record_dimension_new
`,
  );

  writeText(
    'data/world_atlas/function/discover/record_dimension_new.mcfunction',
    `# 新規ディメンションの初発見記録
function world_atlas:discover/extract_player_name
execute store result storage world_atlas:tmp day int 1 run time query day
scoreboard players set #calc world_atlas.tmp 0
execute store result score #calc world_atlas.tmp run data get storage world_atlas:state counts.dimensions
execute store result storage world_atlas:tmp dim_index int 1 run scoreboard players get #calc world_atlas.tmp
scoreboard players add #calc world_atlas.tmp 201
execute store result storage world_atlas:tmp trigger_id int 1 run scoreboard players get #calc world_atlas.tmp
scoreboard players set #calc world_atlas.tmp 0
execute store result score #calc world_atlas.tmp run data get storage world_atlas:state counts.dimensions
scoreboard players add #calc world_atlas.tmp 1
execute store result storage world_atlas:state counts.dimensions int 1 run scoreboard players get #calc world_atlas.tmp
function world_atlas:discover/commit_dimension_macro with storage world_atlas:tmp
`,
  );

  writeText(
    'data/world_atlas/function/discover/commit_dimension_macro.mcfunction',
    `# ディメンション記録の書き込みと全体通知マクロ
$data modify storage world_atlas:state dimensions."$(dim_id)" set value {discovered:1b,discoverer:"",day:$(day),index:$(dim_index),trigger_id:$(trigger_id)}
$data modify storage world_atlas:state dimensions."$(dim_id)".discoverer set from storage world_atlas:tmp player_name
$data modify storage world_atlas:tmp new_dim_entry set value {id:"$(dim_id)",discoverer:"",day:$(day),index:$(dim_index),trigger_id:$(trigger_id)}
data modify storage world_atlas:tmp new_dim_entry.discoverer set from storage world_atlas:tmp player_name
data modify storage world_atlas:state dimension_list append from storage world_atlas:tmp new_dim_entry
$tellraw @a ["",{"text":"[World Atlas] ","color":"light_purple","bold":true},{"nbt":"player_name","storage":"world_atlas:tmp","color":"yellow"},{"text":" が新たなディメンション「$(dim_id)」を初発見しました！","color":"white"}]
execute as @a at @s run playsound minecraft:entity.experience_orb.pickup master @s ~ ~ ~ 0.8 1.0
`,
  );

  writeText(
    'data/world_atlas/function/discover/record_biome.mcfunction',
    `# バイオーム初発見の記録処理
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
function world_atlas:discover/extract_player_name
execute store result storage world_atlas:tmp day int 1 run time query day
scoreboard players set #calc world_atlas.tmp 0
execute store result score #calc world_atlas.tmp run data get storage world_atlas:state counts.total
scoreboard players add #calc world_atlas.tmp 1
execute store result storage world_atlas:state counts.total int 1 run scoreboard players get #calc world_atlas.tmp
data modify storage world_atlas:tmp req.day set from storage world_atlas:tmp day
function world_atlas:discover/record_biome_macro with storage world_atlas:tmp req
`,
  );

  writeText(
    'data/world_atlas/function/discover/record_biome_macro.mcfunction',
    `# バイオーム初発見の書き込みとサーバー全体通知・進捗同期マクロ
scoreboard players set #calc world_atlas.tmp 0
$execute store result score #calc world_atlas.tmp run data get storage world_atlas:state counts.$(dim_key)
scoreboard players add #calc world_atlas.tmp 1
$execute store result storage world_atlas:state counts.$(dim_key) int 1 run scoreboard players get #calc world_atlas.tmp
$data modify storage world_atlas:state biomes.$(id) set value {discovered:1b,discoverer:"",day:$(day)}
$data modify storage world_atlas:state biomes.$(id).discoverer set from storage world_atlas:tmp player_name
$execute if data storage world_atlas:tmp req{is_featured_264:1b} run tellraw @a ["",{"text":"[World Atlas | 26.4 Deep Freeze] ","color":"aqua","bold":true},{"nbt":"player_name","storage":"world_atlas:tmp","color":"yellow"},{"text":" が最新バージョンの領域「","color":"white"},{"translate":"biome.minecraft.$(id)","color":"aqua","bold":true},{"text":"」を初発見しました！ (全体 ","color":"white"},{"nbt":"counts.total","storage":"world_atlas:state","color":"green"},{"text":"/67)","color":"white"}]
$execute unless data storage world_atlas:tmp req{is_featured_264:1b} run tellraw @a ["",{"text":"[World Atlas] ","color":"gold","bold":true},{"nbt":"player_name","storage":"world_atlas:tmp","color":"yellow"},{"text":" が「","color":"white"},{"translate":"biome.minecraft.$(id)","color":"green","bold":true},{"text":"$(badge)」($(dim_label)) を初発見しました！ (全体 ","color":"white"},{"nbt":"counts.total","storage":"world_atlas:state","color":"green"},{"text":"/67)","color":"white"}]
execute if data storage world_atlas:tmp req{is_featured_264:1b} as @a at @s run playsound minecraft:ui.toast.challenge_complete master @s ~ ~ ~ 0.8 1.0
execute unless data storage world_atlas:tmp req{is_featured_264:1b} as @a at @s run playsound minecraft:entity.player.levelup master @s ~ ~ ~ 0.7 1.2
function world_atlas:sync/bump_version
`,
  );

  // 9. UI ルーティング（dispatch / dispatch_biome_detail）
  writeText(
    'data/world_atlas/function/ui/dispatch.mcfunction',
    `# トリガー値に応じた画面ディスパッチ（未知の値は無視し、意図しない再表示を防止）
scoreboard players operation #action world_atlas.tmp = @s world_atlas
scoreboard players set @s world_atlas 0
execute if score #action world_atlas.tmp matches 1 run function world_atlas:ui/open_hub
execute if score #action world_atlas.tmp matches 2 run function world_atlas:ui/open_featured_264
execute if score #action world_atlas.tmp matches 3 run function world_atlas:ui/open_dimension_list
execute if score #action world_atlas.tmp matches 10 run function world_atlas:ui/open_overworld_p1
execute if score #action world_atlas.tmp matches 11 run function world_atlas:ui/open_overworld_p2
execute if score #action world_atlas.tmp matches 12 run function world_atlas:ui/open_overworld_p3
execute if score #action world_atlas.tmp matches 20 run function world_atlas:ui/open_nether
execute if score #action world_atlas.tmp matches 30 run function world_atlas:ui/open_end
execute if score #action world_atlas.tmp matches 99 run dialog clear @s
execute if score #action world_atlas.tmp matches 101..167 run function world_atlas:ui/dispatch_biome_detail
execute if score #action world_atlas.tmp matches 201..250 run function world_atlas:ui/open_dimension_detail
`,
  );

  const biomeDispatchLines = ['# 全67バイオーム詳細画面ルーティング'];
  for (const b of BIOMES) {
    biomeDispatchLines.push(
      `execute if score #action world_atlas.tmp matches ${b.triggerId} run function world_atlas:ui/biome/${b.id}`,
    );
  }
  writeText('data/world_atlas/function/ui/dispatch_biome_detail.mcfunction', biomeDispatchLines.join('\n'));

  // 10. 汎用ダイアログ表示マクロ（完全な Dialog Compound をそのまま出力）
  writeText(
    'data/world_atlas/function/ui/show_dialog_macro.mcfunction',
    `# 完全な Dialog Compound をそのまま表示する汎用マクロ
$dialog show @s $(render)
`,
  );

  // 11. バイオーム詳細ダイアログ構築＋一覧ボタン埋め込み共通処理
  writeText(
    'data/world_atlas/function/ui/append_biome_button.mcfunction',
    `# 一覧へ show_dialog 埋め込みボタンを追加するエントリーポイント
function world_atlas:ui/append_biome_button_macro with storage world_atlas:tmp req
`,
  );

  writeText(
    'data/world_atlas/function/ui/append_biome_button_macro.mcfunction',
    `# 発見状態に応じてインライン詳細ダイアログ付きボタンを構築するマクロ
$execute if data storage world_atlas:state biomes.$(id){discovered:1b} run function world_atlas:ui/append_biome_btn_discovered with storage world_atlas:tmp req
$execute unless data storage world_atlas:state biomes.$(id){discovered:1b} run function world_atlas:ui/append_biome_btn_undiscovered with storage world_atlas:tmp req
`,
  );

  writeText(
    'data/world_atlas/function/ui/append_biome_btn_discovered.mcfunction',
    `# 発見済みバイオームのインライン詳細ダイアログおよびホバーツールチップ付きボタン構築（マクロ改行なし）
$data modify storage world_atlas:ui tmp_detail set value {type:"minecraft:multi_action",title:{translate:"biome.minecraft.$(id)",color:"green",bold:true},body:[{type:"minecraft:item",item:{id:"$(icon)"},description:{contents:{translate:"biome.minecraft.$(id)",color:"green"}},show_decoration:false},{type:"minecraft:plain_message",width:260,contents:{text:"状態: 発見済み | 所属: $(dim_label)$(badge)",color:"white"}},{type:"minecraft:plain_message",width:260,contents:{text:"初発見者: ",color:"gray",extra:[{text:"",color:"aqua"}]}},{type:"minecraft:plain_message",width:260,contents:{text:"発見日: 0日目",color:"yellow"}}],pause:false,after_action:"none",columns:2,actions:[{label:{text:"一覧へ戻る",color:"white"},width:130,tooltip:{text:"直前のバイオーム一覧へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set $(back_trigger)"}},{label:{text:"トップ画面へ戻る",color:"yellow"},width:130,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
$data modify storage world_atlas:ui tmp_detail.body[2].contents.extra[0].text set from storage world_atlas:state biomes.$(id).discoverer
data modify storage world_atlas:tmp day set value 0
$data modify storage world_atlas:tmp day set from storage world_atlas:state biomes.$(id).day
$data modify storage world_atlas:ui tmp_btn set value {label:{translate:"biome.minecraft.$(id)",color:"green",extra:[{text:"$(badge)",color:"aqua"}]},width:$(btn_width),tooltip:{translate:"biome.minecraft.$(id)",color:"green",bold:true,extra:[{text:"$(badge) | 所属: $(dim_label) | 初発見者: ",color:"white",bold:false},{text:"",color:"aqua",bold:false},{text:" | 発見日: 0日目",color:"yellow",bold:false}]},action:{type:"show_dialog",dialog:{}}}
$data modify storage world_atlas:ui tmp_btn.tooltip.extra[1].text set from storage world_atlas:state biomes.$(id).discoverer
function world_atlas:ui/set_tmp_detail_day with storage world_atlas:tmp
data modify storage world_atlas:ui tmp_btn.action.dialog set from storage world_atlas:ui tmp_detail
data modify storage world_atlas:ui render.actions append from storage world_atlas:ui tmp_btn
`,
  );

  writeText(
    'data/world_atlas/function/ui/append_biome_btn_undiscovered.mcfunction',
    `# 未発見バイオームのインライン詳細ダイアログおよびボタン構築（名称・アイコンは伏せる / マクロ改行なし）
$data modify storage world_atlas:ui tmp_detail set value {type:"minecraft:multi_action",title:{text:"??? (未発見)",color:"gray",bold:true},body:[{type:"minecraft:item",item:{id:"minecraft:spyglass"},description:{contents:{text:"未発見のバイオーム",color:"gray"}},show_decoration:false},{type:"minecraft:plain_message",width:260,contents:{text:"状態: ??? (未発見) | 所属: $(dim_label)",color:"gray"}},{type:"minecraft:plain_message",width:260,contents:{text:"このバイオームはまだサーバーの誰も発見していません。",color:"gray"}}],pause:false,after_action:"none",columns:2,actions:[{label:{text:"一覧へ戻る",color:"white"},width:130,tooltip:{text:"直前のバイオーム一覧へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set $(back_trigger)"}},{label:{text:"トップ画面へ戻る",color:"yellow"},width:130,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
$data modify storage world_atlas:ui tmp_btn set value {label:{text:"??? [未発見]",color:"gray"},width:$(btn_width),tooltip:{text:"未発見のバイオーム | 所属: $(dim_label) | まだ誰も発見していません",color:"gray"},action:{type:"show_dialog",dialog:{}}}
data modify storage world_atlas:ui tmp_btn.action.dialog set from storage world_atlas:ui tmp_detail
data modify storage world_atlas:ui render.actions append from storage world_atlas:ui tmp_btn
`,
  );

  writeText(
    'data/world_atlas/function/ui/set_tmp_detail_day.mcfunction',
    `# インライン詳細ダイアログとツールチップへ発見日数を設定するマクロ
$data modify storage world_atlas:ui tmp_detail.body[3].contents.text set value "発見日: $(day)日目"
$data modify storage world_atlas:ui tmp_btn.tooltip.extra[2].text set value " | 発見日: $(day)日目"
`,
  );

  // 直接 /trigger 101..167 で詳細画面を開く場合の後方互換ビルダー
  writeText(
    'data/world_atlas/function/ui/open_biome_detail.mcfunction',
    `# 直接トリガー呼び出しによるバイオーム詳細画面表示
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
data modify storage world_atlas:ui render set value {actions:[]}
function world_atlas:ui/append_biome_button
data modify storage world_atlas:ui render set from storage world_atlas:ui tmp_detail
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
`,
  );

  // 12. 26.4 Deep Freeze 専用枠（Ice Caves）ビルダー & オープナー
  writeText(
    'data/world_atlas/function/ui/build_featured_264.mcfunction',
    `# 26.4 Deep Freeze 特集枠 Compound の構築
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run function world_atlas:ui/build_featured_264_discovered
execute unless data storage world_atlas:state biomes.ice_caves{discovered:1b} run function world_atlas:ui/build_featured_264_undiscovered
`,
  );

  writeText(
    'data/world_atlas/function/ui/open_featured_264.mcfunction',
    `# 26.4 Deep Freeze 特集枠の表示
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
function world_atlas:ui/build_featured_264
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
`,
  );

  writeText(
    'data/world_atlas/function/ui/build_featured_264_discovered.mcfunction',
    `# 26.4 特集枠（発見済み表示 / マクロ改行なし）
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"[26.4 Deep Freeze 特集] 氷の洞窟",color:"aqua",bold:true},body:[{type:"minecraft:item",item:{id:"minecraft:icicle"},description:{contents:{translate:"biome.minecraft.ice_caves",color:"aqua"}},show_decoration:false},{type:"minecraft:plain_message",width:280,contents:{text:"状態: 発見済み (サーバー全員に解放) | 所属: Overworld",color:"white"}},{type:"minecraft:plain_message",width:280,contents:{text:"初発見者: ",color:"gray",extra:[{text:"",color:"aqua"}]}},{type:"minecraft:plain_message",width:280,contents:{text:"発見日: 0日目",color:"yellow"}}],pause:false,after_action:"none",columns:2,actions:[{label:{text:"Overworld 3/3 (海・洞窟)",color:"green"},width:150,tooltip:{text:"氷の洞窟を含む地下・海洋バイオーム一覧へ移動します",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 12"}},{label:{text:"トップ画面へ戻る",color:"yellow"},width:150,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
data modify storage world_atlas:ui render.body[2].contents.extra[0].text set from storage world_atlas:state biomes.ice_caves.discoverer
data modify storage world_atlas:tmp day set value 0
data modify storage world_atlas:tmp day set from storage world_atlas:state biomes.ice_caves.day
function world_atlas:ui/set_featured_day with storage world_atlas:tmp
`,
  );

  writeText(
    'data/world_atlas/function/ui/build_featured_264_undiscovered.mcfunction',
    `# 26.4 特集枠（未発見表示 / マクロ改行なし）
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"[26.4 Deep Freeze 特集] ???",color:"aqua",bold:true},body:[{type:"minecraft:item",item:{id:"minecraft:packed_ice_bricks"},description:{contents:{text:"26.4 Deep Freeze 新領域 (未発見)",color:"gray"}},show_decoration:false},{type:"minecraft:plain_message",width:280,contents:{text:"状態: ??? (未発見)",color:"gray"}},{type:"minecraft:plain_message",width:280,contents:{text:"寒冷バイオームの地下に広がる 26.4 の新バイオームを探検しよう。",color:"gray"}}],pause:false,after_action:"none",columns:2,actions:[{label:{text:"Overworld 3/3 (海・洞窟)",color:"green"},width:150,tooltip:{text:"氷の洞窟を含む地下・海洋バイオーム一覧へ移動します",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 12"}},{label:{text:"トップ画面へ戻る",color:"yellow"},width:150,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
`,
  );

  writeText(
    'data/world_atlas/function/ui/set_featured_day.mcfunction',
    `# 26.4 特集枠の発見日数設定マクロ
$data modify storage world_atlas:ui render.body[3].contents.text set value "発見日: $(day)日目"
`,
  );

  // 13. ディメンション別バイオーム一覧画面（build_* + open_*）
  const overworldP1 = BIOMES.filter((b) => b.dimKey === 'overworld' && b.page === 1);
  const overworldP2 = BIOMES.filter((b) => b.dimKey === 'overworld' && b.page === 2);
  const overworldP3 = BIOMES.filter((b) => b.dimKey === 'overworld' && b.page === 3);
  const netherBiomes = BIOMES.filter((b) => b.dimKey === 'the_nether');
  const endBiomes = BIOMES.filter((b) => b.dimKey === 'the_end');

  const makeOverworldTabs = (activePage) => [
    activePage === 1
      ? '{label:{text:"[ 1/3 平原・森 ]",color:"aqua",bold:true},width:105,tooltip:{text:"現在表示中のページです",color:"aqua"}}'
      : '{label:{text:"1/3 平原・森",color:"yellow"},width:105,tooltip:{text:"ページ 1/3 (平原・森林・サバンナ系) へ切替",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 10"}}',
    activePage === 2
      ? '{label:{text:"[ 2/3 山岳・荒野 ]",color:"aqua",bold:true},width:105,tooltip:{text:"現在表示中のページです",color:"aqua"}}'
      : '{label:{text:"2/3 山岳・荒野",color:"yellow"},width:105,tooltip:{text:"ページ 2/3 (山岳・ジャングル・荒野系) へ切替",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 11"}}',
    activePage === 3
      ? '{label:{text:"[ 3/3 海・洞窟 ]",color:"aqua",bold:true},width:105,tooltip:{text:"現在表示中のページです",color:"aqua"}}'
      : '{label:{text:"3/3 海・洞窟",color:"yellow"},width:105,tooltip:{text:"ページ 3/3 (海洋・洞窟系 / 26.2・26.4含む) へ切替",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 12"}}',
  ];

  const owNavButtons = [
    '{label:{text:"トップ画面へ戻る",color:"yellow"},width:105,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}',
  ];

  const listScreens = [
    {
      name: 'overworld_p1',
      title: '{text:"オーバーワールド図鑑 (1/3)",color:"green",bold:true}',
      bodyLines: [
        'オーバーワールド (1/3: 平原・森林・サバンナ系)',
        'カーソルで発見者/日数を確認、クリックでアイコン詳細を表示します。',
      ],
      bodyWidth: 320,
      columns: 3,
      btnWidth: 105,
      biomes: overworldP1,
      topTabs: makeOverworldTabs(1),
      navButtons: owNavButtons,
    },
    {
      name: 'overworld_p2',
      title: '{text:"オーバーワールド図鑑 (2/3)",color:"green",bold:true}',
      bodyLines: [
        'オーバーワールド (2/3: 山岳・ジャングル・荒野系)',
        'カーソルで発見者/日数を確認、クリックでアイコン詳細を表示します。',
      ],
      bodyWidth: 320,
      columns: 3,
      btnWidth: 105,
      biomes: overworldP2,
      topTabs: makeOverworldTabs(2),
      navButtons: owNavButtons,
    },
    {
      name: 'overworld_p3',
      title: '{text:"オーバーワールド図鑑 (3/3)",color:"green",bold:true}',
      bodyLines: [
        'オーバーワールド (3/3: 海洋・洞窟系 / 26.2・26.4含む)',
        'カーソルで発見者/日数を確認、クリックでアイコン詳細を表示します。',
      ],
      bodyWidth: 320,
      columns: 3,
      btnWidth: 105,
      biomes: overworldP3,
      topTabs: makeOverworldTabs(3),
      navButtons: owNavButtons,
    },
    {
      name: 'nether',
      title: '{text:"ネザー図鑑 (全5種)",color:"red",bold:true}',
      bodyLines: [
        'The Nether のバイオーム一覧です。',
        'カーソルで発見者/日数を確認、クリックでアイコン詳細を表示します。',
      ],
      bodyWidth: 280,
      columns: 1,
      btnWidth: 240,
      biomes: netherBiomes,
      topTabs: [],
      navButtons: [
        '{label:{text:"トップ画面へ戻る",color:"yellow"},width:240,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}',
      ],
    },
    {
      name: 'end',
      title: '{text:"ジ・エンド図鑑 (全5種)",color:"light_purple",bold:true}',
      bodyLines: [
        'The End のバイオーム一覧です。',
        'カーソルで発見者/日数を確認、クリックでアイコン詳細を表示します。',
      ],
      bodyWidth: 280,
      columns: 1,
      btnWidth: 240,
      biomes: endBiomes,
      topTabs: [],
      navButtons: [
        '{label:{text:"トップ画面へ戻る",color:"yellow"},width:240,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}',
      ],
    },
  ];

  for (const scr of listScreens) {
    const bodySnbt = scr.bodyLines
      .map(
        (line, i) =>
          `{type:"minecraft:plain_message",width:${scr.bodyWidth},contents:{text:"${line}",color:"${i === 0 ? 'white' : 'gray'}"}}`,
      )
      .join(',');
    const buildLines = [
      `# ${scr.name} 一覧画面 Compound 構築（マクロ改行なし）`,
      `data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:${scr.title},body:[${bodySnbt}],pause:false,after_action:"none",columns:${scr.columns},actions:[],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}`,
      ...scr.topTabs.map(
        (btn) => `data modify storage world_atlas:ui render.actions append value ${btn}`,
      ),
      ...buildBiomeListButtons(scr.biomes, scr.btnWidth),
      ...scr.navButtons.map(
        (btn) => `data modify storage world_atlas:ui render.actions append value ${btn}`,
      ),
    ];
    writeText(`data/world_atlas/function/ui/build_${scr.name}.mcfunction`, buildLines.join('\n'));
    writeText(
      `data/world_atlas/function/ui/open_${scr.name}.mcfunction`,
      `# ${scr.name} 一覧画面の表示
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
function world_atlas:ui/build_${scr.name}
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
`,
    );
  }

  // 14. 発見済みディメンション一覧・詳細（show_dialog 埋め込み + 将来・カスタム対応枠）
  writeText(
    'data/world_atlas/function/ui/build_dimension_list.mcfunction',
    `# 発見済みディメンション一覧 Compound 構築（マクロ改行なし）
data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"発見済みディメンション一覧",color:"yellow",bold:true},body:[{type:"minecraft:plain_message",width:280,contents:{text:"サーバーで発見されたディメンションの一覧です。",color:"white"}},{type:"minecraft:plain_message",width:280,contents:{text:"将来の新ディメンションやカスタムディメンションも進入時に自動登録されます。",color:"gray"}}],pause:false,after_action:"none",columns:1,actions:[],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
data remove storage world_atlas:ui tmp_dims
data modify storage world_atlas:ui tmp_dims set from storage world_atlas:state dimension_list
execute if data storage world_atlas:ui tmp_dims[0] run function world_atlas:ui/build_dim_buttons
execute unless data storage world_atlas:ui render.actions[0] run data modify storage world_atlas:ui render.actions append value {label:{text:"まだディメンション記録がありません (再読込)",color:"gray"},width:260,action:{type:"run_command",command:"trigger world_atlas set 3"}}
data modify storage world_atlas:ui render.actions append value {label:{text:"トップ画面へ戻る",color:"yellow"},width:260,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}
`,
  );

  writeText(
    'data/world_atlas/function/ui/open_dimension_list.mcfunction',
    `# 発見済みディメンション一覧の表示
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
function world_atlas:discover/check_current_dimension
data remove storage world_atlas:ui render
function world_atlas:ui/build_dimension_list
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
`,
  );

  writeText(
    'data/world_atlas/function/ui/build_dim_buttons.mcfunction',
    `# ディメンション一覧ボタン再帰生成
function world_atlas:ui/build_dim_button_macro with storage world_atlas:ui tmp_dims[0]
data remove storage world_atlas:ui tmp_dims[0]
execute if data storage world_atlas:ui tmp_dims[0] run function world_atlas:ui/build_dim_buttons
`,
  );

  const dimInlineIconRules = DIMENSIONS.map(
    (d) =>
      `execute if data storage world_atlas:ui tmp_dims[0]{id:"${d.id}"} run data modify storage world_atlas:ui tmp_dim_detail.body[0].item.id set value "${d.icon}"`,
  ).join('\n');

  const dimInlineJumpRules = DIMENSIONS.map(
    (d) =>
      `execute if data storage world_atlas:ui tmp_dims[0]{id:"${d.id}"} run data modify storage world_atlas:ui tmp_dim_detail.actions prepend value {label:{text:"${d.label} バイオーム一覧を見る",color:"green"},width:220,tooltip:{text:"${d.label} のバイオーム一覧へ移動します",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set ${d.listTriggerId}"}}`,
  ).join('\n');

  writeText(
    'data/world_atlas/function/ui/build_dim_button_macro.mcfunction',
    `# 個別ディメンションのインライン詳細ダイアログおよびツールチップ付きボタン追加マクロ（改行なし）
$data modify storage world_atlas:ui tmp_dim_detail set value {type:"minecraft:multi_action",title:{text:"ディメンション詳細: $(id)",color:"yellow",bold:true},body:[{type:"minecraft:item",item:{id:"minecraft:ender_eye"},description:{contents:{text:"ディメンション ID: $(id)",color:"yellow"}},show_decoration:false},{type:"minecraft:plain_message",width:260,contents:{text:"状態: 発見済み",color:"white"}},{type:"minecraft:plain_message",width:260,contents:{text:"初発見者: ",color:"gray",extra:[{text:"",color:"aqua"}]}},{type:"minecraft:plain_message",width:260,contents:{text:"発見日: $(day)日目 | 未知・カスタムも自動記録されます",color:"yellow"}}],pause:false,after_action:"none",columns:1,actions:[{label:{text:"ディメンション一覧へ戻る",color:"white"},width:220,tooltip:{text:"発見済みディメンション一覧へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 3"}},{label:{text:"トップ画面へ戻る",color:"yellow"},width:220,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
${dimInlineIconRules}
data modify storage world_atlas:ui tmp_dim_detail.body[2].contents.extra[0].text set from storage world_atlas:ui tmp_dims[0].discoverer
${dimInlineJumpRules}
$data modify storage world_atlas:ui tmp_btn set value {label:{text:"$(id) ($(day)日目)",color:"yellow"},width:260,tooltip:{text:"ID: $(id) | 初発見者: ",color:"yellow",extra:[{text:"",color:"aqua"},{text:" | 発見日: $(day)日目",color:"white"}]},action:{type:"show_dialog",dialog:{}}}
data modify storage world_atlas:ui tmp_btn.tooltip.extra[0].text set from storage world_atlas:ui tmp_dims[0].discoverer
data modify storage world_atlas:ui tmp_btn.action.dialog set from storage world_atlas:ui tmp_dim_detail
data modify storage world_atlas:ui render.actions append from storage world_atlas:ui tmp_btn
`,
  );

  // 直接 /trigger 201..250 用ディメンション詳細表示（後方互換）
  writeText(
    'data/world_atlas/function/ui/open_dimension_detail.mcfunction',
    `# ディメンション詳細画面のインデックス解決
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
scoreboard players operation #calc world_atlas.tmp = #action world_atlas.tmp
scoreboard players remove #calc world_atlas.tmp 201
execute store result storage world_atlas:tmp dim_idx int 1 run scoreboard players get #calc world_atlas.tmp
data remove storage world_atlas:ui cur_dim
function world_atlas:ui/load_dimension_detail_macro with storage world_atlas:tmp
execute unless data storage world_atlas:ui cur_dim run function world_atlas:ui/open_dimension_list
execute if data storage world_atlas:ui cur_dim run function world_atlas:ui/show_dimension_detail_macro with storage world_atlas:ui cur_dim
`,
  );

  writeText(
    'data/world_atlas/function/ui/load_dimension_detail_macro.mcfunction',
    `# dimension_list から対象ディメンション要素を読み込むマクロ
$data modify storage world_atlas:ui cur_dim set from storage world_atlas:state dimension_list[$(dim_idx)]
`,
  );

  const dimIconRules = DIMENSIONS.map(
    (d) =>
      `execute if data storage world_atlas:ui cur_dim{id:"${d.id}"} run data modify storage world_atlas:ui render.body[0].item.id set value "${d.icon}"`,
  ).join('\n');

  const dimJumpRules = DIMENSIONS.map(
    (d) =>
      `execute if data storage world_atlas:ui cur_dim{id:"${d.id}"} run data modify storage world_atlas:ui render.actions prepend value {label:{text:"${d.label} バイオーム一覧を見る",color:"green"},width:220,action:{type:"run_command",command:"trigger world_atlas set ${d.listTriggerId}"}}`,
  ).join('\n');

  writeText(
    'data/world_atlas/function/ui/show_dimension_detail_macro.mcfunction',
    `# 直接トリガー呼び出し用のディメンション詳細画面表示マクロ（改行なし）
$data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"ディメンション詳細: $(id)",color:"yellow",bold:true},body:[{type:"minecraft:item",item:{id:"minecraft:ender_eye"},description:{contents:{text:"ディメンション ID: $(id)",color:"yellow"}},show_decoration:false},{type:"minecraft:plain_message",width:260,contents:{text:"状態: 発見済み",color:"white"}},{type:"minecraft:plain_message",width:260,contents:{text:"初発見者: ",color:"gray",extra:[{text:"",color:"aqua"}]}},{type:"minecraft:plain_message",width:260,contents:{text:"発見日: $(day)日目 | 未知・カスタムも自動記録されます",color:"yellow"}}],pause:false,after_action:"none",columns:1,actions:[{label:{text:"ディメンション一覧へ戻る",color:"white"},width:220,tooltip:{text:"発見済みディメンション一覧へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 3"}},{label:{text:"トップ画面へ戻る",color:"yellow"},width:220,tooltip:{text:"図鑑のトップ画面へ戻ります",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
${dimIconRules}
data modify storage world_atlas:ui render.body[2].contents.extra[0].text set from storage world_atlas:ui cur_dim.discoverer
${dimJumpRules}
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
`,
  );

  // 15. Atlas Hub（軽量版・未初期化ガード付き・after_action none によるシームレス遷移）
  writeText(
    'data/world_atlas/function/ui/open_hub.mcfunction',
    `# トップ画面（Atlas Hub）構築（軽量版・未初期化ガードおよび既定値フォールバック付き）
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
data remove storage world_atlas:ui render
data modify storage world_atlas:ui hub set value {total:0,overworld:0,the_nether:0,the_end:0,dimensions:0,ice_status:"未発見",ice_color:"gray"}
execute if data storage world_atlas:state counts.total run data modify storage world_atlas:ui hub.total set from storage world_atlas:state counts.total
execute if data storage world_atlas:state counts.overworld run data modify storage world_atlas:ui hub.overworld set from storage world_atlas:state counts.overworld
execute if data storage world_atlas:state counts.the_nether run data modify storage world_atlas:ui hub.the_nether set from storage world_atlas:state counts.the_nether
execute if data storage world_atlas:state counts.the_end run data modify storage world_atlas:ui hub.the_end set from storage world_atlas:state counts.the_end
execute if data storage world_atlas:state counts.dimensions run data modify storage world_atlas:ui hub.dimensions set from storage world_atlas:state counts.dimensions
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_status set value "発見済み"
execute if data storage world_atlas:state biomes.ice_caves{discovered:1b} run data modify storage world_atlas:ui hub.ice_color set value "aqua"
function world_atlas:ui/build_hub_shell_macro with storage world_atlas:ui hub
execute if data storage world_atlas:ui render run function world_atlas:ui/show_dialog_macro with storage world_atlas:ui
`,
  );

  writeText(
    'data/world_atlas/function/ui/build_hub_shell_macro.mcfunction',
    `# Atlas Hub 構築マクロ（軽量 trigger 遷移 + after_action none / マクロ改行なし）
$data modify storage world_atlas:ui render set value {type:"minecraft:multi_action",title:{text:"World Atlas - サーバー共有探索図鑑",color:"gold",bold:true},body:[{type:"minecraft:plain_message",width:300,contents:{text:"全体進捗: $(total) / 67 バイオーム | 発見済みディメンション: $(dimensions) 種",color:"white"}},{type:"minecraft:plain_message",width:300,contents:{text:"Overworld: $(overworld)/57 | Nether: $(the_nether)/5 | End: $(the_end)/5",color:"gray"}},{type:"minecraft:plain_message",width:300,contents:{text:"ヒント: 一覧ではボタンにカーソルを合わせると発見者・日数を確認できます。",color:"gray"}}],pause:false,after_action:"none",columns:1,actions:[{label:{text:"[26.4 Deep Freeze 特集枠] Ice Caves ($(ice_status))",color:"$(ice_color)",bold:true},width:260,tooltip:{text:"26.4 新領域「氷の洞窟」の発見状況を確認します",color:"aqua"},action:{type:"run_command",command:"trigger world_atlas set 2"}},{label:{text:"オーバーワールド図鑑 ($(overworld) / 57)",color:"green"},width:260,tooltip:{text:"Overworld 全57バイオームの図鑑を開きます（3列タブ表示）",color:"green"},action:{type:"run_command",command:"trigger world_atlas set 10"}},{label:{text:"ネザー図鑑 ($(the_nether) / 5)",color:"red"},width:260,tooltip:{text:"The Nether 全5バイオームの図鑑を開きます",color:"red"},action:{type:"run_command",command:"trigger world_atlas set 20"}},{label:{text:"ジ・エンド図鑑 ($(the_end) / 5)",color:"light_purple"},width:260,tooltip:{text:"The End 全5バイオームの図鑑を開きます",color:"light_purple"},action:{type:"run_command",command:"trigger world_atlas set 30"}},{label:{text:"発見済みディメンション一覧 ($(dimensions) 種 / 将来対応)",color:"yellow"},width:260,tooltip:{text:"サーバーで発見されたディメンションの一覧を開きます",color:"yellow"},action:{type:"run_command",command:"trigger world_atlas set 3"}},{label:{text:"最新状態に更新",color:"gray"},width:260,tooltip:{text:"他のプレイヤーが新しく発見した内容を即時反映します",color:"gray"},action:{type:"run_command",command:"trigger world_atlas set 1"}}],exit_action:{label:{text:"閉じる",color:"white"},width:160,action:{type:"run_command",command:"trigger world_atlas set 99"}}}
`,
  );

  // 16. 管理者向け関数群（OP 権限レベル 2 以上）
  writeText(
    'data/world_atlas/function/admin/feedback_off.mcfunction',
    `# サーバー全体のコマンドフィードバックをオフにする管理者用関数（JE 26.4: send_command_feedback）
gamerule send_command_feedback false
tellraw @s {"text":"[World Atlas 管理] コマンドフィードバック (send_command_feedback) をオフにしました。他のコマンド実行ログも非表示になります。","color":"yellow"}
`,
  );

  writeText(
    'data/world_atlas/function/admin/feedback_on.mcfunction',
    `# サーバー全体のコマンドフィードバックをオンに戻す管理者用関数（JE 26.4: send_command_feedback）
gamerule send_command_feedback true
tellraw @s {"text":"[World Atlas 管理] コマンドフィードバック (send_command_feedback) をオンに戻しました。","color":"green"}
`,
  );

  writeText(
    'data/world_atlas/function/admin/status.mcfunction',
    `# 現在のサーバー探索状況を表示する管理者用関数
execute unless data storage world_atlas:state initialized run function world_atlas:init_storage
tellraw @s ["",{"text":"[World Atlas 管理] ","color":"gold","bold":true},{"text":"全体: ","color":"white"},{"nbt":"counts.total","storage":"world_atlas:state","color":"green"},{"text":"/67 | OW: ","color":"white"},{"nbt":"counts.overworld","storage":"world_atlas:state","color":"green"},{"text":"/57 | Nether: ","color":"white"},{"nbt":"counts.the_nether","storage":"world_atlas:state","color":"red"},{"text":"/5 | End: ","color":"white"},{"nbt":"counts.the_end","storage":"world_atlas:state","color":"light_purple"},{"text":"/5 | 発見済みディメンション: ","color":"white"},{"nbt":"counts.dimensions","storage":"world_atlas:state","color":"yellow"}]
`,
  );

  writeText(
    'data/world_atlas/function/admin/reset.mcfunction',
    `# 図鑑データと関連進捗をすべて初期化する管理者用関数
data remove storage world_atlas:state initialized
data remove storage world_atlas:state sync_version
data remove storage world_atlas:state counts
data remove storage world_atlas:state biomes
data remove storage world_atlas:state dimensions
data remove storage world_atlas:state dimension_list
advancement revoke @a only world_atlas:discover/dimension_changed
advancement revoke @a only world_atlas:atlas_264/ice_caves
${BIOMES.map((b) => `advancement revoke @a only world_atlas:discover/biome/${b.id}`).join('\n')}
${BIOMES.map((b) => `advancement revoke @a only world_atlas:atlas/biome/${b.id}`).join('\n')}
function world_atlas:init_storage
function world_atlas:sync/bump_version
tellraw @s {"text":"[World Atlas 管理] サーバーの図鑑データを初期化しました。","color":"yellow"}
`,
  );

  writeText(
    'data/world_atlas/function/admin/unlock_all_test.mcfunction',
    `# テスト用: 全67バイオームを一括解放状態にする管理者用関数
function world_atlas:init_storage
${BIOMES.map((b) => `data modify storage world_atlas:state biomes.${b.id} set value {discovered:1b,discoverer:"AdminTest",day:0}`).join('\n')}
data modify storage world_atlas:state counts.total set value 67
data modify storage world_atlas:state counts.overworld set value 57
data modify storage world_atlas:state counts.the_nether set value 5
data modify storage world_atlas:state counts.the_end set value 5
function world_atlas:sync/bump_version
tellraw @s {"text":"[World Atlas 管理] テスト用に全67バイオームを解放状態にしました。","color":"green"}
`,
  );
}

// 直接実行された場合のみ生成処理を実行
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  generateDatapack();
  console.log(`World Atlas datapack generated (${BIOMES.length} biomes, ${DIMENSIONS.length} base dimensions).`);
}
