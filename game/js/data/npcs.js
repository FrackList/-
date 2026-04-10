// NPCs Database

const NPCS = {
    // City NPCs
    elder_john: {
        id: 'elder_john',
        name: 'Старейшина Джон',
        icon: '👴',
        type: CONSTANTS.NPC_TYPES.QUEST_GIVER,
        location: CONSTANTS.LOCATIONS.CITY,
        x: 400,
        y: 300,
        dialog: {
            greeting: 'Приветствую тебя, путник! Я вижу в тебе потенциал стать великим героем.',
            options: [
                { text: 'Расскажи о квестах', action: 'show_quests' },
                { text: 'Что интересного в городе?', action: 'small_talk' }
            ],
            small_talk: 'Наш город - безопасное место. Отсюда ты можешь отправиться в приключения!'
        },
        quests: ['quest_beginner', 'quest_slimes']
    },
    
    merchant_bob: {
        id: 'merchant_bob',
        name: 'Торговец Боб',
        icon: '🧙',
        type: CONSTANTS.NPC_TYPES.MERCHANT,
        location: CONSTANTS.LOCATIONS.CITY,
        x: 500,
        y: 300,
        dialog: {
            greeting: 'Добро пожаловать в мою лавку! У меня лучшие цены!',
            options: [
                { text: 'Показать товары', action: 'open_shop' },
                { text: 'Продать предметы', action: 'sell_items' },
                { text: 'Уйти', action: 'close' }
            ]
        },
        shop: {
            buy: ['health_potion', 'wooden_sword', 'leather_armor'],
            sell: true
        }
    },
    
    blacksmith_tom: {
        id: 'blacksmith_tom',
        name: 'Кузнец Том',
        icon: '🧔',
        type: CONSTANTS.NPC_TYPES.BLACKSMITH,
        location: CONSTANTS.LOCATIONS.CITY,
        x: 300,
        y: 300,
        dialog: {
            greeting: 'Привет! Нужна новая экипировка? Или может хочешь научиться крафту?',
            options: [
                { text: 'Показать рецепты крафта', action: 'show_crafting' },
                { text: 'Купить оружие', action: 'open_shop' },
                { text: 'Уйти', action: 'close' }
            ]
        },
        shop: {
            buy: ['copper_sword', 'iron_sword', 'chainmail'],
            sell: false
        }
    },
    
    // Plains NPCs
    hunter_alice: {
        id: 'hunter_alice',
        name: 'Охотница Алиса',
        icon: '🏹',
        type: CONSTANTS.NPC_TYPES.QUEST_GIVER,
        location: CONSTANTS.LOCATIONS.PLAINS,
        x: 200,
        y: 200,
        dialog: {
            greeting: 'Осторожно! В этих равнинах много опасностей, но и возможностей тоже.',
            options: [
                { text: 'Есть задания?', action: 'show_quests' },
                { text: 'Расскажи о равнинах', action: 'small_talk' }
            ],
            small_talk: 'Здесь водятся слаймы, зайцы и гоблины. Хорошее место для новичков.'
        },
        quests: ['quest_rabbit_hunt', 'quest_goblin_threat']
    },
    
    // Forest NPCs
    druid_marcus: {
        id: 'druid_marcus',
        name: 'Друид Маркус',
        icon: '🧝',
        type: CONSTANTS.NPC_TYPES.QUEST_GIVER,
        location: CONSTANTS.LOCATIONS.FOREST,
        x: 600,
        y: 200,
        dialog: {
            greeting: 'Лес полон древней магии и опасных существ...',
            options: [
                { text: 'Есть задания?', action: 'show_quests' },
                { text: 'Расскажи о лесе', action: 'small_talk' }
            ],
            small_talk: 'Волки, медведи и змеи охраняют этот лес. Будь осторожен!'
        },
        quests: ['quest_wolf_pelts', 'quest_forest_balance']
    },
    
    forest_merchant: {
        id: 'forest_merchant',
        name: 'Лесной торговец',
        icon: '🧚',
        type: CONSTANTS.NPC_TYPES.MERCHANT,
        location: CONSTANTS.LOCATIONS.FOREST,
        x: 500,
        y: 400,
        dialog: {
            greeting: 'Я путешествую между городами и лесом. Хочешь что-то купить?',
            options: [
                { text: 'Показать товары', action: 'open_shop' },
                { text: 'Продать предметы', action: 'sell_items' },
                { text: 'Уйти', action: 'close' }
            ]
        },
        shop: {
            buy: ['health_potion', 'leather_armor', 'chainmail'],
            sell: true
        }
    },
    
    // Cave NPCs
    miner_steve: {
        id: 'miner_steve',
        name: 'Шахтёр Стив',
        icon: '⛏️',
        type: CONSTANTS.NPC_TYPES.MERCHANT,
        location: CONSTANTS.LOCATIONS.CAVE,
        x: 300,
        y: 150,
        dialog: {
            greeting: 'Эй! Ты тоже пришёл за рудой? Осторожнее с големами!',
            options: [
                { text: 'Купить кирку', action: 'open_shop' },
                { text: 'Продать руду', action: 'sell_items' },
                { text: 'Расскажи о пещере', action: 'small_talk' },
                { text: 'Уйти', action: 'close' }
            ],
            small_talk: 'В глубине пещеры можно найти ценную руду. Но там опасно!'
        },
        shop: {
            buy: ['health_potion', 'iron_sword', 'chainmail'],
            sell: true
        }
    },
    
    cave_explorer: {
        id: 'cave_explorer',
        name: 'Исследователь Пещер',
        icon: '🔦',
        type: CONSTANTS.NPC_TYPES.QUEST_GIVER,
        location: CONSTANTS.LOCATIONS.CAVE,
        x: 500,
        y: 350,
        dialog: {
            greeting: 'Пещеры таят много секретов... Помоги мне изучить их!',
            options: [
                { text: 'Есть задания?', action: 'show_quests' },
                { text: 'Уйти', action: 'close' }
            ]
        },
        quests: ['quest_cave_exploration', 'quest_ancient_artifact']
    }
};

// Get NPCs by location
function getNPCsByLocation(locationId) {
    return Object.values(NPCS).filter(npc => npc.location === locationId);
}
