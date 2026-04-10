// Items Database

const ITEMS = {
    // Materials from mobs
    slime_goo: {
        id: 'slime_goo',
        name: 'Слизь слайма',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Липкая субстанция от слайма',
        icon: '💧',
        stackable: true,
        value: 5
    },
    
    rabbit_fur: {
        id: 'rabbit_fur',
        name: 'Шкура зайца',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Мягкий мех зайца',
        icon: '🐰',
        stackable: true,
        value: 8
    },
    
    chicken_feather: {
        id: 'chicken_feather',
        name: 'Перо курицы',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Лёгкое перо',
        icon: '🪶',
        stackable: true,
        value: 3
    },
    
    goblin_ear: {
        id: 'goblin_ear',
        name: 'Ухо гоблина',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Доказство победы над гоблином',
        icon: '👂',
        stackable: true,
        value: 10
    },
    
    wolf_pelt: {
        id: 'wolf_pelt',
        name: 'Шкура волка',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Тёплая шкура волка',
        icon: '🐺',
        stackable: true,
        value: 15
    },
    
    bear_claw: {
        id: 'bear_claw',
        name: 'Коготь медведя',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Острый коготь',
        icon: '🐻',
        stackable: true,
        value: 25
    },
    
    snake_scale: {
        id: 'snake_scale',
        name: 'Чешуя змеи',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Блестящая чешуйка',
        icon: '🐍',
        stackable: true,
        value: 18
    },
    
    boar_tusk: {
        id: 'boar_tusk',
        name: 'Клык кабана',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Мощный клык',
        icon: '🐗',
        stackable: true,
        value: 20
    },
    
    // Ores from cave
    copper_ore: {
        id: 'copper_ore',
        name: 'Медная руда',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Руда с содержанием меди',
        icon: '🪨',
        stackable: true,
        value: 10
    },
    
    iron_ore: {
        id: 'iron_ore',
        name: 'Железная руда',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Крепкая железная руда',
        icon: '⛓️',
        stackable: true,
        value: 20
    },
    
    silver_ore: {
        id: 'silver_ore',
        name: 'Серебряная руда',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Блестящая серебряная руда',
        icon: '✨',
        stackable: true,
        value: 35
    },
    
    gold_ore: {
        id: 'gold_ore',
        name: 'Золотая руда',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Ценная золотая руда',
        icon: '💰',
        stackable: true,
        value: 50
    },
    
    // Crafted items
    copper_bar: {
        id: 'copper_bar',
        name: 'Медный слиток',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Обработанный медный слиток',
        icon: '🔸',
        stackable: true,
        value: 25
    },
    
    iron_bar: {
        id: 'iron_bar',
        name: 'Железный слиток',
        type: CONSTANTS.ITEM_TYPES.MATERIAL,
        description: 'Прочный железный слиток',
        icon: '⬜',
        stackable: true,
        value: 45
    },
    
    // Weapons
    wooden_sword: {
        id: 'wooden_sword',
        name: 'Деревянный меч',
        type: CONSTANTS.ITEM_TYPES.WEAPON,
        description: 'Простой меч из дерева',
        icon: '🗡️',
        damage: 5,
        stackable: false,
        value: 20
    },
    
    copper_sword: {
        id: 'copper_sword',
        name: 'Медный меч',
        type: CONSTANTS.ITEM_TYPES.WEAPON,
        description: 'Меч из меди',
        icon: '🗡️',
        damage: 10,
        stackable: false,
        value: 50
    },
    
    iron_sword: {
        id: 'iron_sword',
        name: 'Железный меч',
        type: CONSTANTS.ITEM_TYPES.WEAPON,
        description: 'Надёжный железный меч',
        icon: '🗡️',
        damage: 20,
        stackable: false,
        value: 100
    },
    
    // Armor
    leather_armor: {
        id: 'leather_armor',
        name: 'Кожаная броня',
        type: CONSTANTS.ITEM_TYPES.ARMOR,
        description: 'Лёгкая защита из кожи',
        icon: '🦺',
        defense: 5,
        stackable: false,
        value: 30
    },
    
    chainmail: {
        id: 'chainmail',
        name: 'Кольчуга',
        type: CONSTANTS.ITEM_TYPES.ARMOR,
        description: 'Кольчужная защита',
        icon: '🛡️',
        defense: 15,
        stackable: false,
        value: 80
    },
    
    // Consumables
    health_potion: {
        id: 'health_potion',
        name: 'Зелье здоровья',
        type: CONSTANTS.ITEM_TYPES.CONSUMABLE,
        description: 'Восстанавливает 50 HP',
        icon: '🧪',
        effect: { type: 'heal', value: 50 },
        stackable: true,
        value: 25
    },
    
    // Quest items
    ancient_artifact: {
        id: 'ancient_artifact',
        name: 'Древний артефакт',
        type: CONSTANTS.ITEM_TYPES.QUEST,
        description: 'Загадочный древний предмет',
        icon: '🏺',
        stackable: false,
        value: 0
    }
};
