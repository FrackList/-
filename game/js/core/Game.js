// Game Core Class

class GameClass {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.currentLocation = null;
        this.mobs = [];
        this.npcs = [];
        this.ores = [];
        this.lastTime = 0;
        this.mobSpawnTimer = 0;
        this.mobSpawnInterval = 5000; // 5 seconds
        this.isRunning = false;
    }
    
    /**
     * Initialize the game
     */
    init() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Set canvas background
        this.updateCanvasBackground();
        
        // Setup click handler
        this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
        
        // Initialize player
        PlayerInstance = new Player();
        InventoryInstance = new Inventory();
        
        // Load current location
        this.changeLocation(CONSTANTS.LOCATIONS.CITY);
        
        // Update UI
        UIManager.init();
        UIManager.updatePlayerStats();
        UIManager.updateInventory();
        UIManager.updateNPCList();
        
        Helpers.log('Добро пожаловать в игру!', 'info');
        
        // Start game loop
        this.isRunning = true;
        requestAnimationFrame((t) => this.gameLoop(t));
    }
    
    /**
     * Change to a new location
     */
    changeLocation(locationId) {
        const location = LOCATIONS[locationId];
        if (!location) return;
        
        this.currentLocation = location;
        PlayerInstance.currentLocation = locationId;
        
        // Clear entities
        this.mobs = [];
        this.npcs = [];
        this.ores = [];
        
        // Spawn NPCs
        if (location.npcs) {
            this.npcs = location.npcs.map(npcId => {
                const npcData = NPCS[npcId];
                if (npcData) {
                    return new NPC(npcData);
                }
                return null;
            }).filter(npc => npc !== null);
        }
        
        // Spawn ores in cave
        if (location.hasOres && location.ores) {
            this.spawnOres();
        }
        
        // Update canvas background
        this.updateCanvasBackground();
        
        // Update UI
        document.getElementById('current-location').textContent = location.name;
        UIManager.updateNPCList();
        
        Helpers.log(`Вы прибыли в локацию: ${location.name}`, 'info');
    }
    
    /**
     * Update canvas background based on location
     */
    updateCanvasBackground() {
        if (!this.currentLocation) return;
        this.canvas.style.background = this.currentLocation.backgroundColor;
    }
    
    /**
     * Spawn ores in cave
     */
    spawnOres() {
        const oreCount = Helpers.randomInt(3, 6);
        for (let i = 0; i < oreCount; i++) {
            const oreId = Helpers.randomElement(this.currentLocation.ores);
            this.ores.push({
                id: Helpers.generateId(),
                itemId: oreId,
                x: Helpers.randomInt(50, CONSTANTS.CANVAS_WIDTH - 50),
                y: Helpers.randomInt(50, CONSTANTS.CANVAS_HEIGHT - 50),
                icon: ITEMS[oreId].icon
            });
        }
    }
    
    /**
     * Spawn a mob
     */
    spawnMob(mobId) {
        const mobData = MOBS[mobId];
        if (!mobData) return;
        
        const mob = new Mob(mobData);
        // Random position away from center (player spawn)
        do {
            mob.x = Helpers.randomInt(50, CONSTANTS.CANVAS_WIDTH - 50);
            mob.y = Helpers.randomInt(50, CONSTANTS.CANVAS_HEIGHT - 50);
        } while (Helpers.distance(mob.x, mob.y, 400, 300) < 150);
        
        this.mobs.push(mob);
    }
    
    /**
     * Handle canvas click
     */
    handleCanvasClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Check if clicked on mob
        for (const mob of this.mobs) {
            if (Helpers.isPointInRect(x, y, { x: mob.x - 20, y: mob.y - 20, width: 40, height: 40 })) {
                Combat.startCombat(mob);
                return;
            }
        }
        
        // Check if clicked on NPC
        for (const npc of this.npcs) {
            if (Helpers.isPointInRect(x, y, { x: npc.x - 20, y: npc.y - 20, width: 40, height: 40 })) {
                NPCInteraction.openDialog(npc);
                return;
            }
        }
        
        // Check if clicked on ore
        for (let i = this.ores.length - 1; i >= 0; i--) {
            const ore = this.ores[i];
            if (Helpers.isPointInRect(x, y, { x: ore.x - 20, y: ore.y - 20, width: 40, height: 40 })) {
                this.mineOre(ore, i);
                return;
            }
        }
        
        // Move player
        PlayerInstance.moveTo(x, y);
    }
    
    /**
     * Mine an ore
     */
    mineOre(ore, index) {
        const itemData = ITEMS[ore.itemId];
        InventoryInstance.addItem(ore.itemId, Helpers.randomInt(1, 2));
        Helpers.log(`Добыто: ${itemData.name}`, 'loot');
        
        // Remove ore
        this.ores.splice(index, 1);
        
        // Chance to spawn rare ore
        if (Math.random() < 0.1) {
            this.ores.push({
                id: Helpers.generateId(),
                itemId: 'gold_ore',
                x: ore.x,
                y: ore.y,
                icon: ITEMS['gold_ore'].icon
            });
            Helpers.log('Найдена золотая жила!', 'loot');
        }
        
        QuestSystem.checkItemCollection(ore.itemId, 1);
    }
    
    /**
     * Main game loop
     */
    gameLoop(timestamp) {
        if (!this.isRunning) return;
        
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;
        
        // Update
        this.update(deltaTime);
        
        // Render
        this.render();
        
        requestAnimationFrame((t) => this.gameLoop(t));
    }
    
    /**
     * Update game state
     */
    update(deltaTime) {
        // Spawn mobs periodically in combat zones
        if (this.currentLocation && this.currentLocation.mobs.length > 0) {
            this.mobSpawnTimer += deltaTime;
            if (this.mobSpawnTimer >= this.mobSpawnInterval && this.mobs.length < 5) {
                const mobId = Helpers.randomElement(this.currentLocation.mobs);
                this.spawnMob(mobId);
                this.mobSpawnTimer = 0;
            }
        }
        
        // Update mobs (simple AI - move towards player slowly)
        for (const mob of this.mobs) {
            if (!mob.isDead && !Combat.inCombat) {
                const dist = Helpers.distance(mob.x, mob.y, PlayerInstance.x, PlayerInstance.y);
                if (dist < 200 && dist > 30) {
                    const angle = Math.atan2(PlayerInstance.y - mob.y, PlayerInstance.x - mob.x);
                    mob.x += Math.cos(angle) * 0.5;
                    mob.y += Math.sin(angle) * 0.5;
                }
            }
        }
    }
    
    /**
     * Render game
     */
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw ores
        for (const ore of this.ores) {
            this.ctx.font = '30px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(ore.icon, ore.x, ore.y);
        }
        
        // Draw NPCs
        for (const npc of this.npcs) {
            npc.render(this.ctx);
        }
        
        // Draw mobs
        for (const mob of this.mobs) {
            if (!mob.isDead) {
                mob.render(this.ctx);
            }
        }
        
        // Draw player
        this.renderPlayer();
    }
    
    /**
     * Render player
     */
    renderPlayer() {
        const { x, y, icon } = PlayerInstance;
        
        // Draw player
        this.ctx.font = '35px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(icon, x, y);
        
        // Draw player name
        this.ctx.font = '12px Arial';
        this.ctx.fillStyle = '#fff';
        this.ctx.fillText(PlayerInstance.name, x, y + 30);
    }
    
    /**
     * Open location selector
     */
    openLocationSelector() {
        const modal = document.getElementById('location-selector');
        const buttonsContainer = document.getElementById('location-buttons');
        
        buttonsContainer.innerHTML = '';
        
        const accessibleLocations = getAccessibleLocations(PlayerInstance.currentLocation);
        
        for (const loc of accessibleLocations) {
            const btn = document.createElement('button');
            btn.className = 'location-btn';
            btn.innerHTML = `
                <div class="location-name">${loc.name}</div>
                <div class="location-desc">${loc.description.substring(0, 50)}...</div>
            `;
            btn.onclick = () => {
                this.changeLocation(loc.id);
                modal.classList.add('hidden');
            };
            buttonsContainer.appendChild(btn);
        }
        
        modal.classList.remove('hidden');
        
        // Close button handler
        modal.querySelector('.close-btn').onclick = () => {
            modal.classList.add('hidden');
        };
    }
}

// Global instances
let Game;
let PlayerInstance;
let InventoryInstance;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Game = new GameClass();
    Game.init();
});
