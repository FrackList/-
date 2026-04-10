// Crafting System

const Crafting = {
    isCrafting: false,
    currentRecipe: null,
    
    /**
     * Craft an item
     */
    craft(recipeId) {
        const recipe = RECIPES[recipeId];
        if (!recipe) return false;
        
        if (this.isCrafting) {
            Helpers.log('Уже идёт процесс крафта!', 'info');
            return false;
        }
        
        // Check materials
        if (!canCraftRecipe(recipe, InventoryInstance)) {
            Helpers.log('Недостаточно материалов!', 'info');
            return false;
        }
        
        // Consume materials
        for (const material of recipe.materials) {
            InventoryInstance.removeItem(material.itemId, material.quantity);
        }
        
        Helpers.log(`🔨 Начало крафта: ${recipe.name}`, 'info');
        this.isCrafting = true;
        this.currentRecipe = recipe;
        
        // Start crafting timer
        setTimeout(() => {
            this.finishCrafting();
        }, recipe.craftTime);
        
        return true;
    },
    
    /**
     * Finish crafting
     */
    finishCrafting() {
        if (!this.currentRecipe) return;
        
        const recipe = this.currentRecipe;
        
        // Give result
        InventoryInstance.addItem(recipe.result.itemId, recipe.result.quantity);
        
        // Give exp
        if (recipe.expReward) {
            PlayerInstance.addExp(recipe.expReward);
        }
        
        Helpers.log(`✅ Создано: ${ITEMS[recipe.result.itemId].name}`, 'info');
        
        this.isCrafting = false;
        this.currentRecipe = null;
        
        UIManager.updateInventory();
        UIManager.updateCrafting();
    },
    
    /**
     * Cancel crafting
     */
    cancel() {
        if (!this.isCrafting) return;
        
        // Return materials (50% chance)
        if (this.currentRecipe) {
            for (const material of this.currentRecipe.materials) {
                const returnQty = Math.floor(material.quantity / 2);
                if (returnQty > 0) {
                    InventoryInstance.addItem(material.itemId, returnQty);
                }
            }
            Helpers.log('Крафт отменён. Часть материалов возвращена.', 'info');
        }
        
        this.isCrafting = false;
        this.currentRecipe = null;
        UIManager.updateCrafting();
    },
    
    /**
     * Get all recipes
     */
    getAllRecipes() {
        return Object.values(RECIPES);
    },
    
    /**
     * Check if player can craft recipe
     */
    canCraft(recipeId) {
        const recipe = RECIPES[recipeId];
        return recipe && canCraftRecipe(recipe, InventoryInstance);
    },
    
    /**
     * Get craftable recipes
     */
    getCraftableRecipes() {
        return Object.values(RECIPES).filter(r => this.canCraft(r.id));
    }
};
