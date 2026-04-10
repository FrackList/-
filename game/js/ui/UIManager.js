// UI Manager

const UIManager = {
    /**
     * Initialize UI event handlers
     */
    init() {
        // Tab switching
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabName = btn.dataset.tab;
                this.switchTab(tabName);
            });
        });
        
        // Close modal buttons
        document.querySelectorAll('.modal .close-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                btn.closest('.modal').classList.add('hidden');
            });
        });
        
        // Location travel button (add to header)
        const locationInfo = document.getElementById('location-info');
        const travelBtn = document.createElement('button');
        travelBtn.textContent = '🗺️ Путешествовать';
        travelBtn.style.cssText = 'margin-left: 10px; padding: 5px 10px; cursor: pointer;';
        travelBtn.onclick = () => Game.openLocationSelector();
        locationInfo.appendChild(travelBtn);
    },
    
    /**
     * Switch to a tab
     */
    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        
        // Update tab contents
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `tab-${tabName}`);
        });
        
        // Refresh tab content
        switch (tabName) {
            case 'inventory':
                this.updateInventory();
                break;
            case 'quests':
                this.updateQuests();
                break;
            case 'crafting':
                this.updateCrafting();
                break;
            case 'npcs':
                this.updateNPCList();
                break;
        }
    },
    
    /**
     * Update player stats display
     */
    updatePlayerStats() {
        document.getElementById('player-level').textContent = PlayerInstance.level;
        document.getElementById('player-hp').textContent = PlayerInstance.hp;
        document.getElementById('player-max-hp').textContent = PlayerInstance.maxHp;
        document.getElementById('player-exp').textContent = PlayerInstance.exp;
        document.getElementById('player-max-exp').textContent = PlayerInstance.maxExp;
        document.getElementById('player-gold').textContent = PlayerInstance.gold;
    },
    
    /**
     * Update inventory display
     */
    updateInventory() {
        const grid = document.getElementById('inventory-grid');
        grid.innerHTML = '';
        
        const items = InventoryInstance.getAllItems();
        
        if (items.length === 0) {
            grid.innerHTML = '<p style="color: #888;">Инвентарь пуст</p>';
            return;
        }
        
        for (const item of items) {
            const itemData = ITEMS[item.itemId];
            if (!itemData) continue;
            
            const itemEl = document.createElement('div');
            itemEl.className = 'inventory-item';
            itemEl.innerHTML = `
                <div style="font-size: 24px;">${itemData.icon}</div>
                <div class="item-name">${itemData.name}</div>
                <div class="item-quantity">x${item.quantity}</div>
            `;
            
            itemEl.onclick = () => this.handleItemClick(item);
            
            grid.appendChild(itemEl);
        }
    },
    
    /**
     * Handle item click in inventory
     */
    handleItemClick(item) {
        const itemData = ITEMS[item.itemId];
        if (!itemData) return;
        
        const actions = [];
        
        // Use consumable
        if (itemData.type === CONSTANTS.ITEM_TYPES.CONSUMABLE) {
            actions.push({ text: 'Использовать', action: 'use' });
        }
        
        // Equip weapon/armor
        if (itemData.type === CONSTANTS.ITEM_TYPES.WEAPON || 
            itemData.type === CONSTANTS.ITEM_TYPES.ARMOR) {
            actions.push({ text: 'Экипировать', action: 'equip' });
        }
        
        // Show info
        actions.push({ text: 'ℹ️ Информация', action: 'info' });
        actions.push({ text: '❌ Закрыть', action: 'close' });
        
        // Create simple prompt
        let message = `${itemData.icon} ${itemData.name}\n`;
        message += `${itemData.description}\n\n`;
        
        if (itemData.damage) message += `Урон: ${itemData.damage}\n`;
        if (itemData.defense) message += `Защита: ${itemData.defense}\n`;
        if (itemData.effect) message += `Эффект: ${itemData.effect.value} ${itemData.effect.type.toUpperCase()}\n`;
        message += `Стоимость: ${itemData.value}\n`;
        message += `Количество: ${item.quantity}`;
        
        alert(message);
        
        // Handle actions
        if (actions.some(a => a.action === 'use')) {
            if (confirm('Использовать предмет?')) {
                InventoryInstance.useItem(item.itemId);
            }
        } else if (actions.some(a => a.action === 'equip')) {
            if (confirm('Экипировать предмет?')) {
                InventoryInstance.addItem(item.itemId, 1); // Ensure we have it
                PlayerInstance.equipItem(itemData);
                InventoryInstance.removeItem(item.itemId, 1);
            }
        }
    },
    
    /**
     * Update quests display
     */
    updateQuests() {
        const activeContainer = document.getElementById('quests-list');
        const availableContainer = document.getElementById('available-quests');
        
        // Active quests
        activeContainer.innerHTML = '';
        const activeQuests = QuestSystem.getActiveQuests();
        
        if (activeQuests.length === 0) {
            activeContainer.innerHTML = '<p style="color: #888;">Нет активных квестов</p>';
        } else {
            for (const questData of activeQuests) {
                const quest = questData.quest;
                const isComplete = questData.completed;
                
                const questEl = document.createElement('div');
                questEl.className = `quest-item ${isComplete ? 'completed' : ''}`;
                
                let objectivesHtml = '';
                for (const obj of questData.objectives) {
                    let targetName = obj.target;
                    if (ITEMS[obj.target]) {
                        targetName = ITEMS[obj.target].name;
                    } else if (MOBS[obj.target]) {
                        targetName = MOBS[obj.target].name;
                    }
                    
                    objectivesHtml += `<div>${targetName}: ${obj.current}/${obj.count}</div>`;
                }
                
                questEl.innerHTML = `
                    <div class="quest-title">${quest.name} ${isComplete ? '✅' : ''}</div>
                    <div class="quest-desc">${quest.description}</div>
                    <div class="quest-progress">${objectivesHtml}</div>
                `;
                
                activeContainer.appendChild(questEl);
            }
        }
        
        // Available quests from current NPCs
        availableContainer.innerHTML = '';
        const currentNPCs = getNPCsByLocation(PlayerInstance.currentLocation);
        
        let hasAvailable = false;
        for (const npc of currentNPCs) {
            const availableQuests = npc.getAvailableQuests();
            for (const quest of availableQuests) {
                hasAvailable = true;
                const questEl = document.createElement('div');
                questEl.className = 'quest-item';
                questEl.innerHTML = `
                    <div class="quest-title">${quest.name}</div>
                    <div class="quest-desc">${quest.description}</div>
                    <small>От: ${npc.name}</small>
                `;
                availableContainer.appendChild(questEl);
            }
        }
        
        if (!hasAvailable) {
            availableContainer.innerHTML = '<p style="color: #888;">Нет доступных квестов. Поговорите с NPC!</p>';
        }
    },
    
    /**
     * Update crafting display
     */
    updateCrafting() {
        const container = document.getElementById('crafting-recipes');
        container.innerHTML = '';
        
        const recipes = Crafting.getAllRecipes();
        
        if (recipes.length === 0) {
            container.innerHTML = '<p style="color: #888;">Нет рецептов</p>';
            return;
        }
        
        for (const recipe of recipes) {
            const canCraft = Crafting.canCraft(recipe.id);
            const isCrafting = Crafting.isCrafting && Crafting.currentRecipe?.id === recipe.id;
            
            const recipeEl = document.createElement('div');
            recipeEl.className = 'recipe-item';
            
            let materialsHtml = '';
            for (const mat of recipe.materials) {
                const matData = ITEMS[mat.itemId];
                const hasQty = InventoryInstance.getQuantity(mat.itemId);
                materialsHtml += `${matData.icon} ${matData.name} (${hasQty}/${mat.quantity}) `;
            }
            
            const resultData = ITEMS[recipe.result.itemId];
            
            recipeEl.innerHTML = `
                <div class="recipe-info">
                    <div class="recipe-name">${resultData.icon} ${recipe.name}</div>
                    <div class="recipe-materials">${materialsHtml}</div>
                    <small>Опыт: +${recipe.expReward} | Время: ${(recipe.craftTime / 1000).toFixed(1)}с</small>
                </div>
                <button class="craft-btn" ${!canCraft || isCrafting ? 'disabled' : ''}>
                    ${isCrafting ? '⏳ Крафт...' : 'Создать'}
                </button>
            `;
            
            const craftBtn = recipeEl.querySelector('.craft-btn');
            if (canCraft && !isCrafting) {
                craftBtn.onclick = () => Crafting.craft(recipe.id);
            }
            
            container.appendChild(recipeEl);
        }
        
        // Show cancel button if crafting
        if (Crafting.isCrafting) {
            const cancelBtn = document.createElement('button');
            cancelBtn.textContent = '❌ Отменить крафт';
            cancelBtn.style.cssText = 'width: 100%; padding: 10px; margin-top: 10px; background: #e74c3c; color: white; border: none; border-radius: 5px; cursor: pointer;';
            cancelBtn.onclick = () => Crafting.cancel();
            container.appendChild(cancelBtn);
        }
    },
    
    /**
     * Update NPC list display
     */
    updateNPCList() {
        const container = document.getElementById('npc-list');
        container.innerHTML = '';
        
        const npcs = getNPCsByLocation(PlayerInstance.currentLocation);
        
        if (npcs.length === 0) {
            container.innerHTML = '<p style="color: #888;">В этой локации нет NPC</p>';
            return;
        }
        
        for (const npc of npcs) {
            const npcEl = document.createElement('div');
            npcEl.className = 'npc-item';
            
            let typeText = '';
            switch (npc.type) {
                case CONSTANTS.NPC_TYPES.QUEST_GIVER:
                    typeText = '📜 Квестодатель';
                    break;
                case CONSTANTS.NPC_TYPES.MERCHANT:
                    typeText = '💰 Торговец';
                    break;
                case CONSTANTS.NPC_TYPES.BLACKSMITH:
                    typeText = '🔨 Кузнец';
                    break;
            }
            
            const availableQuests = npc.getAvailableQuests().length;
            const completedQuests = npc.getCompletedQuests().length;
            
            let statusText = '';
            if (completedQuests > 0) {
                statusText = `✅ Квесты готовы (${completedQuests})`;
            } else if (availableQuests > 0) {
                statusText = `❗ Новые квесты (${availableQuests})`;
            }
            
            npcEl.innerHTML = `
                <div class="npc-info">
                    <span style="font-size: 24px;">${npc.icon}</span>
                    <div>
                        <strong>${npc.name}</strong>
                        <div class="npc-type">${typeText}</div>
                        ${statusText ? `<small style="color: #27ae60;">${statusText}</small>` : ''}
                    </div>
                </div>
                <button class="talk-btn">Говорить</button>
            `;
            
            npcEl.querySelector('.talk-btn').onclick = () => {
                NPCInteraction.openDialog(npc);
            };
            
            container.appendChild(npcEl);
        }
    }
};
