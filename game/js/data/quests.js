// Quests Database

const QUESTS = {
    // Beginner quests
    quest_beginner: {
        id: 'quest_beginner',
        name: 'Первые шаги',
        description: 'Поговорите со Старейшиной Джоном, чтобы начать своё приключение.',
        type: 'talk',
        giver: 'elder_john',
        objectives: [
            { type: 'talk_to', target: 'elder_john', count: 1 }
        ],
        rewards: {
            exp: 50,
            gold: 20,
            items: [{ itemId: 'health_potion', quantity: 2 }]
        },
        repeatable: false
    },
    
    quest_slimes: {
        id: 'quest_slimes',
        name: 'Охота на слаймов',
        description: 'Убейте 5 слаймов на равнине.',
        type: 'kill',
        giver: 'elder_john',
        objectives: [
            { type: 'kill', target: 'slime', count: 5, current: 0 }
        ],
        rewards: {
            exp: 100,
            gold: 50,
            items: []
        },
        repeatable: true
    },
    
    quest_rabbit_hunt: {
        id: 'quest_rabbit_hunt',
        name: 'Заячья охота',
        description: 'Соберите 8 шкур зайца для охотницы Алисы.',
        type: 'collect',
        giver: 'hunter_alice',
        objectives: [
            { type: 'collect', target: 'rabbit_fur', count: 8, current: 0 }
        ],
        rewards: {
            exp: 150,
            gold: 75,
            items: [{ itemId: 'leather_armor', quantity: 1 }]
        },
        repeatable: false
    },
    
    quest_goblin_threat: {
        id: 'quest_goblin_threat',
        name: 'Гоблинская угроза',
        description: 'Устраните угрозу гоблинов, убив 10 из них.',
        type: 'kill',
        giver: 'hunter_alice',
        objectives: [
            { type: 'kill', target: 'goblin', count: 10, current: 0 }
        ],
        rewards: {
            exp: 200,
            gold: 100,
            items: [{ itemId: 'wooden_sword', quantity: 1 }]
        },
        repeatable: true
    },
    
    quest_wolf_pelts: {
        id: 'quest_wolf_pelts',
        name: 'Волчьи шкуры',
        description: 'Друид Маркус просит собрать 6 волчьих шкур.',
        type: 'collect',
        giver: 'druid_marcus',
        objectives: [
            { type: 'collect', target: 'wolf_pelt', count: 6, current: 0 }
        ],
        rewards: {
            exp: 300,
            gold: 150,
            items: []
        },
        repeatable: true
    },
    
    quest_forest_balance: {
        id: 'quest_forest_balance',
        name: 'Баланс леса',
        description: 'Восстановите баланс леса, убив 8 медведей и 8 кабанов.',
        type: 'kill',
        giver: 'druid_marcus',
        objectives: [
            { type: 'kill', target: 'bear', count: 8, current: 0 },
            { type: 'kill', target: 'boar', count: 8, current: 0 }
        ],
        rewards: {
            exp: 500,
            gold: 250,
            items: [{ itemId: 'chainmail', quantity: 1 }]
        },
        repeatable: false
    },
    
    quest_cave_exploration: {
        id: 'quest_cave_exploration',
        name: 'Исследование пещеры',
        description: 'Исследуйте пещеру и соберите 10 единиц любой руды.',
        type: 'collect',
        giver: 'cave_explorer',
        objectives: [
            { type: 'collect_any', targets: ['copper_ore', 'iron_ore', 'silver_ore', 'gold_ore'], count: 10, current: 0 }
        ],
        rewards: {
            exp: 400,
            gold: 200,
            items: [{ itemId: 'iron_sword', quantity: 1 }]
        },
        repeatable: true
    },
    
    quest_ancient_artifact: {
        id: 'quest_ancient_artifact',
        name: 'Древний артефакт',
        description: 'Найдите древний артефакт в глубине пещеры. (Выпадает с големов)',
        type: 'collect',
        giver: 'cave_explorer',
        objectives: [
            { type: 'collect', target: 'ancient_artifact', count: 1, current: 0 }
        ],
        rewards: {
            exp: 1000,
            gold: 500,
            items: [{ itemId: 'health_potion', quantity: 5 }]
        },
        repeatable: false
    }
};

// Get quest by ID
function getQuestById(id) {
    return QUESTS[id];
}

// Get quests by giver
function getQuestsByGiver(npcId) {
    return Object.values(QUESTS).filter(quest => quest.giver === npcId);
}
