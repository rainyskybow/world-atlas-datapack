/**
 * World Atlas Datapack (Minecraft Java Edition 26.4) 自動検証テスト。
 * パックメタ情報、全JSON構文、26.4進捗/Predicate準拠、参照整合性、Dialog規約、
 * 絵文字禁止規約、およびジェネレータの冪等性を検証します。
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BIOMES, DIMENSIONS } from '../scripts/biomes.mjs';
import { generateDatapack } from '../scripts/generate-datapack.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');

/**
 * 指定ディレクトリ配下の全ファイルパスを再帰的に収集します。
 */
function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

/**
 * 文字列リテラル外における波括弧・角括弧の対応を検証します。
 */
function assertBalancedBrackets(line, context) {
  const stack = [];
  let inString = false;
  let escaped = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === '{' || ch === '[') {
      stack.push(ch);
    } else if (ch === '}' || ch === ']') {
      const expected = ch === '}' ? '{' : '[';
      const actual = stack.pop();
      assert.equal(actual, expected, `${context}: 括弧の対応が不正です (${ch})`);
    }
  }

  assert.equal(inString, false, `${context}: 閉じられていない文字列リテラルがあります`);
  assert.equal(stack.length, 0, `${context}: 閉じられていない括弧が残っています: ${stack.join('')}`);
}

test('1. pack.mcmeta が Minecraft 26.4 (129.0) 仕様に準拠していること', () => {
  const raw = fs.readFileSync(path.join(ROOT_DIR, 'pack.mcmeta'), 'utf8');
  const meta = JSON.parse(raw);

  assert.ok(meta.pack, 'pack オブジェクトが必要です');
  assert.deepEqual(meta.pack.min_format, [129, 0]);
  assert.deepEqual(meta.pack.max_format, [129, 0]);
  assert.equal('pack_format' in meta.pack, false, '非推奨の pack_format は使用しないでください');
});

test('2. data/ 配下のすべての JSON ファイルが正しくパースできること', () => {
  const jsonFiles = walkFiles(DATA_DIR).filter((f) => f.endsWith('.json'));
  assert.ok(jsonFiles.length > 0, 'JSON ファイルが存在する必要があります');

  for (const file of jsonFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.doesNotThrow(() => JSON.parse(content), `JSON パースエラー: ${file}`);
  }
});

test('3. バイオーム定義および進捗が自然生成67種と完全一致し、the_void を含まないこと', () => {
  assert.equal(DIMENSIONS.length, 3);
  assert.equal(BIOMES.length, 67);

  const owCount = BIOMES.filter((b) => b.dimKey === 'overworld').length;
  const netherCount = BIOMES.filter((b) => b.dimKey === 'the_nether').length;
  const endCount = BIOMES.filter((b) => b.dimKey === 'the_end').length;

  assert.equal(owCount, 57, 'Overworld は57種である必要があります');
  assert.equal(netherCount, 5, 'The Nether は5種である必要があります');
  assert.equal(endCount, 5, 'The End は5種である必要があります');

  const ids = new Set(BIOMES.map((b) => b.id));
  assert.equal(ids.size, 67, 'バイオーム ID に重複があってはいけません');
  assert.equal(ids.has('the_void'), false, 'minecraft:the_void は対象外です');
  assert.equal(ids.has('ice_caves'), true, '26.4 の ice_caves が含まれている必要があります');
  assert.equal(ids.has('dappled_forest'), true, '26.3 の dappled_forest が含まれている必要があります');
  assert.equal(ids.has('sulfur_caves'), true, '26.2 の sulfur_caves が含まれている必要があります');

  const advDir = path.join(DATA_DIR, 'world_atlas/advancement/discover/biome');
  const advFiles = fs.readdirSync(advDir).filter((f) => f.endsWith('.json'));
  assert.equal(advFiles.length, 67, 'バイオーム進捗ファイル数が67個と一致する必要があります');
});

test('4. 全バイオーム進捗が 26.4 location_check スキーマに準拠していること', () => {
  for (const b of BIOMES) {
    const advPath = path.join(DATA_DIR, `world_atlas/advancement/discover/biome/${b.id}.json`);
    const adv = JSON.parse(fs.readFileSync(advPath, 'utf8'));

    assert.equal('display' in adv, false, `${b.id}: 隠し進捗のため display は不要です`);
    assert.equal(adv.criteria?.visited?.trigger, 'minecraft:location');

    const playerCond = adv.criteria?.visited?.conditions?.player;
    assert.ok(playerCond && !Array.isArray(playerCond), `${b.id}: 26.3+ では配列略記は禁止です`);
    assert.equal(playerCond.type, 'minecraft:location_check');
    assert.equal('condition' in playerCond, false, `${b.id}: 旧キー condition は使用禁止です`);
    assert.equal(playerCond.predicate?.biomes, `minecraft:${b.id}`);

    const rewardFn = adv.rewards?.function;
    assert.equal(rewardFn, `world_atlas:discover/biome/${b.id}`);
    const fnPath = path.join(DATA_DIR, `world_atlas/function/discover/biome/${b.id}.mcfunction`);
    assert.equal(fs.existsSync(fnPath), true, `${b.id}: 報酬関数ファイルが存在する必要があります`);
  }
});

test('5. ディメンション変更進捗が正しく定義されていること', () => {
  const dimAdvPath = path.join(DATA_DIR, 'world_atlas/advancement/discover/dimension_changed.json');
  const adv = JSON.parse(fs.readFileSync(dimAdvPath, 'utf8'));

  assert.equal('display' in adv, false);
  assert.equal(adv.criteria?.changed?.trigger, 'minecraft:changed_dimension');
  assert.deepEqual(adv.criteria?.changed?.conditions, {});
  assert.equal(adv.rewards?.function, 'world_atlas:discover/on_dimension_change');

  const fnPath = path.join(DATA_DIR, 'world_atlas/function/discover/on_dimension_change.mcfunction');
  assert.equal(fs.existsSync(fnPath), true);
});

test('6. 全 mcfunction とタグの参照整合性および括弧バランスが正しいこと', () => {
  const fnFiles = walkFiles(DATA_DIR).filter((f) => f.endsWith('.mcfunction'));
  assert.ok(fnFiles.length > 0);

  const fnRefRe = /\bfunction\s+world_atlas:([a-z0-9_./]+)/g;
  const lootRefRe = /\bloot\s+world_atlas:([a-z0-9_./]+)/g;
  const advRefRe = /\badvancement\s+(?:grant|revoke)\s+@\S+\s+only\s+world_atlas:([a-z0-9_./]+)/g;

  for (const file of fnFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const lines = content.split('\n');

    lines.forEach((rawLine, idx) => {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) return;

      assertBalancedBrackets(line, `${path.relative(ROOT_DIR, file)}:${idx + 1}`);

      for (const m of line.matchAll(fnRefRe)) {
        const target = path.join(DATA_DIR, `world_atlas/function/${m[1]}.mcfunction`);
        assert.equal(fs.existsSync(target), true, `${file}:${idx + 1} 存在しない関数参照 world_atlas:${m[1]}`);
      }
      for (const m of line.matchAll(lootRefRe)) {
        const target = path.join(DATA_DIR, `world_atlas/loot_table/${m[1]}.json`);
        assert.equal(fs.existsSync(target), true, `${file}:${idx + 1} 存在しないルートテーブル参照 world_atlas:${m[1]}`);
      }
      for (const m of line.matchAll(advRefRe)) {
        const target = path.join(DATA_DIR, `world_atlas/advancement/${m[1]}.json`);
        assert.equal(fs.existsSync(target), true, `${file}:${idx + 1} 存在しない進捗参照 world_atlas:${m[1]}`);
      }
    });
  }

  // タグ参照確認
  for (const tagFile of [
    'data/minecraft/tags/function/load.json',
    'data/minecraft/tags/function/tick.json',
  ]) {
    const tag = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, tagFile), 'utf8'));
    for (const id of tag.values) {
      const [ns, rel] = id.split(':');
      assert.equal(fs.existsSync(path.join(DATA_DIR, `${ns}/function/${rel}.mcfunction`)), true, `タグ参照切れ: ${id}`);
    }
  }

  for (const tagFile of [
    'data/minecraft/tags/dialog/pause_screen_additions.json',
    'data/minecraft/tags/dialog/quick_actions.json',
  ]) {
    const tag = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, tagFile), 'utf8'));
    for (const id of tag.values) {
      const [ns, rel] = id.split(':');
      assert.equal(fs.existsSync(path.join(DATA_DIR, `${ns}/dialog/${rel}.json`)), true, `ダイアログタグ参照切れ: ${id}`);
    }
  }
});

test('7. Dialog スキーマ規約（show_decoration 単数形・動的解決禁止要素の排除）を守っていること', () => {
  const allTargets = [
    ...walkFiles(DATA_DIR),
    ...walkFiles(path.join(ROOT_DIR, 'scripts')),
  ];

  for (const file of allTargets) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(
      content.includes('show_decorations'),
      false,
      `${file}: 複数形 show_decorations は 26.4 スキーマ違反です（単数形 show_decoration を使用してください）`,
    );
  }

  const launcher = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, 'world_atlas/dialog/launcher.json'), 'utf8'),
  );
  const launcherStr = JSON.stringify(launcher);
  assert.equal(/"(nbt|score|selector)"\s*:/.test(launcherStr), false);
});

test('8. AGENTS.md 規約（絵文字禁止）および生成スクリプトの冪等性を満たしていること', () => {
  const emojiRe = /\p{Extended_Pictographic}/u;
  const checkFiles = [
    path.join(ROOT_DIR, 'AGENTS.md'),
    path.join(ROOT_DIR, 'README.md'),
    path.join(ROOT_DIR, 'pack.mcmeta'),
    ...walkFiles(path.join(ROOT_DIR, 'docs')),
    ...walkFiles(path.join(ROOT_DIR, 'scripts')),
    ...walkFiles(path.join(ROOT_DIR, 'tests')),
    ...walkFiles(DATA_DIR),
  ];

  for (const file of checkFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(emojiRe.test(content), false, `${path.relative(ROOT_DIR, file)}: 絵文字が含まれています`);
  }

  // 冪等性チェック: 再生成前後で全ファイル内容が完全一致すること
  const snapshotBefore = new Map(
    walkFiles(DATA_DIR).map((f) => [path.relative(DATA_DIR, f), fs.readFileSync(f, 'utf8')]),
  );

  generateDatapack();

  const snapshotAfter = new Map(
    walkFiles(DATA_DIR).map((f) => [path.relative(DATA_DIR, f), fs.readFileSync(f, 'utf8')]),
  );

  assert.equal(snapshotAfter.size, snapshotBefore.size, '再生成後のファイル数が変化しています');
  for (const [rel, content] of snapshotBefore) {
    assert.equal(snapshotAfter.get(rel), content, `再生成で差分が発生しました: ${rel}`);
  }
});

test('9. 管理者向けフィードバック切替関数（send_command_feedback）が実装されていること', () => {
  const offPath = path.join(DATA_DIR, 'world_atlas/function/admin/feedback_off.mcfunction');
  const onPath = path.join(DATA_DIR, 'world_atlas/function/admin/feedback_on.mcfunction');

  assert.equal(fs.existsSync(offPath), true);
  assert.equal(fs.existsSync(onPath), true);

  const offContent = fs.readFileSync(offPath, 'utf8');
  const onContent = fs.readFileSync(onPath, 'utf8');

  assert.match(offContent, /\bgamerule\s+send_command_feedback\s+false\b/);
  assert.match(onContent, /\bgamerule\s+send_command_feedback\s+true\b/);
});

test('10. 一覧から詳細画面への遷移に show_dialog インライン埋め込みが使われ、Hub が軽量化されていること', () => {
  const hubOpen = fs.readFileSync(path.join(DATA_DIR, 'world_atlas/function/ui/open_hub.mcfunction'), 'utf8');
  const hubShell = fs.readFileSync(path.join(DATA_DIR, 'world_atlas/function/ui/build_hub_shell_macro.mcfunction'), 'utf8');
  const btnDisc = fs.readFileSync(path.join(DATA_DIR, 'world_atlas/function/ui/append_biome_btn_discovered.mcfunction'), 'utf8');
  const btnUndisc = fs.readFileSync(path.join(DATA_DIR, 'world_atlas/function/ui/append_biome_btn_undiscovered.mcfunction'), 'utf8');
  const dimBtn = fs.readFileSync(path.join(DATA_DIR, 'world_atlas/function/ui/build_dim_button_macro.mcfunction'), 'utf8');

  assert.match(hubOpen, /world_atlas:init_storage/);
  assert.equal(/sub_ow_p1/.test(hubOpen), false, 'Hub に大規模サブダイアログを埋め込まないでください');
  assert.match(hubShell, /trigger world_atlas set 10/);

  assert.match(btnDisc, /type:"show_dialog"/);
  assert.match(btnUndisc, /type:"show_dialog"/);
  assert.match(dimBtn, /type:"show_dialog"/);
});

test('11. Lキー進捗図鑑タブ（atlas_264 / atlas）の構造・背景・ネタバレ防止・同期機構が正しいこと', () => {
  const advDir = path.join(DATA_DIR, 'world_atlas/advancement');
  const root264 = JSON.parse(fs.readFileSync(path.join(advDir, 'atlas_264/root.json'), 'utf8'));
  const rootAtlas = JSON.parse(fs.readFileSync(path.join(advDir, 'atlas/root.json'), 'utf8'));

  for (const root of [root264, rootAtlas]) {
    assert.ok(root.display, 'ルート進捗には display が必要です');
    assert.match(root.display.background, /^minecraft:block\/[a-z0-9_]+$/);
    assert.equal(root.display.show_toast, false);
    assert.equal(root.display.announce_to_chat, false);
  }

  const atlas264Ice = JSON.parse(fs.readFileSync(path.join(advDir, 'atlas_264/ice_caves.json'), 'utf8'));
  assert.equal(atlas264Ice.display.hidden, true);
  assert.equal(atlas264Ice.display.show_toast, false);
  assert.equal(atlas264Ice.display.announce_to_chat, false);
  assert.equal(atlas264Ice.criteria?.discovered?.trigger, 'minecraft:impossible');

  // atlas_264 および atlas 配下のすべての parent 参照を検証
  const atlasFiles = [
    ...walkFiles(path.join(advDir, 'atlas_264')),
    ...walkFiles(path.join(advDir, 'atlas')),
  ].filter((f) => f.endsWith('.json'));

  for (const file of atlasFiles) {
    const adv = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (adv.parent) {
      const [ns, rel] = adv.parent.split(':');
      assert.equal(
        fs.existsSync(path.join(DATA_DIR, `${ns}/advancement/${rel}.json`)),
        true,
        `${file}: parent 参照切れ (${adv.parent})`,
      );
    }
  }

  for (const b of BIOMES) {
    const node = JSON.parse(fs.readFileSync(path.join(advDir, `atlas/biome/${b.id}.json`), 'utf8'));
    assert.equal(node.display.hidden, true, `${b.id}: 未発見ネタバレ防止のため hidden: true が必須です`);
    assert.equal(node.display.show_toast, false);
    assert.equal(node.display.announce_to_chat, false);
    assert.equal(node.criteria?.discovered?.trigger, 'minecraft:impossible');
  }

  const syncPlayer = fs.readFileSync(path.join(DATA_DIR, 'world_atlas/function/sync/player.mcfunction'), 'utf8');
  assert.match(syncPlayer, /world_atlas:atlas_264\/ice_caves/);
  for (const b of BIOMES) {
    assert.equal(
      syncPlayer.includes(`world_atlas:atlas/biome/${b.id}`),
      true,
      `sync/player.mcfunction に ${b.id} の同期処理がありません`,
    );
  }
});

test('12. launcher はクライアント即時クローズ、動的Dialogは after_action none、dispatch は安全終了であること', () => {
  const launcher = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, 'world_atlas/dialog/launcher.json'), 'utf8'),
  );
  assert.equal(launcher.pause, false);
  assert.equal(launcher.after_action, 'close');
  assert.equal('action' in launcher.exit_action, false, 'launcher の exit_action に action を含めないでください');

  const uiDir = path.join(DATA_DIR, 'world_atlas/function/ui');
  const uiFiles = walkFiles(uiDir).filter((f) => f.endsWith('.mcfunction'));
  for (const file of uiFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(
      /after_action\s*:\s*"close"/.test(content),
      false,
      `${path.relative(ROOT_DIR, file)}: 動的Dialogに after_action:"close" が残っています`,
    );
    if (content.includes('type:"minecraft:multi_action"')) {
      assert.match(content, /pause:false/);
      assert.match(content, /after_action:"none"/);
    }
  }

  const dispatch = fs.readFileSync(path.join(uiDir, 'dispatch.mcfunction'), 'utf8');
  assert.match(dispatch, /matches 99 run dialog clear @s/);
  assert.equal(/#handled/.test(dispatch), false, '未定義値で open_hub を強制再表示しないでください');
});

test('13. ツールチップ・ボタン幅・Overworld 3列タブUIが正しく生成されていること', () => {
  const launcher = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, 'world_atlas/dialog/launcher.json'), 'utf8'),
  );
  for (const act of launcher.actions) {
    assert.ok(act.tooltip, 'launcher のボタンには tooltip が必要です');
    assert.ok(act.width >= 1 && act.width <= 1024, 'launcher のボタン width が不正です');
  }

  const uiDir = path.join(DATA_DIR, 'world_atlas/function/ui');
  for (const rel of [
    'build_hub_shell_macro.mcfunction',
    'append_biome_btn_discovered.mcfunction',
    'append_biome_btn_undiscovered.mcfunction',
    'build_dim_button_macro.mcfunction',
  ]) {
    const content = fs.readFileSync(path.join(uiDir, rel), 'utf8');
    assert.match(content, /tooltip:\{/, `${rel}: tooltip が設定されていません`);
    assert.match(content, /width:/, `${rel}: width が設定されていません`);
  }

  for (const page of [1, 2, 3]) {
    const content = fs.readFileSync(path.join(uiDir, `build_overworld_p${page}.mcfunction`), 'utf8');
    assert.match(content, /columns:3\b/, `overworld_p${page}: 3列レイアウトである必要があります`);
    assert.match(content, /1\/3 平原・森/, `overworld_p${page}: 1/3 タブがありません`);
    assert.match(content, /2\/3 山岳・荒野/, `overworld_p${page}: 2/3 タブがありません`);
    assert.match(content, /3\/3 海・洞窟/, `overworld_p${page}: 3/3 タブがありません`);
  }
});

test('14. UI 関数内のコマンド行にマクロ展開エラーを起こす \\n が一切含まれないこと', () => {
  const uiDir = path.join(DATA_DIR, 'world_atlas/function/ui');
  const uiFiles = walkFiles(uiDir).filter((f) => f.endsWith('.mcfunction'));

  for (const file of uiFiles) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    lines.forEach((rawLine, idx) => {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) return;
      assert.equal(
        line.includes('\\n'),
        false,
        `${path.relative(ROOT_DIR, file)}:${idx + 1}: マクロ展開破綻の原因となる \\n が含まれています`,
      );
    });
  }
});

test('15. 全 mcfunction の /data コマンド構文（パス引数必須）およびマクロ呼び出し整合性を満たしていること', () => {
  const fnFiles = walkFiles(DATA_DIR).filter((f) => f.endsWith('.mcfunction'));
  const dataModifyStorageRe = /\bdata\s+modify\s+storage\s+([a-z0-9_.-]+:[a-z0-9_./-]+)\s+(\S+)/g;
  const dataRemoveStorageRe = /\bdata\s+remove\s+storage\s+([a-z0-9_.-]+:[a-z0-9_./-]+)(?:\s+(\S+))?/g;
  const dataMergeStorageRe = /\bdata\s+merge\s+storage\s+([a-z0-9_.-]+:[a-z0-9_./-]+)\s+(\S+)/g;
  const macroCallRe = /\bfunction\s+world_atlas:([a-z0-9_./]+)\s+with\s+storage\b/g;
  const modifyVerbs = new Set(['set', 'append', 'prepend', 'insert', 'merge']);

  for (const file of fnFiles) {
    const rel = path.relative(ROOT_DIR, file);
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    lines.forEach((rawLine, idx) => {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) return;
      const cmd = line.startsWith('$') ? line.slice(1) : line;

      for (const m of cmd.matchAll(dataModifyStorageRe)) {
        const pathToken = m[2];
        assert.equal(
          modifyVerbs.has(pathToken),
          false,
          `${rel}:${idx + 1}: data modify storage にパス引数が欠落しています (${m[0]})`,
        );
      }

      for (const m of cmd.matchAll(dataRemoveStorageRe)) {
        assert.ok(
          m[2] && m[2].length > 0,
          `${rel}:${idx + 1}: data remove storage にパス引数が欠落しています (${m[0]})`,
        );
      }

      for (const m of cmd.matchAll(dataMergeStorageRe)) {
        assert.equal(
          m[2].startsWith('{'),
          true,
          `${rel}:${idx + 1}: data merge storage は NBT Compound ({...}) を直接指定する必要があります (${m[0]})`,
        );
      }

      for (const m of cmd.matchAll(macroCallRe)) {
        const targetFile = path.join(DATA_DIR, `world_atlas/function/${m[1]}.mcfunction`);
        const targetContent = fs.readFileSync(targetFile, 'utf8');
        const hasMacroLine = targetContent
          .split('\n')
          .some((tLine) => tLine.trim().startsWith('$'));
        assert.equal(
          hasMacroLine,
          true,
          `${rel}:${idx + 1}: 非マクロ関数 world_atlas:${m[1]} へ不要な with storage が渡されています`,
        );
      }
    });
  }

  const initStorage = fs.readFileSync(path.join(DATA_DIR, 'world_atlas/function/init_storage.mcfunction'), 'utf8');
  assert.match(initStorage, /run data merge storage world_atlas:state \{/);

  const resetFn = fs.readFileSync(path.join(DATA_DIR, 'world_atlas/function/admin/reset.mcfunction'), 'utf8');
  for (const key of ['initialized', 'sync_version', 'counts', 'biomes', 'dimensions', 'dimension_list']) {
    assert.match(resetFn, new RegExp(`^data remove storage world_atlas:state ${key}$`, 'm'));
  }
});

test('16. 全動的UIのクローズ統一・古いrender抑止・Hub既定値・初期ディメンション自動検知が実装されていること', () => {
  const uiDir = path.join(DATA_DIR, 'world_atlas/function/ui');
  const uiFiles = walkFiles(uiDir).filter((f) => f.endsWith('.mcfunction'));

  // 全 open_*.mcfunction の初期化ガード・古い render クリア・安全表示ガードを検証
  for (const file of uiFiles.filter((f) => path.basename(f).startsWith('open_'))) {
    const rel = path.relative(ROOT_DIR, file);
    const content = fs.readFileSync(file, 'utf8');
    assert.match(content, /world_atlas:init_storage/, `${rel}: init_storage ガードが必要です`);
    assert.match(content, /data remove storage world_atlas:ui render/, `${rel}: 古い render のクリアが必要です`);
    if (content.includes('show_dialog_macro')) {
      assert.match(
        content,
        /execute if data storage world_atlas:ui render run function world_atlas:ui\/show_dialog_macro/,
        `${rel}: render 存在確認付きで show_dialog_macro を呼ぶ必要があります`,
      );
    }
  }

  // Hub の既定値初期化と open_biome_detail の親オブジェクト生成を検証
  const openHub = fs.readFileSync(path.join(uiDir, 'open_hub.mcfunction'), 'utf8');
  assert.match(
    openHub,
    /data modify storage world_atlas:ui hub set value \{total:0,overworld:0,the_nether:0,the_end:0,dimensions:0,ice_status:"未発見",ice_color:"gray"\}/,
  );
  const openBiomeDetail = fs.readFileSync(path.join(uiDir, 'open_biome_detail.mcfunction'), 'utf8');
  assert.match(openBiomeDetail, /data modify storage world_atlas:ui render set value \{actions:\[\]\}/);

  // 全動的 Dialog 画面の exit_action（閉じる: trigger 99）とサブ画面の戻る導線（trigger 1）を検証
  for (const file of uiFiles) {
    const base = path.basename(file);
    const content = fs.readFileSync(file, 'utf8');
    if (!content.includes('type:"minecraft:multi_action"')) continue;

    assert.match(
      content,
      /exit_action:\{label:\{text:"閉じる",color:"white"\},width:160,action:\{type:"run_command",command:"trigger world_atlas set 99"\}\}/,
      `${base}: すべての動的Dialogの exit_action は trigger world_atlas set 99（閉じる）である必要があります`,
    );

    if (base !== 'build_hub_shell_macro.mcfunction') {
      assert.match(
        content,
        /command:"trigger world_atlas set 1"/,
        `${base}: サブ画面にはトップ画面へ戻るボタン（trigger world_atlas set 1）が必要です`,
      );
    }
  }

  // 初期スポーン・リロード・一覧表示時のディメンション自動登録チェックを検証
  for (const rel of [
    'world_atlas/function/load.mcfunction',
    'world_atlas/function/sync/player.mcfunction',
    'world_atlas/function/ui/open_dimension_list.mcfunction',
  ]) {
    const content = fs.readFileSync(path.join(DATA_DIR, rel), 'utf8');
    assert.match(content, /world_atlas:discover\/check_current_dimension/, `${rel}: 現在ディメンション検知が必要です`);
  }
});
