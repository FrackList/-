// Player Class

class Player {
    constructor() {
        this.name = 'Игрок';
        this.level = 1;
        this.exp = 0;
        this.maxExp = 100;
        this.hp = 100;
        this.maxHp = 100;
        this.gold = 50;
        this.damage = 10;
        this.defense = 0;
        
        this.x = 400;
        this.y = 300;
        this.icon = '🧙‍♂️';
        
        this.currentLocation = CONSTANTS.LOCATIONS.CITY;
        
        this.equipment = {
            weapon: null,
            armor: null
        };
    }
    
    /**
     * Add experience points
     */
    addExp(amount) {
        this.exp += amount;
        Helpers.log(`Получено ${amount} опыта`, 'info');
        
        while (this.exp >= this.maxExp) {
            this.levelUp();
        }
        
        UIManager.updatePlayerStats();
    }
    
    /**
     * Level up the player
     */
    levelUp() {
        this.exp -= this.maxExp;
        this.level++;
        this.maxExp = Math.floor(this.maxExp * 1.5);
        this.maxHp += 20;
        this.hp = this.maxHp;
        this.damage += 5;
        
        Helpers.log(`🎉 Уровень повышен! Теперь вы ${this.level} уровня!`, 'quest');
    }
    
    /**
     * Take damage
     */
    takeDamage(amount) {
        const actualDamage = Math.max(1, amount - this.defense);
        this.hp -= actualDamage;
        
        if (this.hp <= 0) {
            this.hp = 0;
            this.die();
        }
        
        UIManager.updatePlayerStats();
        return actualDamage;
    }
    
    /**
     * Heal the player
     */
    heal(amount) {
        this.hp = Math.min(this.maxHp, this.hp + amount);
        UIManager.updatePlayerStats();
        Helpers.log(`Восстановлено ${amount} HP`, 'info');
    }
    
    /**
     * Player death handler
     */
    die() {
        Helpers.log('💀 Вы погибли! Возвращение в город...', 'combat');
        this.hp = this.maxHp;
        this.currentLocation = CONSTANTS.LOCATIONS.CITY;
        this.x = 400;
        this.y = 300;
        Game.changeLocation(this.currentLocation);
    }
    
    /**
     * Add gold
     */
    addGold(amount) {
        this.gold += amount;
        Helpers.log(`Получено ${amount} золота`, 'loot');
        UIManager.updatePlayerStats();
    }
    
    /**
     * Spend gold
     */
    spendGold(amount) {
        if (this.gold >= amount) {
            this.gold -= amount;
            UIManager.updatePlayerStats();
            return true;
        }
        return false;
    }
    
    /**
     * Equip an item
     */
    equipItem(item) {
        if (!item) return;
        
        if (item.type === CONSTANTS.ITEM_TYPES.WEAPON) {
            this.equipment.weapon = item;
            this.damage = 10 + (item.damage || 0);
            Helpers.log(`Экипировано: ${item.name}`, 'info');
        } else if (item.type === CONSTANTS.ITEM_TYPES.ARMOR) {
            this.equipment.armor = item;
            this.defense = item.defense || 0;
            Helpers.log(`Экипировано: ${item.name}`, 'info');
        }
        
        UIManager.updatePlayerStats();
    }
    
    /**
     * Get total damage including equipment
     */
    getTotalDamage() {
        return this.damage;
    }
    
    /**
     * Move player to new position
     */
    moveTo(x, y) {
        this.x = x;
        this.y = y;
    }
    
    /**
     * Serialize player data for save
     */
    serialize() {
        return {
            name: this.name,
            level: this.level,
            exp: this.exp,
            maxExp: this.maxExp,
            hp: this.hp,
            maxHp: this.maxHp,
            gold: this.gold,
            damage: this.damage,
            defense: this.defense,
            currentLocation: this.currentLocation,
            equipment: this.equipment
        };
    }
    
    /**
     * Deserialize player data from save
     */
    deserialize(data) {
        Object.assign(this, data);
        UIManager.updatePlayerStats();
    }
}
