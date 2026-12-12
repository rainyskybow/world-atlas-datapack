/**
 * Minecraft Java Edition 26.4 自然生成バイオーム（全67種）および基本ディメンションのマスタ定義。
 * 注意: 非自然生成の minecraft:the_void は要件定義に基づき除外しています。
 */

export const DIMENSIONS = [
  {
    id: 'minecraft:overworld',
    key: 'overworld',
    label: 'Overworld',
    icon: 'minecraft:grass_block',
    listTriggerId: 10,
  },
  {
    id: 'minecraft:the_nether',
    key: 'the_nether',
    label: 'The Nether',
    icon: 'minecraft:netherrack',
    listTriggerId: 20,
  },
  {
    id: 'minecraft:the_end',
    key: 'the_end',
    label: 'The End',
    icon: 'minecraft:end_stone',
    listTriggerId: 30,
  },
];

/**
 * 全67バイオーム定義リスト。
 * triggerId は 101〜167 を割り当てます。
 */
export const BIOMES = [
  // Overworld (ページ 1: #1〜20)
  { index: 1, id: 'plains', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 101, icon: 'minecraft:grass_block', badge: '', isFeatured264: false },
  { index: 2, id: 'sunflower_plains', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 102, icon: 'minecraft:sunflower', badge: '', isFeatured264: false },
  { index: 3, id: 'snowy_plains', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 103, icon: 'minecraft:snow_block', badge: '', isFeatured264: false },
  { index: 4, id: 'ice_spikes', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 104, icon: 'minecraft:packed_ice', badge: '', isFeatured264: false },
  { index: 5, id: 'desert', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 105, icon: 'minecraft:sand', badge: '', isFeatured264: false },
  { index: 6, id: 'swamp', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 106, icon: 'minecraft:lily_pad', badge: '', isFeatured264: false },
  { index: 7, id: 'mangrove_swamp', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 107, icon: 'minecraft:mangrove_propagule', badge: '', isFeatured264: false },
  { index: 8, id: 'forest', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 108, icon: 'minecraft:oak_sapling', badge: '', isFeatured264: false },
  { index: 9, id: 'flower_forest', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 109, icon: 'minecraft:allium', badge: '', isFeatured264: false },
  { index: 10, id: 'birch_forest', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 110, icon: 'minecraft:birch_sapling', badge: '', isFeatured264: false },
  { index: 11, id: 'dark_forest', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 111, icon: 'minecraft:dark_oak_sapling', badge: '', isFeatured264: false },
  { index: 12, id: 'pale_garden', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 112, icon: 'minecraft:pale_oak_sapling', badge: '', isFeatured264: false },
  { index: 13, id: 'dappled_forest', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 113, icon: 'minecraft:red_shrub', badge: ' [26.3]', isFeatured264: false },
  { index: 14, id: 'old_growth_birch_forest', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 114, icon: 'minecraft:birch_log', badge: '', isFeatured264: false },
  { index: 15, id: 'old_growth_pine_taiga', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 115, icon: 'minecraft:podzol', badge: '', isFeatured264: false },
  { index: 16, id: 'old_growth_spruce_taiga', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 116, icon: 'minecraft:mossy_cobblestone', badge: '', isFeatured264: false },
  { index: 17, id: 'taiga', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 117, icon: 'minecraft:spruce_sapling', badge: '', isFeatured264: false },
  { index: 18, id: 'snowy_taiga', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 118, icon: 'minecraft:sweet_berries', badge: '', isFeatured264: false },
  { index: 19, id: 'savanna', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 119, icon: 'minecraft:acacia_sapling', badge: '', isFeatured264: false },
  { index: 20, id: 'savanna_plateau', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 1, backTrigger: 10, triggerId: 120, icon: 'minecraft:acacia_log', badge: '', isFeatured264: false },

  // Overworld (ページ 2: #21〜40)
  { index: 21, id: 'windswept_hills', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 121, icon: 'minecraft:emerald_ore', badge: '', isFeatured264: false },
  { index: 22, id: 'windswept_gravelly_hills', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 122, icon: 'minecraft:gravel', badge: '', isFeatured264: false },
  { index: 23, id: 'windswept_forest', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 123, icon: 'minecraft:spruce_log', badge: '', isFeatured264: false },
  { index: 24, id: 'windswept_savanna', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 124, icon: 'minecraft:coarse_dirt', badge: '', isFeatured264: false },
  { index: 25, id: 'jungle', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 125, icon: 'minecraft:jungle_sapling', badge: '', isFeatured264: false },
  { index: 26, id: 'sparse_jungle', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 126, icon: 'minecraft:melon', badge: '', isFeatured264: false },
  { index: 27, id: 'bamboo_jungle', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 127, icon: 'minecraft:bamboo', badge: '', isFeatured264: false },
  { index: 28, id: 'badlands', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 128, icon: 'minecraft:terracotta', badge: '', isFeatured264: false },
  { index: 29, id: 'eroded_badlands', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 129, icon: 'minecraft:red_sand', badge: '', isFeatured264: false },
  { index: 30, id: 'wooded_badlands', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 130, icon: 'minecraft:orange_terracotta', badge: '', isFeatured264: false },
  { index: 31, id: 'meadow', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 131, icon: 'minecraft:cornflower', badge: '', isFeatured264: false },
  { index: 32, id: 'cherry_grove', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 132, icon: 'minecraft:cherry_sapling', badge: '', isFeatured264: false },
  { index: 33, id: 'grove', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 133, icon: 'minecraft:powder_snow_bucket', badge: '', isFeatured264: false },
  { index: 34, id: 'snowy_slopes', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 134, icon: 'minecraft:goat_horn', badge: '', isFeatured264: false },
  { index: 35, id: 'frozen_peaks', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 135, icon: 'minecraft:blue_ice', badge: '', isFeatured264: false },
  { index: 36, id: 'jagged_peaks', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 136, icon: 'minecraft:stone', badge: '', isFeatured264: false },
  { index: 37, id: 'stony_peaks', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 137, icon: 'minecraft:calcite', badge: '', isFeatured264: false },
  { index: 38, id: 'river', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 138, icon: 'minecraft:clay_ball', badge: '', isFeatured264: false },
  { index: 39, id: 'frozen_river', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 139, icon: 'minecraft:ice', badge: '', isFeatured264: false },
  { index: 40, id: 'beach', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 2, backTrigger: 11, triggerId: 140, icon: 'minecraft:turtle_egg', badge: '', isFeatured264: false },

  // Overworld (ページ 3: #41〜57)
  { index: 41, id: 'snowy_beach', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 141, icon: 'minecraft:snowball', badge: '', isFeatured264: false },
  { index: 42, id: 'stony_shore', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 142, icon: 'minecraft:cobblestone', badge: '', isFeatured264: false },
  { index: 43, id: 'warm_ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 143, icon: 'minecraft:brain_coral', badge: '', isFeatured264: false },
  { index: 44, id: 'lukewarm_ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 144, icon: 'minecraft:tropical_fish', badge: '', isFeatured264: false },
  { index: 45, id: 'deep_lukewarm_ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 145, icon: 'minecraft:sea_pickle', badge: '', isFeatured264: false },
  { index: 46, id: 'ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 146, icon: 'minecraft:kelp', badge: '', isFeatured264: false },
  { index: 47, id: 'deep_ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 147, icon: 'minecraft:prismarine_shard', badge: '', isFeatured264: false },
  { index: 48, id: 'cold_ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 148, icon: 'minecraft:cod', badge: '', isFeatured264: false },
  { index: 49, id: 'deep_cold_ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 149, icon: 'minecraft:prismarine_crystals', badge: '', isFeatured264: false },
  { index: 50, id: 'frozen_ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 150, icon: 'minecraft:salmon', badge: '', isFeatured264: false },
  { index: 51, id: 'deep_frozen_ocean', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 151, icon: 'minecraft:heart_of_the_sea', badge: '', isFeatured264: false },
  { index: 52, id: 'mushroom_fields', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 152, icon: 'minecraft:red_mushroom_block', badge: '', isFeatured264: false },
  { index: 53, id: 'dripstone_caves', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 153, icon: 'minecraft:pointed_dripstone', badge: '', isFeatured264: false },
  { index: 54, id: 'lush_caves', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 154, icon: 'minecraft:glow_berries', badge: '', isFeatured264: false },
  { index: 55, id: 'sulfur_caves', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 155, icon: 'minecraft:sulfur', badge: ' [26.2]', isFeatured264: false },
  { index: 56, id: 'ice_caves', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 156, icon: 'minecraft:icicle', badge: ' [26.4]', isFeatured264: true },
  { index: 57, id: 'deep_dark', dimension: 'minecraft:overworld', dimKey: 'overworld', dimLabel: 'Overworld', page: 3, backTrigger: 12, triggerId: 157, icon: 'minecraft:sculk_catalyst', badge: '', isFeatured264: false },

  // The Nether (#58〜62)
  { index: 58, id: 'nether_wastes', dimension: 'minecraft:the_nether', dimKey: 'the_nether', dimLabel: 'The Nether', page: 1, backTrigger: 20, triggerId: 158, icon: 'minecraft:netherrack', badge: '', isFeatured264: false },
  { index: 59, id: 'warped_forest', dimension: 'minecraft:the_nether', dimKey: 'the_nether', dimLabel: 'The Nether', page: 1, backTrigger: 20, triggerId: 159, icon: 'minecraft:warped_nylium', badge: '', isFeatured264: false },
  { index: 60, id: 'crimson_forest', dimension: 'minecraft:the_nether', dimKey: 'the_nether', dimLabel: 'The Nether', page: 1, backTrigger: 20, triggerId: 160, icon: 'minecraft:crimson_nylium', badge: '', isFeatured264: false },
  { index: 61, id: 'soul_sand_valley', dimension: 'minecraft:the_nether', dimKey: 'the_nether', dimLabel: 'The Nether', page: 1, backTrigger: 20, triggerId: 161, icon: 'minecraft:soul_sand', badge: '', isFeatured264: false },
  { index: 62, id: 'basalt_deltas', dimension: 'minecraft:the_nether', dimKey: 'the_nether', dimLabel: 'The Nether', page: 1, backTrigger: 20, triggerId: 162, icon: 'minecraft:basalt', badge: '', isFeatured264: false },

  // The End (#63〜67)
  { index: 63, id: 'the_end', dimension: 'minecraft:the_end', dimKey: 'the_end', dimLabel: 'The End', page: 1, backTrigger: 30, triggerId: 163, icon: 'minecraft:end_stone', badge: '', isFeatured264: false },
  { index: 64, id: 'end_highlands', dimension: 'minecraft:the_end', dimKey: 'the_end', dimLabel: 'The End', page: 1, backTrigger: 30, triggerId: 164, icon: 'minecraft:chorus_fruit', badge: '', isFeatured264: false },
  { index: 65, id: 'end_midlands', dimension: 'minecraft:the_end', dimKey: 'the_end', dimLabel: 'The End', page: 1, backTrigger: 30, triggerId: 165, icon: 'minecraft:purpur_block', badge: '', isFeatured264: false },
  { index: 66, id: 'small_end_islands', dimension: 'minecraft:the_end', dimKey: 'the_end', dimLabel: 'The End', page: 1, backTrigger: 30, triggerId: 166, icon: 'minecraft:end_stone_bricks', badge: '', isFeatured264: false },
  { index: 67, id: 'end_barrens', dimension: 'minecraft:the_end', dimKey: 'the_end', dimLabel: 'The End', page: 1, backTrigger: 30, triggerId: 167, icon: 'minecraft:obsidian', badge: '', isFeatured264: false },
];
