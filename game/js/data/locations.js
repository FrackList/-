// Locations Database

const LOCATIONS = {
    [CONSTANTS.LOCATIONS.CITY]: {
        id: CONSTANTS.LOCATIONS.CITY,
        name: 'Город',
        description: 'Безопасная стартовая зона. Здесь вы можете отдохнуть, принять квесты и сделать покупки.',
        color: CONSTANTS.LOCATION_COLORS.city,
        backgroundColor: '#5D6D7E',
        mobs: [],
        hasOres: false,
        npcs: ['elder_john', 'merchant_bob', 'blacksmith_tom'],
        connections: [CONSTANTS.LOCATIONS.PLAINS]
    },
    
    [CONSTANTS.LOCATIONS.PLAINS]: {
        id: CONSTANTS.LOCATIONS.PLAINS,
        name: 'Равнина',
        description: 'Первая боевая зона. Здесь обитают слабые монстры: слаймы, зайцы, курицы и гоблины.',
        color: CONSTANTS.LOCATION_COLORS.plains,
        backgroundColor: '#ABEBC6',
        mobs: LOCATION_MOBS[CONSTANTS.LOCATIONS.PLAINS],
        hasOres: false,
        npcs: ['hunter_alice'],
        connections: [CONSTANTS.LOCATIONS.CITY, CONSTANTS.LOCATIONS.FOREST]
    },
    
    [CONSTANTS.LOCATIONS.FOREST]: {
        id: CONSTANTS.LOCATIONS.FOREST,
        name: 'Лес',
        description: 'Вторая боевая зона. Опасные волки, медведи, змеи и кабаны.',
        color: CONSTANTS.LOCATION_COLORS.forest,
        backgroundColor: '#239B56',
        mobs: LOCATION_MOBS[CONSTANTS.LOCATIONS.FOREST],
        hasOres: false,
        npcs: ['druid_marcus', 'forest_merchant'],
        connections: [CONSTANTS.LOCATIONS.PLAINS, CONSTANTS.LOCATIONS.CAVE]
    },
    
    [CONSTANTS.LOCATIONS.CAVE]: {
        id: CONSTANTS.LOCATIONS.CAVE,
        name: 'Пещера',
        description: 'Третья боевая зона с рудами. Опасные мобы и ценные ресурсы.',
        color: CONSTANTS.LOCATION_COLORS.cave,
        backgroundColor: '#515A5A',
        mobs: LOCATION_MOBS[CONSTANTS.LOCATIONS.CAVE],
        hasOres: true,
        ores: ['copper_ore', 'iron_ore', 'silver_ore', 'gold_ore'],
        oreSpawnRate: 0.3,
        npcs: ['miner_steve', 'cave_explorer'],
        connections: [CONSTANTS.LOCATIONS.FOREST]
    }
};

// Get location by ID
function getLocationById(id) {
    return LOCATIONS[id];
}

// Get accessible locations from current location
function getAccessibleLocations(currentLocationId) {
    const location = LOCATIONS[currentLocationId];
    if (!location) return [];
    return location.connections.map(id => LOCATIONS[id]);
}
