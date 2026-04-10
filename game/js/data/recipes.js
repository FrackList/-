// Crafting Recipes Database

const RECIPES = {
    // Smelting ores into bars
    copper_bar: {
        id: 'copper_bar',
        name: 'Медный слиток',
        result: { itemId: 'copper_bar', quantity: 1 },
        materials: [
            { itemId: 'copper_ore', quantity: 2 }
        ],
        craftTime: 2000,
        expReward: 5
    },
    
    iron_bar: {
        id: 'iron_bar',
        name: 'Железный слиток',
        result: { itemId: 'iron_bar', quantity: 1 },
        materials: [
            { itemId: 'iron_ore', quantity: 2 }
        ],
        craftTime: 3000,
        expReward: 10
    },
    
    // Weapons
    wooden_sword: {
        id: 'wooden_sword',
        name: 'Деревянный меч',
        result: { itemId: 'wooden_sword', quantity: 1 },
        materials: [
            { itemId: 'rabbit_fur', quantity: 3 },
            { itemId: 'chicken_feather', quantity: 5 }
        ],
        craftTime: 5000,
        expReward: 15
    },
    
    copper_sword: {
        id: 'copper_sword',
        name: 'Медный меч',
        result: { itemId: 'copper_sword', quantity: 1 },
        materials: [
            { itemId: 'copper_bar', quantity: 3 },
            { itemId: 'wolf_pelt', quantity: 2 }
        ],
        craftTime: 8000,
        expReward: 25
    },
    
    iron_sword: {
        id: 'iron_sword',
        name: 'Железный меч',
        result: { itemId: 'iron_sword', quantity: 1 },
        materials: [
            { itemId: 'iron_bar', quantity: 4 },
            { itemId: 'bear_claw', quantity: 2 },
            { itemId: 'boar_tusk', quantity: 1 }
        ],
        craftTime: 12000,
        expReward: 40
    },
    
    // Armor
    leather_armor: {
        id: 'leather_armor',
        name: 'Кожаная броня',
        result: { itemId: 'leather_armor', quantity: 1 },
        materials: [
            { itemId: 'rabbit_fur', quantity: 5 },
            { itemId: 'wolf_pelt', quantity: 2 }
        ],
        craftTime: 6000,
        expReward: 20
    },
    
    chainmail: {
        id: 'chainmail',
        name: 'Кольчуга',
        result: { itemId: 'chainmail', quantity: 1 },
        materials: [
            { itemId: 'iron_bar', quantity: 5 },
            { itemId: 'snake_scale', quantity: 3 }
        ],
        craftTime: 10000,
        expReward: 35
    },
    
    // Consumables
    health_potion: {
        id: 'health_potion',
        name: 'Зелье здоровья',
        result: { itemId: 'health_potion', quantity: 1 },
        materials: [
            { itemId: 'slime_goo', quantity: 3 },
            { itemId: 'chicken_feather', quantity: 2 }
        ],
        craftTime: 3000,
        expReward: 8
    }
};

// Get recipe by ID
function getRecipeById(id) {
    return RECIPES[id];
}

// Check if player can craft recipe
function canCraftRecipe(recipe, inventory) {
    if (!recipe) return false;
    
    for (const material of recipe.materials) {
        const itemInInventory = inventory.getItem(material.itemId);
        if (!itemInInventory || itemInInventory.quantity < material.quantity) {
            return false;
        }
    }
    return true;
}
