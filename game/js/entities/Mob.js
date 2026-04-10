// Mob Entity Class

class Mob {
    constructor(mobData) {
        this.id = Helpers.generateId();
        this.mobId = mobData.id;
        this.name = mobData.name;
        this.icon = mobData.icon;
        this.maxHp = mobData.hp;
        this.hp = mobData.hp;
        this.damage = mobData.damage;
        this.exp = mobData.exp;
        this.gold = mobData.gold;
        this.lootTable = mobData.lootTable || [];
        
        this.x = 0;
        this.y = 0;
        this.isDead = false;
        this.isAggressive = false;
    }
    
    /**
     * Take damage
     */
    takeDamage(amount) {
        this.hp -= amount;
        Helpers.log(`Вы нанесли ${amount} урона существу ${this.name}`, 'combat');
        
        if (this.hp <= 0) {
            this.hp = 0;
            this.die();
        }
        
        return this.hp;
    }
    
    /**
     * Mob death handler
     */
    die() {
        this.isDead = true;
        Helpers.log(`🎯 ${this.name} повержен!`, 'combat');
        
        // Give exp
        PlayerInstance.addExp(this.exp);
        
        // Give gold
        if (this.gold > 0) {
            PlayerInstance.addGold(this.gold);
        }
        
        // Drop loot
        this.dropLoot();
        
        // Remove from game after delay
        setTimeout(() => {
            const index = Game.mobs.findIndex(m => m.id === this.id);
            if (index !== -1) {
                Game.mobs.splice(index, 1);
            }
        }, 3000);
    }
    
    /**
     * Drop loot based on loot table
     */
    dropLoot() {
        for (const loot of this.lootTable) {
            if (Math.random() < loot.chance) {
                const quantity = Helpers.randomInt(loot.min, loot.max);
                InventoryInstance.addItem(loot.itemId, quantity);
            }
        }
        
        // Chance for rare quest item drop (ancient artifact from golems)
        if (this.mobId === 'golem' && Math.random() < 0.05) {
            InventoryInstance.addItem('ancient_artifact', 1);
            Helpers.log('🏺 Найден древний артефакт!', 'loot');
        }
    }
    
    /**
     * Attack player
     */
    attack() {
        const damage = PlayerInstance.takeDamage(this.damage);
        Helpers.log(`${this.name} атакует вас на ${damage} урона!`, 'combat');
        return damage;
    }
    
    /**
     * Render mob on canvas
     */
    render(ctx) {
        // Draw mob icon
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.icon, this.x, this.y);
        
        // Draw health bar
        const barWidth = 40;
        const barHeight = 5;
        const healthPercent = this.hp / this.maxHp;
        
        // Background
        ctx.fillStyle = '#333';
        ctx.fillRect(this.x - barWidth / 2, this.y - 30, barWidth, barHeight);
        
        // Health
        ctx.fillStyle = healthPercent > 0.5 ? '#27ae60' : healthPercent > 0.25 ? '#f39c12' : '#e74c3c';
        ctx.fillRect(this.x - barWidth / 2, this.y - 30, barWidth * healthPercent, barHeight);
        
        // Border
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x - barWidth / 2, this.y - 30, barWidth, barHeight);
        
        // Draw name
        ctx.font = '10px Arial';
        ctx.fillStyle = '#fff';
        ctx.fillText(this.name, this.x, this.y - 35);
    }
    
    /**
     * Get mob data copy
     */
    getData() {
        return MOBS[this.mobId];
    }
}
