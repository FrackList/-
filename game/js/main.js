// Main Entry Point

// This file initializes the game when the DOM is loaded
// The actual initialization happens in Game.js

console.log('🎮 Browser MMORPG загружается...');

// Add some global helper functions for debugging
window.debug = {
    // Give player some items for testing
    giveItems: () => {
        InventoryInstance.addItem('copper_ore', 10);
        InventoryInstance.addItem('iron_ore', 5);
        InventoryInstance.addItem('slime_goo', 20);
        InventoryInstance.addItem('rabbit_fur', 15);
        InventoryInstance.addItem('wolf_pelt', 8);
        console.log('Предметы добавлены!');
    },
    
    // Give player gold
    giveGold: (amount = 1000) => {
        PlayerInstance.addGold(amount);
        console.log(`Добавлено ${amount} золота!`);
    },
    
    // Set player level
    setLevel: (level) => {
        PlayerInstance.level = level;
        PlayerInstance.exp = 0;
        PlayerInstance.maxExp = 100 * Math.pow(1.5, level - 1);
        UIManager.updatePlayerStats();
        console.log(`Уровень установлен на ${level}!`);
    },
    
    // Teleport to location
    teleport: (locationId) => {
        if (LOCATIONS[locationId]) {
            Game.changeLocation(locationId);
            console.log(`Телепортация в ${locationId}!`);
        } else {
            console.log('Локация не найдена:', locationId);
        }
    },
    
    // Spawn a mob
    spawnMob: (mobId) => {
        Game.spawnMob(mobId || 'slime');
        console.log('Моб создан!');
    },
    
    // Show game state
    status: () => {
        console.log('=== Game Status ===');
        console.log('Player:', PlayerInstance.serialize());
        console.log('Location:', PlayerInstance.currentLocation);
        console.log('Inventory:', InventoryInstance.getAllItems().length, 'items');
        console.log('Active Quests:', QuestSystem.getActiveQuests().length);
        console.log('Mobs on screen:', Game.mobs.length);
        console.log('==================');
    }
};

console.log('🎮 Используйте window.debug для отладки!');
console.log('Пример: window.debug.giveGold(1000)');
