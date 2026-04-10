// Trade System

const Trade = {
    currentNPC: null,
    
    /**
     * Open shop window
     */
    openShop(npc) {
        this.currentNPC = npc;
        
        const modal = document.getElementById('npc-dialog');
        document.getElementById('npc-name').textContent = `${npc.icon} ${npc.name} - Магазин`;
        document.getElementById('npc-text').textContent = 'Выберите товар для покупки:';
        
        const optionsContainer = document.getElementById('npc-options');
        optionsContainer.innerHTML = '';
        
        const shopItems = npc.getShopItems();
        
        if (shopItems.length === 0) {
            optionsContainer.innerHTML = '<p>Товаров нет в наличии</p>';
        } else {
            for (const item of shopItems) {
                const buyBtn = document.createElement('button');
                buyBtn.className = 'dialog-option';
                buyBtn.innerHTML = `
                    <div>${item.icon} ${item.name}</div>
                    <small>Цена: ${item.value} золота</small>
                `;
                buyBtn.onclick = () => this.buyItem(item);
                optionsContainer.appendChild(buyBtn);
            }
        }
        
        const backBtn = document.createElement('button');
        backBtn.className = 'dialog-option';
        backBtn.textContent = '⬅️ Назад';
        backBtn.onclick = () => NPCInteraction.openDialog(npc);
        optionsContainer.appendChild(backBtn);
        
        modal.classList.remove('hidden');
    },
    
    /**
     * Buy an item
     */
    buyItem(item) {
        if (!this.currentNPC) return;
        
        if (PlayerInstance.spendGold(item.value)) {
            InventoryInstance.addItem(item.id, 1);
            Helpers.log(`Куплено: ${item.name} за ${item.value} золота`, 'loot');
            
            // Refresh shop
            this.openShop(this.currentNPC);
        } else {
            Helpers.log('Недостаточно золота!', 'info');
            alert('Недостаточно золота!');
        }
    },
    
    /**
     * Open sell window
     */
    openSellWindow(npc) {
        this.currentNPC = npc;
        
        const modal = document.getElementById('npc-dialog');
        document.getElementById('npc-name').textContent = `${npc.icon} ${npc.name} - Продажа`;
        document.getElementById('npc-text').textContent = 'Выберите предмет для продажи:';
        
        const optionsContainer = document.getElementById('npc-options');
        optionsContainer.innerHTML = '';
        
        const inventoryItems = InventoryInstance.getAllItems();
        
        if (inventoryItems.length === 0) {
            optionsContainer.innerHTML = '<p>Инвентарь пуст</p>';
        } else {
            // Filter out equipment and quest items
            const sellableItems = inventoryItems.filter(item => {
                const itemData = ITEMS[item.itemId];
                return itemData && 
                       itemData.type !== CONSTANTS.ITEM_TYPES.QUEST &&
                       itemData.stackable;
            });
            
            if (sellableItems.length === 0) {
                optionsContainer.innerHTML = '<p>Нет предметов для продажи</p>';
            } else {
                for (const item of sellableItems) {
                    const itemData = ITEMS[item.itemId];
                    const sellValue = Math.floor(itemData.value / 2);
                    
                    const sellBtn = document.createElement('button');
                    sellBtn.className = 'dialog-option';
                    sellBtn.innerHTML = `
                        <div>${itemData.icon} ${itemData.name} x${item.quantity}</div>
                        <small>Цена продажи: ${sellValue} золота за шт.</small>
                    `;
                    sellBtn.onclick = () => this.sellItem(item.itemId);
                    optionsContainer.appendChild(sellBtn);
                }
            }
        }
        
        const backBtn = document.createElement('button');
        backBtn.className = 'dialog-option';
        backBtn.textContent = '⬅️ Назад';
        backBtn.onclick = () => NPCInteraction.openDialog(npc);
        optionsContainer.appendChild(backBtn);
        
        modal.classList.remove('hidden');
    },
    
    /**
     * Sell an item
     */
    sellItem(itemId) {
        if (!this.currentNPC) return;
        
        const item = InventoryInstance.getItem(itemId);
        if (!item) return;
        
        const quantityToSell = Math.min(item.quantity, 10); // Max 10 at a time
        
        const totalValue = InventoryInstance.sellItem(itemId, quantityToSell);
        
        if (totalValue > 0) {
            Helpers.log(`Продано ${quantityToSell} шт. за ${totalValue} золота`, 'loot');
            
            // Refresh sell window
            this.openSellWindow(this.currentNPC);
        }
    },
    
    /**
     * Close trade
     */
    close() {
        this.currentNPC = null;
        document.getElementById('npc-dialog').classList.add('hidden');
    }
};
