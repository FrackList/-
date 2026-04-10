// Mobs Database

const MOBS = {
    // Plains mobs (weak)
    slime: {
        id: 'slime',
        name: 'Слайм',
        icon: '💚',
        tier: CONSTANTS.MOB_TIERS.WEAK,
        hp: 30,
        damage: 5,
        exp: 10,
        gold: 5,
        lootTable: [
            { itemId: 'slime_goo', chance: 0.7, min: 1, max: 2 }
        ]
    },
    
    rabbit: {
        id: 'rabbit',
        name: 'Заяц',
        icon: '🐇',
        tier: CONSTANTS.MOB_TIERS.WEAK,
        hp: 25,
        damage: 3,
        exp: 8,
        gold: 3,
        lootTable: [
            { itemId: 'rabbit_fur', chance: 0.6, min: 1, max: 2 }
        ]
    },
    
    chicken: {
        id: 'chicken',
        name: 'Курица',
        icon: '🐔',
        tier: CONSTANTS.MOB_TIERS.WEAK,
        hp: 20,
        damage: 2,
        exp: 5,
        gold: 2,
        lootTable: [
            { itemId: 'chicken_feather', chance: 0.8, min: 1, max: 3 }
        ]
    },
    
    goblin: {
        id: 'goblin',
        name: 'Гоблин',
        icon: '👺',
        tier: CONSTANTS.MOB_TIERS.WEAK,
        hp: 40,
        damage: 8,
        exp: 15,
        gold: 10,
        lootTable: [
            { itemId: 'goblin_ear', chance: 0.5, min: 1, max: 1 }
        ]
    },
    
    // Forest mobs (normal)
    wolf: {
        id: 'wolf',
        name: 'Волк',
        icon: '🐺',
        tier: CONSTANTS.MOB_TIERS.NORMAL,
        hp: 60,
        damage: 12,
        exp: 25,
        gold: 15,
        lootTable: [
            { itemId: 'wolf_pelt', chance: 0.6, min: 1, max: 2 }
        ]
    },
    
    bear: {
        id: 'bear',
        name: 'Медведь',
        icon: '🐻',
        tier: CONSTANTS.MOB_TIERS.NORMAL,
        hp: 100,
        damage: 18,
        exp: 40,
        gold: 25,
        lootTable: [
            { itemId: 'bear_claw', chance: 0.5, min: 1, max: 2 }
        ]
    },
    
    snake: {
        id: 'snake',
        name: 'Змея',
        icon: '🐍',
        tier: CONSTANTS.MOB_TIERS.NORMAL,
        hp: 50,
        damage: 15,
        exp: 20,
        gold: 12,
        lootTable: [
            { itemId: 'snake_scale', chance: 0.6, min: 1, max: 2 }
        ]
    },
    
    boar: {
        id: 'boar',
        name: 'Кабан',
        icon: '🐗',
        tier: CONSTANTS.MOB_TIERS.NORMAL,
        hp: 80,
        damage: 14,
        exp: 30,
        gold: 18,
        lootTable: [
            { itemId: 'boar_tusk', chance: 0.5, min: 1, max: 1 }
        ]
    },
    
    // Cave mobs (strong)
    cave_spider: {
        id: 'cave_spider',
        name: 'Пещерный паук',
        icon: '🕷️',
        tier: CONSTANTS.MOB_TIERS.STRONG,
        hp: 70,
        damage: 20,
        exp: 35,
        gold: 20,
        lootTable: [
            { itemId: 'snake_scale', chance: 0.4, min: 1, max: 2 }
        ]
    },
    
    bat: {
        id: 'bat',
        name: 'Летучая мышь',
        icon: '🦇',
        tier: CONSTANTS.MOB_TIERS.STRONG,
        hp: 45,
        damage: 16,
        exp: 25,
        gold: 15,
        lootTable: []
    },
    
    golem: {
        id: 'golem',
        name: 'Каменный голем',
        icon: '🗿',
        tier: CONSTANTS.MOB_TIERS.STRONG,
        hp: 150,
        damage: 25,
        exp: 60,
        gold: 40,
        lootTable: [
            { itemId: 'iron_ore', chance: 0.7, min: 1, max: 2 }
        ]
    }
};

// Location-specific mob spawns
const LOCATION_MOBS = {
    [CONSTANTS.LOCATIONS.PLAINS]: ['slime', 'rabbit', 'chicken', 'goblin'],
    [CONSTANTS.LOCATIONS.FOREST]: ['wolf', 'bear', 'snake', 'boar'],
    [CONSTANTS.LOCATIONS.CAVE]: ['cave_spider', 'bat', 'golem']
};
