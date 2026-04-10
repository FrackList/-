// NPC Entity Class

class NPC {
    constructor(npcData) {
        this.id = npcData.id;
        this.name = npcData.name;
        this.icon = npcData.icon;
        this.type = npcData.type;
        this.x = npcData.x || 0;
        this.y = npcData.y || 0;
        this.dialog = npcData.dialog || {};
        this.quests = npcData.quests || [];
        this.shop = npcData.shop || null;
    }
    
    /**
     * Get greeting dialog
     */
    getGreeting() {
        return this.dialog.greeting || 'Привет!';
    }
    
    /**
     * Get dialog options
     */
    getOptions() {
        return this.dialog.options || [];
    }
    
    /**
     * Get available quests for this NPC
     */
    getAvailableQuests() {
        return this.quests
            .map(questId => QUESTS[questId])
            .filter(quest => quest && !QuestSystem.hasQuest(quest.id));
    }
    
    /**
     * Get active quests from this NPC
     */
    getActiveQuests() {
        return this.quests
            .map(questId => QUESTS[questId])
            .filter(quest => quest && QuestSystem.hasQuest(quest.id) && !QuestSystem.isQuestCompleted(quest.id));
    }
    
    /**
     * Get completed quests from this NPC
     */
    getCompletedQuests() {
        return this.quests
            .map(questId => QUESTS[questId])
            .filter(quest => quest && QuestSystem.isQuestCompleted(quest.id));
    }
    
    /**
     * Render NPC on canvas
     */
    render(ctx) {
        // Draw NPC icon
        ctx.font = '35px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.icon, this.x, this.y);
        
        // Draw name
        ctx.font = '12px Arial';
        ctx.fillStyle = '#f39c12';
        ctx.fillText(this.name, this.x, this.y + 30);
        
        // Draw type indicator
        let typeIcon = '';
        switch (this.type) {
            case CONSTANTS.NPC_TYPES.QUEST_GIVER:
                typeIcon = '❗';
                break;
            case CONSTANTS.NPC_TYPES.MERCHANT:
                typeIcon = '💰';
                break;
            case CONSTANTS.NPC_TYPES.BLACKSMITH:
                typeIcon = '🔨';
                break;
        }
        
        if (typeIcon) {
            ctx.font = '16px Arial';
            ctx.fillText(typeIcon, this.x + 25, this.y - 25);
        }
        
        // Check for available quests
        const availableQuests = this.getAvailableQuests();
        const completedQuests = this.getCompletedQuests();
        
        if (availableQuests.length > 0 || completedQuests.length > 0) {
            ctx.font = '20px Arial';
            ctx.fillText('❗', this.x - 25, this.y - 25);
        }
    }
    
    /**
     * Get shop items
     */
    getShopItems() {
        if (!this.shop || !this.shop.buy) return [];
        
        return this.shop.buy.map(itemId => ITEMS[itemId]).filter(item => item);
    }
    
    /**
     * Check if NPC can buy items
     */
    canBuyItems() {
        return this.shop && this.shop.sell === true;
    }
}

// NPC Interaction Handler
const NPCInteraction = {
    currentNPC: null,
    
    /**
     * Open dialog with NPC
     */
    openDialog(npc) {
        this.currentNPC = npc;
        
        const modal = document.getElementById('npc-dialog');
        document.getElementById('npc-name').textContent = `${npc.icon} ${npc.name}`;
        document.getElementById('npc-text').textContent = npc.getGreeting();
        
        const optionsContainer = document.getElementById('npc-options');
        optionsContainer.innerHTML = '';
        
        // Add quest-related options
        const availableQuests = npc.getAvailableQuests();
        const completedQuests = npc.getCompletedQuests();
        
        if (completedQuests.length > 0) {
            const completeBtn = document.createElement('button');
            completeBtn.className = 'dialog-option';
            completeBtn.textContent = `📜 Завершить квест (${completedQuests.length})`;
            completeBtn.onclick = () => this.showQuestCompletion(completedQuests[0]);
            optionsContainer.appendChild(completeBtn);
        }
        
        if (availableQuests.length > 0) {
            const questBtn = document.createElement('button');
            questBtn.className = 'dialog-option';
            questBtn.textContent = `📋 Доступные квесты (${availableQuests.length})`;
            questBtn.onclick = () => this.showAvailableQuests(availableQuests);
            optionsContainer.appendChild(questBtn);
        }
        
        // Add type-specific options
        if (npc.type === CONSTANTS.NPC_TYPES.MERCHANT) {
            const shopBtn = document.createElement('button');
            shopBtn.className = 'dialog-option';
            shopBtn.textContent = '🛒 Открыть магазин';
            shopBtn.onclick = () => Trade.openShop(npc);
            optionsContainer.appendChild(shopBtn);
            
            if (npc.canBuyItems()) {
                const sellBtn = document.createElement('button');
                sellBtn.className = 'dialog-option';
                sellBtn.textContent = '💰 Продать предметы';
                sellBtn.onclick = () => Trade.openSellWindow(npc);
                optionsContainer.appendChild(sellBtn);
            }
        }
        
        if (npc.type === CONSTANTS.NPC_TYPES.BLACKSMITH) {
            const craftBtn = document.createElement('button');
            craftBtn.className = 'dialog-option';
            craftBtn.textContent = '🔨 Показать рецепты';
            craftBtn.onclick = () => {
                modal.classList.add('hidden');
                UIManager.switchTab('crafting');
            };
            optionsContainer.appendChild(craftBtn);
        }
        
        // Add small talk if available
        if (npc.dialog.small_talk) {
            const talkBtn = document.createElement('button');
            talkBtn.className = 'dialog-option';
            talkBtn.textContent = '💬 Поговорить';
            talkBtn.onclick = () => {
                document.getElementById('npc-text').textContent = npc.dialog.small_talk;
            };
            optionsContainer.appendChild(talkBtn);
        }
        
        modal.classList.remove('hidden');
        
        // Close button handler
        modal.querySelector('.close-btn').onclick = () => {
            modal.classList.add('hidden');
            this.currentNPC = null;
        };
    },
    
    /**
     * Show available quests
     */
    showAvailableQuests(quests) {
        const modal = document.getElementById('npc-dialog');
        const optionsContainer = document.getElementById('npc-options');
        optionsContainer.innerHTML = '';
        
        document.getElementById('npc-text').textContent = 'Вот доступные задания:';
        
        for (const quest of quests) {
            const questBtn = document.createElement('button');
            questBtn.className = 'dialog-option';
            questBtn.innerHTML = `<strong>${quest.name}</strong><br><small>${quest.description}</small>`;
            questBtn.onclick = () => this.takeQuest(quest);
            optionsContainer.appendChild(questBtn);
        }
        
        const backBtn = document.createElement('button');
        backBtn.className = 'dialog-option';
        backBtn.textContent = '⬅️ Назад';
        backBtn.onclick = () => this.openDialog(this.currentNPC);
        optionsContainer.appendChild(backBtn);
    },
    
    /**
     * Take a quest
     */
    takeQuest(quest) {
        QuestSystem.acceptQuest(quest.id);
        
        const modal = document.getElementById('npc-dialog');
        modal.classList.add('hidden');
        
        Helpers.log(`Квест принят: ${quest.name}`, 'quest');
    },
    
    /**
     * Show quest completion
     */
    showQuestCompletion(quest) {
        const modal = document.getElementById('npc-dialog');
        const optionsContainer = document.getElementById('npc-options');
        optionsContainer.innerHTML = '';
        
        document.getElementById('npc-text').textContent = `Готовы завершить квест "${quest.name}"?`;
        
        const completeBtn = document.createElement('button');
        completeBtn.className = 'dialog-option';
        completeBtn.textContent = '✅ Завершить квест';
        completeBtn.onclick = () => {
            QuestSystem.completeQuest(quest.id);
            modal.classList.add('hidden');
        };
        optionsContainer.appendChild(completeBtn);
        
        const backBtn = document.createElement('button');
        backBtn.className = 'dialog-option';
        backBtn.textContent = '⬅️ Назад';
        backBtn.onclick = () => this.openDialog(this.currentNPC);
        optionsContainer.appendChild(backBtn);
    }
};
