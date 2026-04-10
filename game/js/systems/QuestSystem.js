// Quest System

const QuestSystem = {
    activeQuests: new Map(), // questId -> { quest, objectives }
    completedQuests: new Set(),
    
    /**
     * Accept a quest
     */
    acceptQuest(questId) {
        const quest = QUESTS[questId];
        if (!quest) return false;
        
        if (this.activeQuests.has(questId)) {
            Helpers.log('Этот квест уже принят!', 'info');
            return false;
        }
        
        // Clone objectives with current progress
        const objectives = quest.objectives.map(obj => ({
            ...obj,
            current: obj.current || 0
        }));
        
        this.activeQuests.set(questId, {
            quest,
            objectives,
            acceptedAt: Date.now()
        });
        
        Helpers.log(`📜 Квест принят: ${quest.name}`, 'quest');
        UIManager.updateQuests();
        
        return true;
    },
    
    /**
     * Check if player has quest
     */
    hasQuest(questId) {
        return this.activeQuests.has(questId);
    },
    
    /**
     * Check if quest is completed
     */
    isQuestCompleted(questId) {
        return this.completedQuests.has(questId);
    },
    
    /**
     * Update kill objective
     */
    checkKill(mobId) {
        for (const [questId, questData] of this.activeQuests.entries()) {
            for (const objective of questData.objectives) {
                if (objective.type === 'kill' && objective.target === mobId) {
                    objective.current = (objective.current || 0) + 1;
                    Helpers.log(`Прогресс квеста: ${mobId} x${objective.current}/${objective.count}`, 'quest');
                    
                    this.checkQuestCompletion(questId);
                }
            }
        }
        UIManager.updateQuests();
    },
    
    /**
     * Check item collection objective
     */
    checkItemCollection(itemId, quantity) {
        for (const [questId, questData] of this.activeQuests.entries()) {
            for (const objective of questData.objectives) {
                if (objective.type === 'collect' && objective.target === itemId) {
                    objective.current = (objective.current || 0) + quantity;
                    Helpers.log(`Прогресс квеста: ${itemId} x${objective.current}/${objective.count}`, 'quest');
                    
                    this.checkQuestCompletion(questId);
                }
                
                if (objective.type === 'collect_any' && objective.targets.includes(itemId)) {
                    objective.current = (objective.current || 0) + quantity;
                    Helpers.log(`Прогресс квеста: собрано ${objective.current}/${objective.count}`, 'quest');
                    
                    this.checkQuestCompletion(questId);
                }
            }
        }
        UIManager.updateQuests();
    },
    
    /**
     * Check talk objective
     */
    checkTalk(npcId) {
        for (const [questId, questData] of this.activeQuests.entries()) {
            for (const objective of questData.objectives) {
                if (objective.type === 'talk_to' && objective.target === npcId) {
                    objective.current = (objective.current || 0) + 1;
                    this.checkQuestCompletion(questId);
                }
            }
        }
        UIManager.updateQuests();
    },
    
    /**
     * Check if quest is complete
     */
    checkQuestCompletion(questId) {
        const questData = this.activeQuests.get(questId);
        if (!questData) return;
        
        const allComplete = questData.objectives.every(obj => obj.current >= obj.count);
        
        if (allComplete) {
            Helpers.log(`✅ Квест "${questData.quest.name}" готов к завершению!`, 'quest');
            questData.completed = true;
        }
    },
    
    /**
     * Complete a quest
     */
    completeQuest(questId) {
        const questData = this.activeQuests.get(questId);
        if (!questData) {
            Helpers.log('Квест не найден!', 'info');
            return false;
        }
        
        if (!questData.completed) {
            Helpers.log('Квест ещё не выполнен!', 'info');
            return false;
        }
        
        const quest = questData.quest;
        
        // Give rewards
        if (quest.rewards.exp) {
            PlayerInstance.addExp(quest.rewards.exp);
        }
        
        if (quest.rewards.gold) {
            PlayerInstance.addGold(quest.rewards.gold);
        }
        
        if (quest.rewards.items) {
            for (const item of quest.rewards.items) {
                InventoryInstance.addItem(item.itemId, item.quantity);
            }
        }
        
        Helpers.log(`🎉 Квест "${quest.name}" завершён!`, 'quest');
        
        // Move to completed
        this.activeQuests.delete(questId);
        this.completedQuests.add(questId);
        
        UIManager.updateQuests();
        
        return true;
    },
    
    /**
     * Get active quests
     */
    getActiveQuests() {
        return Array.from(this.activeQuests.values()).map(qd => qd);
    },
    
    /**
     * Get available quests for NPC
     */
    getAvailableQuestsForNPC(npcId) {
        return Object.values(QUESTS)
            .filter(q => q.giver === npcId && !this.hasQuest(q.id) && !this.isQuestCompleted(q.id));
    },
    
    /**
     * Get completable quests for NPC
     */
    getCompletableQuestsForNPC(npcId) {
        return Array.from(this.activeQuests.values())
            .filter(qd => qd.quest.giver === npcId && qd.completed);
    },
    
    /**
     * Serialize quest system for save
     */
    serialize() {
        return {
            activeQuests: Array.from(this.activeQuests.entries()).map(([key, value]) => [key, {
                quest: value.quest,
                objectives: value.objectives,
                acceptedAt: value.acceptedAt,
                completed: value.completed
            }]),
            completedQuests: Array.from(this.completedQuests)
        };
    },
    
    /**
     * Deserialize quest system from save
     */
    deserialize(data) {
        this.activeQuests = new Map(data.activeQuests);
        this.completedQuests = new Set(data.completedQuests);
        UIManager.updateQuests();
    }
};
