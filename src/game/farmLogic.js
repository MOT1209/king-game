/**
 * منطق المزرعة (مشترك بين الواجهة والمشهد ثلاثي الأبعاد) — دوال نقية بلا React.
 * الرسائل تُعاد كرموز (code) وتُترجم في الواجهة من القاموس: farm.msg.<code>
 */

export const FARM_SIZE = 25 // 5×5
export const FARM_ROWS = 5

export const CROPS = {
  radish: {
    emoji: '🥬',
    cost: 5,
    sell: 14,
    days: 2,
    tint: '#4ade80',
    leaf: 0x4ade80,
    fruit: 0xe9538a,
    shape: 'leaf',
  },
  carrot: {
    emoji: '🥕',
    cost: 12,
    sell: 34,
    days: 3,
    tint: '#fb923c',
    leaf: 0x65c466,
    fruit: 0xf97316,
    shape: 'root',
  },
  pumpkin: {
    emoji: '🎃',
    cost: 28,
    sell: 85,
    days: 4,
    tint: '#f59e0b',
    leaf: 0x3f8a45,
    fruit: 0xf59e0b,
    shape: 'gourd',
  },
}

export const CROP_KEYS = Object.keys(CROPS)

export // Season affects growth rate and crop appearance
const SEASON_CONFIG = {
  'spring': { growthMultiplier: 1.2, leafColor: 0x4ade80, fruitColor: 0xe9538a },
  'summer': { growthMultiplier: 1.0, leafColor: 0x65c466, fruitColor: 0xf97316 },
  'autumn': { growthMultiplier: 0.8, leafColor: 0x3f8a45, fruitColor: 0xf59e0b },
  'winter': { growthMultiplier: 0.5, leafColor: 0x7a5236, fruitColor: 0x2f7a3c }
}

export function freshFarm() {
  // Random season at start
  const seasons = Object.keys(SEASON_CONFIG)
  const randomSeason = seasons[Math.floor(Math.random() * seasons.length)]
  return {
    day: 1,
    money: 20,
    season: randomSeason,
    weather: 'sun',
    seeds: { radish: 3, carrot: 1, pumpkin: 0 },
    tiles: Array.from({ length: FARM_SIZE }, () => ({
      type: 'grass',
      crop: null,
      growth: 0,
      watered: false,
    })),
    totalHarvested: 0,
  }
}

export function cropStage(tile) {
  if (!tile || tile.type !== 'planted') return null
  const crop = CROPS[tile.crop]
  if (!crop) return null
  if (tile.growth >= crop.days) return { ready: true, emoji: crop.emoji, ratio: 1 }
  return {
    ready: false,
    emoji: tile.growth === 0 ? '🌱' : '🌿',
    ratio: Math.max(0.12, tile.growth / crop.days),
  }
}

/** أداة واحدة على مربع واحد. يعيد { farm, code, crop?, gold?, days?, ok } */
export function applyTool(farm, index, tool, cropKey) {
  const tile = farm.tiles[index]
  if (!tile) return { farm, code: 'invalid', ok: false }

  if (tool === 'plant') {
    if (tile.type === 'planted') return { farm, code: 'alreadyPlanted', ok: false }
    const conf = CROPS[cropKey]
    if (!conf) return { farm, code: 'pickCrop', ok: false }
    if ((farm.seeds[cropKey] || 0) <= 0) return { farm, code: 'noSeeds', crop: cropKey, ok: false }
    const tiles = farm.tiles.slice()
    tiles[index] = { type: 'planted', crop: cropKey, growth: 0, watered: false }
    return {
      farm: { ...farm, tiles, seeds: { ...farm.seeds, [cropKey]: (farm.seeds[cropKey] || 0) - 1 } },
      code: 'planted',
      crop: cropKey,
      ok: true,
    }
  }

  if (tool === 'water') {
    if (tile.type !== 'planted') return { farm, code: 'noCropWater', ok: false }
    if (tile.watered) return { farm, code: 'alreadyWatered', ok: false }
    const tiles = farm.tiles.slice()
    tiles[index] = { ...tile, watered: true }
    return { farm: { ...farm, tiles }, code: 'watered', ok: true }
  }

  // harvest
  if (tile.type !== 'planted') return { farm, code: 'noCrop', ok: false }
  const conf = CROPS[tile.crop]
  if (!conf) return { farm, code: 'noCrop', ok: false }
  if (tile.growth < conf.days) {
    return { farm, code: 'notRipe', days: conf.days - tile.growth, ok: false }
  }
  const tiles = farm.tiles.slice()
  tiles[index] = { type: 'soil', crop: null, growth: 0, watered: false }
  return {
    farm: { ...farm, tiles, money: farm.money + conf.sell, totalHarvested: farm.totalHarvested + 1 },
    code: 'harvested',
    crop: tile.crop,
    gold: conf.sell,
    ok: true,
  }
}

export function buySeed(farm, key) {
  const conf = CROPS[key]
  if (!conf) return { farm, code: 'unknownCrop', ok: false }
  if (farm.money < conf.cost) return { farm, code: 'noMoney', ok: false }
  return {
    farm: {
      ...farm,
      money: farm.money - conf.cost,
      seeds: { ...farm.seeds, [key]: (farm.seeds[key] || 0) + 1 },
    },
    code: 'bought',
    crop: key,
    ok: true,
  }
}

export function endDay(farm) {
  let tiles = farm.tiles.map((tile) => {
    if (tile.type !== 'planted') return tile
    const conf = CROPS[tile.crop]
    if (!conf) return tile
    return { ...tile, growth: tile.watered ? Math.min(conf.days, tile.growth + 1) : tile.growth, watered: false }
  })
  const weather = Math.random() < 0.32 ? 'rain' : 'sun'
  // Change season occasionally (30% chance)
  const seasons = Object.keys(SEASON_CONFIG)
  const currentSeason = farm.season || 'spring'
  let newSeason = currentSeason
  if (Math.random() < 0.3) {
    // Pick a different season
    const availableSeasons = seasons.filter(s => s !== currentSeason)
    if (availableSeasons.length > 0) {
      newSeason = availableSeasons[Math.floor(Math.random() * availableSeasons.length)]
    }
  }
  if (weather === 'rain') tiles = tiles.map((tile) => (tile.type === 'planted' ? { ...tile, watered: true } : tile))
  // Debug: log season change
  if (newSeason !== farm.season) {
    console.log('Season changed from', farm.season, 'to', newSeason)
  }
  return {
    farm: { ...farm, day: farm.day + 1, season: newSeason, weather, tiles },
    code: weather === 'rain' ? 'newDayRain' : 'newDaySun',
    ok: true,
  }
}
