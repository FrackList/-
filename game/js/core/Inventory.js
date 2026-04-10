// Inventory Class

class Inventory {
    constructor(maxSlots = 20) {
        this.items = new Map(); // itemId -> { itemId, quantity }
        this.maxSlots = maxSlots;
    }
    
    /**
     * Add item to inventory
     */
    addItem(itemId, quantity = 1) {
        const itemData = ITEMS[itemId];
        if (!itemData) {
            Helpers.log(`Предмет ${itemId} не найден`, 'info');
            return false;
        }
        
        if (itemData.stackable) {
            // Stackable item
            if (this.items.has(itemId)) {
                const existing = this.items.get(itemId);
                existing.quantity += quantity;
            } else {
                this.items.set(itemId, { itemId, quantity });
            }
        } else {
            // Non-stackable items
            for (let i = 0; i < quantity; i++) {
                const uniqueId = `${itemId}_${Helpers.generateId()}`;
                this.items.set(uniqueId, { itemId, quantity: 1, uniqueId });
            }
        }
        
        Helpers.log(`Получено: ${itemData.name} x${quantity}`, 'loot');
        UIManager.updateInventory();
        QuestSystem.checkItemCollection(itemId, quantity);
        
        return true;
    }
    
    /**
     * Remove item from inventory
     */
    removeItem(itemId, quantity = 1) {
        if (!this.items.has(itemId)) {
            return false;
        }
        
        const item = this.items.get(itemId);
        if (item.quantity > quantity) {
            item.quantity -= quantity;
        } else {
            this.items.delete(itemId);
        }
        
        return true;
    }
    
    /**
     * Get item by ID
     */
    getItem(itemId) {
        return this.items.get(itemId);
    }
    
    /**
     * Get all items
     */
    getAllItems() {
        return Array.from(this.items.values());
    }
    
    /**
     * Check if player has item
     */
    hasItem(itemId, quantity = 1) {
        const item = this.items.get(itemId);
        return item && item.quantity >= quantity;
    }
    
    /**
     * Get total quantity of item
     */
    getQuantity(itemId) {
        const item = this.items.get(itemId);
        return item ? item.quantity : 0;
    }
    
    /**
     * Count items matching targets (for collect_any quests)
     */
    countAnyItems(targetIds) {
        let total = 0;
        for (const targetId of targetIds) {
            const item = this.items.get(targetId);
            if (item) {
                total += item.quantity;
            }
        }
        return total;
    }
    
    /**
     * Get item count (number of unique items)
     */
    getItemCount() {
        return this.items.size;
    }
    
    /**
     * Use consumable item
     */
    useItem(itemId) {
        const item = this.items.get(itemId);
        if (!item) return false;
        
        const itemData = ITEMS[itemId];
        if (!itemData || itemData.type !== CONSTANTS.ITEM_TYPES.CONSUMABLE) {
            return false;
        }
        
        if (itemData.effect) {
            if (itemData.effect.type === 'heal') {
                PlayerInstance.heal(itemData.effect.value);
            }
        }
        
        this.removeItem(itemId, 1);
        return true;
    }
    
    /**
     * Sell item
     */
    sellItem(itemId, quantity = 1) {
        const item = this.items.get(itemId);
        if (!item) return 0;
        
        const itemData = ITEMS[itemId];
        const sellValue = Math.floor(itemData.value / 2);
        const totalValue = sellValue * quantity;
        
        this.removeItem(itemId, quantity);
        PlayerInstance.addGold(totalValue);
        
        Helpers.log(`Продано: ${itemData.name} x${quantity} за ${totalValue} золота`, 'loot');
        
        return totalValue;
    }
    
    /**
     * Clear inventory (for testing)
     */
    clear() {
        this.items.clear();
        UIManager.updateInventory();
    }
    
    /**
     * Serialize inventory for save
     */
    serialize() {
        return Array.from(this.items.entries()).map(([key, value]) => [key, { ...value }]);
    }
    
    /**
     * Deserialize inventory from save
     */
    deserialize(data) {
        this.items = new Map(data);
        UIManager.updateInventory();
    }
}
