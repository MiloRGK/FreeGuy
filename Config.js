// Configuration System - Centralized settings for the AI civilization simulation
class Config {
    static initialize() {
        return {
            // Simulation Settings
            SIMULATION: {
                DEFAULT_SPEED: 2000,
                MAX_NPCS: 50,
                MAP_SIZE: 100,
                ENABLE_ADVANCED_AI: true,
                ENABLE_PERSONALITY_EVOLUTION: true,
                ENABLE_NARRATIVE_ENGINE: true,
                ENABLE_CULTURAL_TRANSMISSION: true,
                ENABLE_AGRICULTURE: true,
                ENABLE_POPULATION_DYNAMICS: true
            },

            // AI Service Settings
            AI: {
                REQUEST_TIMEOUT: 8000,
                MAX_TOKENS: 150,
                TEMPERATURE: 0.7,
                MIN_REQUEST_INTERVAL: 1000,
                CACHE_EXPIRY: 300000, // 5 minutes
                ENABLE_DECISION_CACHING: true,
                ENABLE_TIERED_AI: true,
                PRIMARY_MODEL: 'gpt-4o-mini'
            },

            // NPC Configuration
            NPC: {
                MAX_INVENTORY: 5,
                COMMUNICATION_RANGE: 3,
                MAX_EPISODIC_MEMORIES: 50,
                MEMORY_COMPRESSION_THRESHOLD: 30,
                PERSONALITY_EVOLUTION_THRESHOLD: 3,
                KNOWLEDGE_INHERITANCE_RATE: 0.3,
                CULTURAL_TRANSMISSION_RATE: 0.02,
                DEFAULT_STARTING_AGE: 20,
                CHILD_MATURITY_AGE: 16,
                MAX_CHILDREN_PER_FAMILY: 4
            },

            // Economic System Settings
            ECONOMICS: {
                TRADE_REPUTATION_DECAY: 0.01,
                SPECIALIZATION_THRESHOLD: 3,
                MARKET_KNOWLEDGE_DECAY: 0.05,
                VALUE_ADJUSTMENT_FACTOR: 0.2,
                TRADE_SATISFACTION_THRESHOLD: 0.6
            },

            // Social System Settings
            SOCIAL: {
                RELATIONSHIP_DECAY_RATE: 0.01,
                TRUST_BUILD_RATE: 0.1,
                REPUTATION_CHANGE_RATE: 0.05,
                LEADERSHIP_FOLLOWER_THRESHOLD: 3,
                ROMANCE_COMPATIBILITY_THRESHOLD: 0.5,
                FAMILY_BOND_STRENGTH: 0.8
            },

            // Knowledge System Settings
            KNOWLEDGE: {
                RELEVANCE_DECAY_RATE: 0.05,
                EXPERIMENT_SUCCESS_THRESHOLD: 2,
                TECHNIQUE_MASTERY_THRESHOLD: 5,
                KNOWLEDGE_SHARING_RANGE: 5,
                INHERITANCE_SUCCESS_RATE: 0.5
            },

            // Environmental Settings
            ENVIRONMENT: {
                RESOURCE_REGENERATION_RATE: 0.1,
                SEASONAL_CHANGE_INTERVAL: 864000000, // 10 days in milliseconds
                ENVIRONMENTAL_PRESSURE_THRESHOLD: 0.7,
                CLIMATE_VARIABILITY: 0.3,
                RESOURCE_SCARCITY_THRESHOLD: 0.2
            },

            // Population Dynamics
            POPULATION: {
                CARRYING_CAPACITY_BASE: 10,
                AGRICULTURE_MULTIPLIER: 2.0,
                TECHNOLOGY_MULTIPLIER: 1.5,
                GROWTH_RATE_MAX: 0.1,
                MIGRATION_PRESSURE_THRESHOLD: 1.2,
                COMMUNITY_FISSION_THRESHOLD: 2.0,
                SETTLER_ATTRACTION_RATE: 0.02
            },

            // Agriculture Settings
            AGRICULTURE: {
                DISCOVERY_BASE_CHANCE: 0.1,
                INTELLIGENCE_BONUS: 0.05,
                GROWTH_INTERVAL: 30000, // 30 seconds per stage
                MAX_GROWTH_STAGES: 3,
                BASE_YIELD: 3,
                TENDING_BONUS: 0.5,
                HARVEST_EXPERIENCE: 10
            },

            // Narrative Engine Settings
            NARRATIVE: {
                STORY_ARC_LIMIT: 10,
                SIGNIFICANT_EVENT_LIMIT: 200,
                CULTURAL_NARRATIVE_THRESHOLD: 0.6,
                MYTH_GENERATION_INTERVAL: 300000, // 5 minutes
                DOCUMENTARY_INTERVAL: 600000, // 10 minutes
                CHRONICLER_SOCIAL_THRESHOLD: 60
            },

            // Performance Settings
            PERFORMANCE: {
                UI_UPDATE_INTERVAL: 500,
                CACHE_CLEANUP_INTERVAL: 600000, // 10 minutes
                GARBAGE_COLLECTION_INTERVAL: 300000, // 5 minutes
                MAX_CACHED_DECISIONS: 100,
                MEMORY_MONITORING: true,
                PERFORMANCE_LOGGING: false
            },

            // Visual Settings
            VISUAL: {
                NPC_SIZE: 8,
                NPC_OUTLINE_WIDTH: 2,
                GRID_OPACITY: 0.1,
                HIGHLIGHT_OPACITY: 0.3,
                ANIMATION_SPEED: 1.0,
                SHOW_PATHS: false,
                SHOW_RELATIONSHIPS: false,
                SHOW_KNOWLEDGE_NETWORKS: false
            },

            // Debug Settings
            DEBUG: {
                ENABLE_CONSOLE_LOGGING: true,
                LOG_AI_DECISIONS: true,
                LOG_PERSONALITY_EVOLUTION: true,
                LOG_CULTURAL_TRANSMISSION: true,
                LOG_POPULATION_DYNAMICS: true,
                LOG_NARRATIVE_EVENTS: true,
                SHOW_PERFORMANCE_STATS: false,
                ENABLE_DEV_TOOLS: false
            }
        };
    }

    // Get a configuration value with dot notation
    static get(path, defaultValue = null) {
        if (!Config._config) {
            Config._config = Config.initialize();
        }

        const keys = path.split('.');
        let current = Config._config;

        for (const key of keys) {
            if (current && typeof current === 'object' && key in current) {
                current = current[key];
            } else {
                return defaultValue;
            }
        }

        return current;
    }

    // Set a configuration value with dot notation
    static set(path, value) {
        if (!Config._config) {
            Config._config = Config.initialize();
        }

        const keys = path.split('.');
        let current = Config._config;

        for (let i = 0; i < keys.length - 1; i++) {
            const key = keys[i];
            if (!(key in current) || typeof current[key] !== 'object') {
                current[key] = {};
            }
            current = current[key];
        }

        current[keys[keys.length - 1]] = value;
    }

    // Load configuration from localStorage
    static loadFromStorage() {
        try {
            const saved = localStorage.getItem('ai_civilization_config');
            if (saved) {
                const savedConfig = JSON.parse(saved);
                Config._config = Config.mergeConfigs(Config.initialize(), savedConfig);
                console.log('[CONFIG] Configuration loaded from localStorage');
                return true;
            }
        } catch (error) {
            console.warn('[CONFIG] Failed to load configuration from localStorage:', error);
        }
        
        Config._config = Config.initialize();
        return false;
    }

    // Save configuration to localStorage
    static saveToStorage() {
        try {
            localStorage.setItem('ai_civilization_config', JSON.stringify(Config._config));
            console.log('[CONFIG] Configuration saved to localStorage');
            return true;
        } catch (error) {
            console.warn('[CONFIG] Failed to save configuration to localStorage:', error);
            return false;
        }
    }

    // Merge two configuration objects
    static mergeConfigs(base, override) {
        const result = { ...base };
        
        for (const key in override) {
            if (typeof override[key] === 'object' && !Array.isArray(override[key])) {
                result[key] = Config.mergeConfigs(base[key] || {}, override[key]);
            } else {
                result[key] = override[key];
            }
        }
        
        return result;
    }

    // Reset configuration to defaults
    static resetToDefaults() {
        Config._config = Config.initialize();
        Config.saveToStorage();
        console.log('[CONFIG] Configuration reset to defaults');
    }

    // Get all configuration as a flat object for debugging
    static getAllFlat() {
        const flatten = (obj, prefix = '') => {
            let result = {};
            for (const key in obj) {
                const newKey = prefix ? `${prefix}.${key}` : key;
                if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
                    Object.assign(result, flatten(obj[key], newKey));
                } else {
                    result[newKey] = obj[key];
                }
            }
            return result;
        };

        return flatten(Config._config || Config.initialize());
    }

    // Validate configuration values
    static validate() {
        const errors = [];
        const config = Config._config || Config.initialize();

        // Validate critical settings
        if (config.AI.REQUEST_TIMEOUT < 1000) {
            errors.push('AI.REQUEST_TIMEOUT must be at least 1000ms');
        }

        if (config.NPC.MAX_INVENTORY < 1) {
            errors.push('NPC.MAX_INVENTORY must be at least 1');
        }

        if (config.SIMULATION.MAP_SIZE < 10) {
            errors.push('SIMULATION.MAP_SIZE must be at least 10');
        }

        if (config.POPULATION.CARRYING_CAPACITY_BASE < 2) {
            errors.push('POPULATION.CARRYING_CAPACITY_BASE must be at least 2');
        }

        if (errors.length > 0) {
            console.warn('[CONFIG] Configuration validation errors:', errors);
            return false;
        }

        console.log('[CONFIG] Configuration validation passed');
        return true;
    }

    // Create a configuration backup
    static createBackup() {
        const backup = {
            config: JSON.parse(JSON.stringify(Config._config)),
            timestamp: Date.now(),
            version: '1.0'
        };

        localStorage.setItem('ai_civilization_config_backup', JSON.stringify(backup));
        console.log('[CONFIG] Configuration backup created');
        return backup;
    }

    // Restore from backup
    static restoreFromBackup() {
        try {
            const backup = localStorage.getItem('ai_civilization_config_backup');
            if (backup) {
                const backupData = JSON.parse(backup);
                Config._config = backupData.config;
                Config.saveToStorage();
                console.log('[CONFIG] Configuration restored from backup');
                return true;
            }
        } catch (error) {
            console.warn('[CONFIG] Failed to restore from backup:', error);
        }
        return false;
    }

    // Export configuration as JSON
    static exportConfig() {
        return JSON.stringify(Config._config || Config.initialize(), null, 2);
    }

    // Import configuration from JSON
    static importConfig(jsonString) {
        try {
            const imported = JSON.parse(jsonString);
            Config._config = Config.mergeConfigs(Config.initialize(), imported);
            
            if (Config.validate()) {
                Config.saveToStorage();
                console.log('[CONFIG] Configuration imported successfully');
                return true;
            } else {
                console.warn('[CONFIG] Imported configuration failed validation');
                return false;
            }
        } catch (error) {
            console.warn('[CONFIG] Failed to import configuration:', error);
            return false;
        }
    }

    // Get configuration categories for UI
    static getCategories() {
        const config = Config._config || Config.initialize();
        return Object.keys(config);
    }

    // Get settings for a specific category
    static getCategory(categoryName) {
        const config = Config._config || Config.initialize();
        return config[categoryName] || {};
    }

    // Update an entire category
    static setCategory(categoryName, categoryConfig) {
        if (!Config._config) {
            Config._config = Config.initialize();
        }

        Config._config[categoryName] = categoryConfig;
        Config.saveToStorage();
    }

    // Check if a feature is enabled
    static isFeatureEnabled(featurePath) {
        return Config.get(featurePath, false) === true;
    }

    // Enable or disable a feature
    static setFeatureEnabled(featurePath, enabled) {
        Config.set(featurePath, enabled);
        Config.saveToStorage();
    }

    // Get performance-optimized settings for different hardware tiers
    static getPerformancePreset(tier = 'medium') {
        const presets = {
            low: {
                'SIMULATION.MAX_NPCS': 10,
                'AI.CACHE_EXPIRY': 600000,
                'NPC.MAX_EPISODIC_MEMORIES': 20,
                'PERFORMANCE.UI_UPDATE_INTERVAL': 1000,
                'NARRATIVE.STORY_ARC_LIMIT': 5,
                'VISUAL.ANIMATION_SPEED': 0.5
            },
            medium: {
                'SIMULATION.MAX_NPCS': 25,
                'AI.CACHE_EXPIRY': 300000,
                'NPC.MAX_EPISODIC_MEMORIES': 50,
                'PERFORMANCE.UI_UPDATE_INTERVAL': 500,
                'NARRATIVE.STORY_ARC_LIMIT': 10,
                'VISUAL.ANIMATION_SPEED': 1.0
            },
            high: {
                'SIMULATION.MAX_NPCS': 50,
                'AI.CACHE_EXPIRY': 150000,
                'NPC.MAX_EPISODIC_MEMORIES': 100,
                'PERFORMANCE.UI_UPDATE_INTERVAL': 250,
                'NARRATIVE.STORY_ARC_LIMIT': 20,
                'VISUAL.ANIMATION_SPEED': 1.5
            }
        };

        return presets[tier] || presets.medium;
    }

    // Apply a performance preset
    static applyPerformancePreset(tier) {
        const preset = Config.getPerformancePreset(tier);
        
        for (const [path, value] of Object.entries(preset)) {
            Config.set(path, value);
        }
        
        Config.saveToStorage();
        console.log(`[CONFIG] Applied ${tier} performance preset`);
    }
}

// Initialize configuration on load
Config.loadFromStorage();