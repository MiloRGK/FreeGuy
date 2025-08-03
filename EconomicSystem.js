// Economic System - Manages NPC trade, specialization, and economic behavior
class EconomicSystem {
    constructor(npc) {
        this.npc = npc;
        this.tradeHistory = [];
        this.personalValueMap = new Map();
        this.tradingReputation = 0.5;
        this.economicRole = 'basic_survivor';
        this.specializations = [];
        this.marketKnowledge = new Map(); // Knowledge of what others value
        this.creditRelationships = new Map(); // Who owes what to whom
        this.tradingPreferences = this.initializeTradingPreferences();
        this.lastEconomicUpdate = Date.now();
    }

    // Initialize trading preferences based on personality
    initializeTradingPreferences() {
        return {
            riskTolerance: Math.random() * 0.5 + 0.25, // 0.25-0.75
            fairnessWeight: Math.random() * 0.5 + 0.5, // 0.5-1.0
            relationshipWeight: Math.random() * 0.6 + 0.4, // 0.4-1.0
            innovationTendency: this.npc.attributes.creativity / 100,
            negotiationStyle: this.determineNegotiationStyle()
        };
    }

    // Determine negotiation style based on personality
    determineNegotiationStyle() {
        const social = this.npc.attributes.social;
        const patience = this.npc.attributes.patience;

        if (social > 70 && patience > 70) return 'collaborative';
        if (social > 70 && patience < 50) return 'assertive';
        if (social < 50 && patience > 70) return 'analytical';
        return 'straightforward';
    }

    // Calculate personal value for an item
    calculatePersonalValue(item) {
        const baseValue = this.getBaseItemValue(item);
        let personalMultiplier = 1.0;

        // Adjust based on current needs
        if (item.type === 'berries' || item.type === 'herbs' || item.type === 'meat') {
            personalMultiplier += (100 - this.npc.needs.hunger) / 200; // More valuable when hungry
        }
        if (item.type === 'water') {
            personalMultiplier += (100 - this.npc.needs.thirst) / 200; // More valuable when thirsty
        }

        // Adjust based on specialization
        if (this.isSpecializedIn(item.type)) {
            personalMultiplier *= 0.8; // Less valuable if I can make it myself
        }

        // Adjust based on inventory surplus
        const currentCount = this.npc.inventory.filter(i => i.type === item.type).length;
        if (currentCount > 3) {
            personalMultiplier *= 0.7; // Less valuable if I have many
        }

        // Store personal value for future reference
        this.personalValueMap.set(item.type, baseValue * personalMultiplier);
        return baseValue * personalMultiplier;
    }

    // Get base item value (community standard)
    getBaseItemValue(item) {
        const baseValues = {
            'berries': 1.0,
            'herbs': 1.2,
            'meat': 2.0,
            'water': 1.5,
            'wood': 0.8,
            'stone': 0.9,
            'tools': 3.0,
            'crafted_items': 2.5
        };

        return baseValues[item.type] || 1.0;
    }

    // Check if NPC is specialized in producing this item type
    isSpecializedIn(itemType) {
        return this.specializations.some(spec => 
            spec.category === itemType || 
            spec.relatedItems.includes(itemType)
        );
    }

    // Evaluate trade proposal
    evaluateTradeProposal(offeredItems, requestedItems, otherNPC) {
        const offeredValue = offeredItems.reduce((sum, item) => 
            sum + this.calculatePersonalValue(item), 0);
        const requestedValue = requestedItems.reduce((sum, item) => 
            sum + this.calculatePersonalValue(item), 0);

        // Base trade value ratio
        let tradeRatio = offeredValue / requestedValue;

        // Adjust based on relationship
        const relationship = this.npc.socialSystems?.getRelationshipSummary(otherNPC.name);
        if (relationship && relationship.includes('friend')) {
            tradeRatio *= 1.2; // More favorable to friends
        } else if (relationship && relationship.includes('rival')) {
            tradeRatio *= 0.8; // Less favorable to rivals
        }

        // Adjust based on trading reputation
        const otherReputation = otherNPC.economics?.tradingReputation || 0.5;
        tradeRatio *= (0.8 + otherReputation * 0.4); // 0.8-1.2 multiplier

        // Adjust based on negotiation styles
        tradeRatio *= this.getNegotiationAdjustment(otherNPC);

        return {
            acceptable: tradeRatio >= 0.8, // Accept if getting at least 80% value
            ratio: tradeRatio,
            reasoning: this.generateTradeReasoning(tradeRatio, relationship)
        };
    }

    // Get negotiation adjustment based on styles
    getNegotiationAdjustment(otherNPC) {
        const myStyle = this.tradingPreferences.negotiationStyle;
        const theirStyle = otherNPC.economics?.tradingPreferences?.negotiationStyle || 'straightforward';

        if (myStyle === 'collaborative' && theirStyle === 'collaborative') {
            return 1.1; // Mutual benefit
        }
        if (myStyle === 'assertive' && theirStyle === 'analytical') {
            return 0.9; // Tension between styles
        }
        return 1.0; // Default, no adjustment
    }

    // Generate reasoning for trade decision
    generateTradeReasoning(ratio, relationship) {
        if (ratio >= 1.2) return "Excellent deal! I'm getting great value.";
        if (ratio >= 1.0) return "Fair trade, I'm happy with this exchange.";
        if (ratio >= 0.8) return "Acceptable deal, especially given our relationship.";
        return "This trade doesn't benefit me enough.";
    }

    // Execute trade and update economics
    executeTrade(offeredItems, requestedItems, otherNPC) {
        // Remove requested items from inventory
        requestedItems.forEach(item => {
            const inventoryIndex = this.npc.inventory.findIndex(i => 
                i.type === item.type && i.name === item.name);
            if (inventoryIndex !== -1) {
                this.npc.inventory.splice(inventoryIndex, 1);
            }
        });

        // Add offered items to inventory
        offeredItems.forEach(item => {
            this.npc.inventory.push(item);
        });

        // Record trade in history
        const trade = {
            partner: otherNPC.name,
            gave: requestedItems.map(i => i.type).join(', '),
            received: offeredItems.map(i => i.type).join(', '),
            timestamp: Date.now(),
            satisfaction: this.calculateTradeSatisfaction(offeredItems, requestedItems)
        };

        this.tradeHistory.push(trade);

        // Update trading reputation based on satisfaction
        if (trade.satisfaction > 0.8) {
            this.tradingReputation = Math.min(1.0, this.tradingReputation + 0.05);
        } else if (trade.satisfaction < 0.4) {
            this.tradingReputation = Math.max(0.1, this.tradingReputation - 0.03);
        }

        // Update market knowledge
        this.updateMarketKnowledge(otherNPC, offeredItems, requestedItems);

        // Limit trade history size
        if (this.tradeHistory.length > 20) {
            this.tradeHistory.splice(0, this.tradeHistory.length - 20);
        }

        console.log(`[TRADE] ${this.npc.name} traded ${trade.gave} for ${trade.received} with ${otherNPC.name}`);
        return trade;
    }

    // Calculate satisfaction with completed trade
    calculateTradeSatisfaction(received, given) {
        const receivedValue = received.reduce((sum, item) => 
            sum + this.calculatePersonalValue(item), 0);
        const givenValue = given.reduce((sum, item) => 
            sum + this.calculatePersonalValue(item), 0);

        return Math.min(1.0, receivedValue / givenValue);
    }

    // Update knowledge about what others value
    updateMarketKnowledge(otherNPC, theyOffered, theyRequested) {
        if (!this.marketKnowledge.has(otherNPC.name)) {
            this.marketKnowledge.set(otherNPC.name, {
                valuesHighly: [],
                willTrade: [],
                lastUpdate: Date.now()
            });
        }

        const knowledge = this.marketKnowledge.get(otherNPC.name);
        
        // What they were willing to trade suggests lower personal value
        theyOffered.forEach(item => {
            if (!knowledge.willTrade.includes(item.type)) {
                knowledge.willTrade.push(item.type);
            }
        });

        // What they requested suggests higher personal value
        theyRequested.forEach(item => {
            if (!knowledge.valuesHighly.includes(item.type)) {
                knowledge.valuesHighly.push(item.type);
            }
        });

        knowledge.lastUpdate = Date.now();
    }

    // Develop economic specialization based on activities
    updateSpecialization() {
        const activities = this.analyzeEconomicActivities();
        
        activities.forEach(activity => {
            const existing = this.specializations.find(s => s.category === activity.category);
            if (existing) {
                existing.proficiency += activity.frequency * 0.1;
                existing.lastActivity = Date.now();
            } else if (activity.frequency > 3) {
                this.specializations.push({
                    category: activity.category,
                    proficiency: activity.frequency * 0.1,
                    startedAt: Date.now(),
                    lastActivity: Date.now(),
                    relatedItems: this.getRelatedItems(activity.category)
                });
            }
        });

        // Decay unused specializations
        this.specializations.forEach(spec => {
            const daysSinceActivity = (Date.now() - spec.lastActivity) / (1000 * 60 * 60 * 24);
            if (daysSinceActivity > 7) {
                spec.proficiency = Math.max(0.1, spec.proficiency - 0.05);
            }
        });

        // Update economic role based on specializations
        this.updateEconomicRole();
    }

    // Analyze recent economic activities
    analyzeEconomicActivities() {
        const activities = new Map();
        
        // Analyze trade history
        this.tradeHistory.slice(-10).forEach(trade => {
            trade.received.split(', ').forEach(item => {
                const category = this.categorizeItem(item);
                activities.set(category, (activities.get(category) || 0) + 1);
            });
        });

        // Convert to array format
        return Array.from(activities.entries()).map(([category, frequency]) => ({
            category,
            frequency
        }));
    }

    // Categorize items for specialization tracking
    categorizeItem(itemType) {
        const categories = {
            'food_production': ['berries', 'herbs', 'meat'],
            'resource_gathering': ['wood', 'stone', 'water'],
            'tool_making': ['tools', 'crafted_items'],
            'construction': ['buildings', 'structures']
        };

        for (const [category, items] of Object.entries(categories)) {
            if (items.includes(itemType)) return category;
        }
        return 'general';
    }

    // Get items related to a specialization category
    getRelatedItems(category) {
        const relatedItems = {
            'food_production': ['berries', 'herbs', 'meat', 'seeds'],
            'resource_gathering': ['wood', 'stone', 'water', 'minerals'],
            'tool_making': ['tools', 'weapons', 'crafted_items'],
            'construction': ['buildings', 'structures', 'infrastructure']
        };

        return relatedItems[category] || [];
    }

    // Update economic role based on current activities
    updateEconomicRole() {
        if (this.tradeHistory.length > 10 && this.tradingReputation > 0.7) {
            this.economicRole = 'experienced_trader';
        } else if (this.specializations.length > 0) {
            const primarySpec = this.specializations.reduce((best, current) => 
                current.proficiency > (best?.proficiency || 0) ? current : best);
            this.economicRole = `${primarySpec.category}_specialist`;
        } else if (this.tradeHistory.length > 3) {
            this.economicRole = 'learning_trader';
        } else {
            this.economicRole = 'basic_survivor';
        }
    }

    // Get formatted economic context for AI prompts
    getFormattedEconomicContext() {
        const economic = {
            specializations: [],
            tradeHistory: [],
            valuations: [],
            economicRole: this.economicRole
        };

        // Format specializations
        if (this.specializations.length > 0) {
            this.specializations.slice(0, 3).forEach(spec => {
                const proficiency = Math.round(spec.proficiency * 100);
                economic.specializations.push(`${spec.category} (${proficiency}% proficiency)`);
            });
        }

        // Format recent trade history
        if (this.tradeHistory.length > 0) {
            this.tradeHistory.slice(-3).forEach(trade => {
                economic.tradeHistory.push(`Traded ${trade.gave} for ${trade.received} with ${trade.partner}`);
            });
        }

        // Format personal valuations for key items
        if (this.personalValueMap.size > 0) {
            Array.from(this.personalValueMap.entries()).slice(0, 3).forEach(([item, value]) => {
                const valueDesc = value > 1.5 ? 'highly valued' : value > 0.8 ? 'valued normally' : 'valued less';
                economic.valuations.push(`${item}: ${valueDesc}`);
            });
        }

        return economic;
    }

    // Calculate comparative advantage in different activities
    calculateComparativeAdvantage(allNPCs) {
        const advantages = [];

        this.specializations.forEach(spec => {
            // Compare proficiency with other NPCs
            const othersInField = allNPCs.filter(npc => 
                npc !== this.npc && 
                npc.economics?.specializations?.some(s => s.category === spec.category)
            );

            const averageOtherProficiency = othersInField.length > 0 ?
                othersInField.reduce((sum, npc) => {
                    const otherSpec = npc.economics.specializations.find(s => s.category === spec.category);
                    return sum + (otherSpec?.proficiency || 0);
                }, 0) / othersInField.length : 0;

            if (spec.proficiency > averageOtherProficiency) {
                advantages.push({
                    activity: spec.category,
                    advantage: spec.proficiency - averageOtherProficiency,
                    relativeSkill: spec.proficiency / Math.max(0.1, averageOtherProficiency)
                });
            }
        });

        return advantages.sort((a, b) => b.advantage - a.advantage);
    }

    // Get economic system statistics
    getEconomicStats() {
        return {
            tradingReputation: Math.round(this.tradingReputation * 100),
            totalTrades: this.tradeHistory.length,
            specializations: this.specializations.length,
            economicRole: this.economicRole,
            marketKnowledge: this.marketKnowledge.size,
            itemValues: this.personalValueMap.size
        };
    }
}