// Combat System

const Combat = {
    inCombat: false,
    currentMob: null,
    combatTimer: 0,
    attackCooldown: 1000, // 1 second between attacks
    lastAttackTime: 0,
    
    /**
     * Start combat with a mob
     */
    startCombat(mob) {
        if (this.inCombat) return;
        
        this.inCombat = true;
        this.currentMob = mob;
        Helpers.log(`⚔️ Бой с существом ${mob.name}!`, 'combat');
        
        // Start combat loop
        this.combatLoop();
    },
    
    /**
     * Combat loop - auto attack
     */
    combatLoop() {
        if (!this.inCombat || !this.currentMob) {
            this.endCombat();
            return;
        }
        
        const now = Date.now();
        
        // Player attacks
        if (now - this.lastAttackTime >= this.attackCooldown && this.currentMob.hp > 0) {
            this.playerAttack();
            this.lastAttackTime = now;
        }
        
        // Mob attacks if alive
        if (this.currentMob.hp > 0) {
            setTimeout(() => {
                if (this.inCombat && this.currentMob && this.currentMob.hp > 0) {
                    this.mobAttack();
                }
            }, 500);
        }
        
        // Continue combat loop
        if (this.inCombat && this.currentMob && this.currentMob.hp > 0) {
            setTimeout(() => this.combatLoop(), 100);
        } else if (this.currentMob && this.currentMob.isDead) {
            setTimeout(() => this.endCombat(), 1000);
        }
    },
    
    /**
     * Player attack
     */
    playerAttack() {
        if (!this.currentMob || this.currentMob.isDead) return;
        
        const damage = PlayerInstance.getTotalDamage();
        const variance = Helpers.randomInt(-2, 2);
        const finalDamage = damage + variance;
        
        this.currentMob.takeDamage(finalDamage);
        
        // Update mob display
        if (Game.ctx) {
            Game.render();
        }
    },
    
    /**
     * Mob attack
     */
    mobAttack() {
        if (!this.currentMob || this.currentMob.isDead) return;
        
        this.currentMob.attack();
        
        // Check if player died
        if (PlayerInstance.hp <= 0) {
            this.endCombat();
        }
    },
    
    /**
     * End combat
     */
    endCombat() {
        this.inCombat = false;
        this.currentMob = null;
        Helpers.log('Бой завершён', 'info');
    },
    
    /**
     * Flee from combat
     */
    flee() {
        if (!this.inCombat) return false;
        
        if (Math.random() < 0.5) {
            Helpers.log('Вы успешно сбежали!', 'info');
            this.endCombat();
            return true;
        } else {
            Helpers.log('Не удалось сбежать!', 'combat');
            this.mobAttack();
            return false;
        }
    },
    
    /**
     * Use item in combat
     */
    useItemInCombat(itemId) {
        if (!this.inCombat) return false;
        
        const success = InventoryInstance.useItem(itemId);
        if (success) {
            // Skip next mob attack as reward for using item
            this.lastAttackTime = Date.now();
        }
        
        return success;
    }
};
