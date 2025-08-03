// Advanced AI Service - Tiered AI architecture with improved prompt engineering
class AdvancedAIService {
    constructor() {
        console.log('[Advanced AI] Initializing Advanced AI Service...');
        this.apiKey = this.loadApiKey();
        this.apiUrl = 'https://api.openai.com/v1/chat/completions';
        this.primaryModel = 'gpt-4o-mini';
        
        // Rate limiting
        this.lastRequest = 0;
        this.minRequestInterval = 1000;
        this.requestQueue = [];
        this.processing = false;
        
        // Decision caching - reduced expiry for more dynamic behavior
        this.decisionCache = new Map();
        this.cacheExpiry = 60000; // 1 minute for dynamic situations
        
        // Prompt templates
        this.promptTemplates = this.initializePromptTemplates();
        
        // Performance tracking
        this.performanceStats = {
            totalRequests: 0,
            cacheHits: 0,
            averageResponseTime: 0,
            errorRate: 0
        };
        
        console.log('[Advanced AI] Advanced AI Service initialized successfully');
    }

    loadApiKey() {
        let apiKey = localStorage.getItem('openai_api_key');
        if (!apiKey) {
            apiKey = prompt('Please enter your OpenAI API key (it will be stored locally):');
            if (apiKey) {
                localStorage.setItem('openai_api_key', apiKey);
            } else {
                console.warn('[Advanced AI] No API key provided. AI features will be disabled.');
                return null;
            }
        }
        return apiKey;
    }

    // Initialize specialized prompt templates
    initializePromptTemplates() {
        return {
            survival: {
                contextFilters: ['needs', 'health', 'immediate_environment', 'inventory'],
                maxTokens: 80,
                temperature: 0.3,
                systemPrompt: "You are focused on immediate survival. Prioritize life-threatening needs above all else."
            },
            creative: {
                contextFilters: ['knowledge', 'experiments', 'materials', 'personality'],
                maxTokens: 150,
                temperature: 0.9,
                systemPrompt: "You are innovative and experimental. Think creatively about possibilities."
            },
            social: {
                contextFilters: ['relationships', 'reputation', 'social_context', 'communication_history'],
                maxTokens: 120,
                temperature: 0.7,
                systemPrompt: "You are socially aware and relationship-focused. Consider social dynamics."
            },
            economic: {
                contextFilters: ['trade_history', 'specializations', 'market_knowledge', 'resources'],
                maxTokens: 100,
                temperature: 0.5,
                systemPrompt: "You are economically minded. Consider trade opportunities and resource efficiency."
            },
            leadership: {
                contextFilters: ['followers', 'community_status', 'reputation', 'group_dynamics'],
                maxTokens: 130,
                temperature: 0.6,
                systemPrompt: "You are a leader responsible for others. Consider the welfare of your community."
            }
        };
    }

    // Assess decision complexity to choose appropriate AI tier
    assessDecisionComplexity(npc, situation) {
        let complexity = 0;

        // Survival situations are often simple but urgent
        if (npc.needs.hunger < 20 || npc.needs.thirst < 20 || npc.health < 30) {
            return { tier: 'fast', urgency: 'critical', complexity: 'simple' };
        }

        // Social situations add complexity
        if (situation.involves_other_npcs) complexity += 2;

        // Novel situations require more thinking
        if (!npc.knowledge.experiments.has(situation.type)) complexity += 2;

        // Creative opportunities are complex
        if (situation.allows_experimentation) complexity += 1;

        // Leadership decisions affect others
        if (npc.socialSystems.leadership.followers.length > 0) complexity += 1;

        // Multiple options increase complexity
        if (situation.available_actions && situation.available_actions.length > 5) complexity += 1;

        if (complexity >= 4) {
            return { tier: 'full', urgency: 'normal', complexity: 'high' };
        } else if (complexity >= 2) {
            return { tier: 'standard', urgency: 'normal', complexity: 'medium' };
        } else {
            return { tier: 'lightweight', urgency: 'normal', complexity: 'low' };
        }
    }

    // Select appropriate prompt template based on situation
    selectPromptTemplate(npc, situation) {
        // Only prioritize survival in truly critical situations
        if (npc.needs.hunger < 15 || npc.needs.thirst < 15 || npc.health < 20) {
            return this.promptTemplates.survival;
        }

        // Leadership decisions for leaders
        if (npc.socialSystems.leadership.followers.length > 0) {
            return this.promptTemplates.leadership;
        }

        // Encourage experimentation if NPC has materials and moderate needs
        if (npc.inventory.length >= 2 && npc.needs.hunger > 40 && npc.needs.thirst > 40) {
            return this.promptTemplates.creative;
        }

        // Social interactions when other NPCs are around
        if (situation.involves_other_npcs || situation.type === 'social') {
            return this.promptTemplates.social;
        }

        // Economic activities for specialized NPCs
        if (npc.economics?.specializations?.length > 0 || situation.type === 'trade') {
            return this.promptTemplates.economic;
        }

        // Default to creative template to encourage innovation
        return this.promptTemplates.creative;
    }

    // Generate decision cache key - more context-aware to prevent inappropriate caching
    generateDecisionKey(npc, situation) {
        const keyData = {
            needs_detailed: this.getDetailedNeedsHash(npc.needs),
            personality_archetype: this.getPersonalityArchetype(npc),
            situation_type: situation.type || 'general',
            urgency_level: this.assessUrgencyLevel(npc),
            social_context: this.getSocialContextHash(npc, situation),
            recent_actions: this.getRecentActionsHash(npc),
            inventory_hash: this.getInventoryHash(npc.inventory),
            knowledge_context: this.getKnowledgeContextHash(npc),
            nearby_npcs: situation.nearby_npcs || [],
            available_resources: situation.available_resources || [],
            time_of_day: Math.floor(Date.now() / (1000 * 60 * 10)) // 10-minute windows
        };

        return JSON.stringify(keyData);
    }

    // Helper methods for context-aware caching
    getDetailedNeedsHash(needs) {
        return {
            hunger_tier: Math.floor(needs.hunger / 20),
            thirst_tier: Math.floor(needs.thirst / 20),
            health_tier: Math.floor(needs.health / 25)
        };
    }

    getSocialContextHash(npc, situation) {
        return {
            followers: npc.socialSystems?.leadership?.followers?.length || 0,
            nearby_relationships: situation.nearby_npcs?.length || 0,
            reputation_tier: Math.floor((npc.socialSystems?.reputation || 50) / 25)
        };
    }

    getRecentActionsHash(npc) {
        const recent = npc.recentActions || [];
        return recent.slice(-3).join(',');
    }

    getInventoryHash(inventory) {
        if (!inventory || inventory.length === 0) return 'empty';
        return inventory.map(item => item.type || item.name).sort().join(',');
    }

    getKnowledgeContextHash(npc) {
        const knowledge = npc.knowledge || {};
        return {
            experiments_count: (knowledge.experiments || []).length,
            techniques_count: (knowledge.techniques || []).length,
            recent_discoveries: knowledge.lastDiscovery || 'none'
        };
    }

    // Categorize needs for caching - more granular to reduce over-caching
    categorizeNeeds(needs) {
        if (needs.hunger < 20 || needs.thirst < 20) return 'critical';
        if (needs.hunger < 40 || needs.thirst < 40) return 'urgent';
        if (needs.hunger < 60 || needs.thirst < 60) return 'moderate';
        if (needs.hunger < 80 || needs.thirst < 80) return 'comfortable';
        return 'satisfied';
    }

    // Get personality archetype
    getPersonalityArchetype(npc) {
        const attrs = npc.attributes;
        
        if (attrs.creativity > 70 && attrs.curiosity > 70) return 'innovator';
        if (attrs.social > 70 && attrs.intelligence > 70) return 'leader';
        if (attrs.strength > 70 && attrs.dexterity > 70) return 'craftsperson';
        if (attrs.perception > 70 && attrs.patience > 70) return 'observer';
        if (attrs.intelligence > 70) return 'thinker';
        if (attrs.social > 70) return 'socializer';
        return 'balanced';
    }

    // Assess urgency level
    assessUrgencyLevel(npc) {
        if (npc.health < 20 || npc.needs.hunger < 15 || npc.needs.thirst < 15) return 'emergency';
        if (npc.health < 50 || npc.needs.hunger < 30 || npc.needs.thirst < 30) return 'urgent';
        return 'normal';
    }

    // Build integrated context across all systems
    buildRelevantContext(npc, situation, template) {
        const context = {};
        
        // Always include core context
        context.needs = this.formatNeeds(npc.needs);
        context.health = `${Math.round(npc.health)}/100`;
        context.inventory = npc.inventory.map(item => item.type || item.name).slice(0, 8);
        
        // Integrated knowledge context
        const knowledge = npc.knowledge ? npc.knowledge.getFormattedKnowledge() : {};
        context.knowledge = {
            experiments: knowledge.experiments || [],
            techniques: knowledge.techniques || [],
            recent_discoveries: knowledge.recentDiscoveries || [],
            failed_attempts: knowledge.failedAttempts || []
        };
        
        // Social integration with innovation potential
        const social = npc.socialSystems ? npc.socialSystems.getFormattedSocialContext() : {};
        context.social = {
            relationships: social.relationships || [],
            reputation: social.reputation || 'unknown',
            followers: npc.socialSystems?.leadership?.followers?.length || 0,
            trust_network: this.getTrustNetwork(npc),
            collaboration_opportunities: this.getCollaborationOpportunities(npc, situation)
        };
        
        // Economic context with innovation incentives
        const economic = npc.economics ? npc.economics.getFormattedEconomicContext() : {};
        context.economic = {
            role: economic.economicRole || 'none',
            specializations: economic.specializations || [],
            trade_network: economic.tradeHistory || [],
            innovation_value: this.assessInnovationValue(npc),
            market_needs: this.identifyMarketNeeds(npc)
        };
        
        // Community context for collective intelligence
        context.community = {
            population_knowledge: this.getCommunityKnowledgeLevel(),
            urgent_community_needs: this.getUrgentCommunityNeeds(),
            ongoing_projects: this.getOngoingProjects(npc),
            available_mentors: this.getAvailableMentors(npc),
            research_opportunities: this.getResearchOpportunities(npc)
        };
        
        // Recent context for adaptive behavior
        context.recent = {
            actions: npc.recentActions || [],
            thoughts: npc.recentThoughts || [],
            interactions: npc.recentInteractions || [],
            discoveries: npc.recentDiscoveries || []
        };

        return context;
    }

    // Format needs for context
    formatNeeds(needs) {
        return {
            hunger: `${Math.round(needs.hunger)}/100 (${this.getNeedDescription(needs.hunger)})`,
            thirst: `${Math.round(needs.thirst)}/100 (${this.getNeedDescription(needs.thirst)})`,
            shelter: `${Math.round(needs.shelter)}/100`,
            safety: `${Math.round(needs.safety)}/100`
        };
    }

    // Get need description
    getNeedDescription(level) {
        if (level > 70) return 'satisfied';
        if (level > 40) return 'moderate';
        if (level > 15) return 'urgent';
        return 'critical';
    }

    // Helper methods for enhanced context
    getTrustNetwork(npc) {
        if (!npc.socialSystems) return [];
        return npc.socialSystems.getHighTrustContacts ? npc.socialSystems.getHighTrustContacts() : [];
    }

    getCollaborationOpportunities(npc, situation) {
        return situation.nearby_npcs?.filter(otherNpc => 
            this.hasComplementarySkills(npc, otherNpc) || 
            this.hasSharedInterests(npc, otherNpc)
        ) || [];
    }

    hasComplementarySkills(npc1, npc2) {
        const skills1 = npc1.economics?.specializations || [];
        const skills2 = npc2.economics?.specializations || [];
        return skills1.some(skill => !skills2.includes(skill)) && skills2.length > 0;
    }

    hasSharedInterests(npc1, npc2) {
        const experiments1 = npc1.knowledge?.experiments || [];
        const experiments2 = npc2.knowledge?.experiments || [];
        return experiments1.some(exp => experiments2.includes(exp));
    }

    assessInnovationValue(npc) {
        const knowledge = npc.knowledge || {};
        const discoveries = (knowledge.experiments || []).length;
        const techniques = (knowledge.techniques || []).length;
        return discoveries * 2 + techniques * 3; // Techniques worth more
    }

    identifyMarketNeeds(npc) {
        // Simple implementation - could be enhanced with real market analysis
        return ['tools', 'shelter', 'food_processing', 'storage'];
    }

    getCommunityKnowledgeLevel() {
        // Would need access to all NPCs - simplified for now
        return 'developing';
    }

    getUrgentCommunityNeeds() {
        return ['basic_tools', 'food_preservation', 'shelter_construction'];
    }

    getOngoingProjects(npc) {
        return npc.persistentProjects || [];
    }

    getAvailableMentors(npc) {
        return []; // Would scan for NPCs with relevant expertise
    }

    getResearchOpportunities(npc) {
        const opportunities = [];
        if (npc.inventory.length >= 2) opportunities.push('material_combination');
        if (npc.needs.hunger < 60) opportunities.push('food_innovation');
        if (npc.needs.shelter < 70) opportunities.push('shelter_improvement');
        return opportunities;
    }

    // Innovation Discovery System - enables NPCs to invent from zero knowledge
    async generateInnovativeAction(npc, context) {
        if (!this.apiKey) return null;

        const inventionPrompt = this.buildInventionPrompt(npc, context);
        
        try {
            const messages = [{
                role: 'system',
                content: `You are ${npc.name}, a primitive human discovering things for the first time. You start with ZERO knowledge about tools, buildings, or complex systems. Everything must be invented through observation, necessity, and experimentation. Be creative but realistic about what a person could discover with available materials.`
            }, {
                role: 'user',
                content: inventionPrompt
            }];

            const response = await this.makeRequest(messages, 0.9, 100);
            return this.parseInnovativeResponse(response, npc);
        } catch (error) {
            console.log('[Advanced AI] Innovation generation failed:', error);
            return null;
        }
    }

    buildInventionPrompt(npc, context) {
        const urgentNeeds = this.identifyUrgentNeeds(npc);
        const availableMaterials = npc.inventory.map(item => item.type || item.name);
        const environmentalResources = this.identifyEnvironmentalResources(npc);
        const previousFailures = this.getRecentFailures(npc);
        
        return `Current situation requiring innovation:
- Urgent needs: ${urgentNeeds.join(', ')}
- Materials in hands: ${availableMaterials.join(', ') || 'empty hands'}
- Environmental resources: ${environmentalResources.join(', ')}
- Recent failed attempts: ${previousFailures.join(', ') || 'none'}
- Health: ${Math.round(npc.health)}/100
- Hunger: ${Math.round(npc.needs.hunger)}/100
- Thirst: ${Math.round(npc.needs.thirst)}/100

Examples of primitive innovations you might discover:
- Sharp stone for cutting (if rocks available)
- Stick combinations for leverage or reach
- Shelter from branches and leaves
- Food preservation through drying
- Water collection methods
- Simple tools from combining materials
- Basic storage containers
- Fire creation techniques

What specific innovation could you attempt right now with your available materials? Focus on solving your most urgent need. Describe what you would try and why it might work.`;
    }

    identifyUrgentNeeds(npc) {
        const needs = [];
        if (npc.needs.hunger < 40) needs.push('food_acquisition');
        if (npc.needs.thirst < 40) needs.push('water_access');
        if (npc.needs.shelter < 50) needs.push('shelter_construction');
        if (npc.needs.safety < 50) needs.push('protection_tools');
        if (npc.inventory.length === 0) needs.push('basic_tools');
        if (npc.health < 60) needs.push('healing_methods');
        return needs;
    }

    identifyEnvironmentalResources(npc) {
        // This would analyze the actual world state around the NPC
        // For now, return common primitive resources
        return ['rocks', 'sticks', 'leaves', 'plants', 'clay', 'water_sources'];
    }

    getRecentFailures(npc) {
        const knowledge = npc.knowledge || {};
        return knowledge.failedAttempts || [];
    }

    parseInnovativeResponse(response, npc) {
        // Extract the innovation type and method from AI response
        const innovation = {
            type: this.extractInnovationType(response),
            method: response,
            materials_needed: this.extractMaterialsNeeded(response),
            difficulty: this.assessInnovationDifficulty(response),
            potential_results: this.predictInnovationResults(response),
            discovered_by: npc.name,
            discovery_time: Date.now()
        };

        return {
            action: 'attempt_innovation',
            innovation: innovation,
            reasoning: `Attempting to discover: ${innovation.type}`,
            aiGenerated: true,
            tier: 'innovative'
        };
    }

    extractInnovationType(response) {
        const lowerResponse = response.toLowerCase();
        
        // Tool innovations
        if (lowerResponse.includes('sharp') || lowerResponse.includes('cutting') || lowerResponse.includes('knife')) return 'cutting_tool';
        if (lowerResponse.includes('hammer') || lowerResponse.includes('pound') || lowerResponse.includes('smash')) return 'hammering_tool';
        if (lowerResponse.includes('lever') || lowerResponse.includes('pry')) return 'leverage_tool';
        if (lowerResponse.includes('container') || lowerResponse.includes('bowl') || lowerResponse.includes('basket')) return 'storage_container';
        
        // Shelter innovations
        if (lowerResponse.includes('shelter') || lowerResponse.includes('roof') || lowerResponse.includes('lean-to')) return 'basic_shelter';
        if (lowerResponse.includes('wall') || lowerResponse.includes('barrier')) return 'defensive_structure';
        
        // Food/survival innovations
        if (lowerResponse.includes('fire') || lowerResponse.includes('spark') || lowerResponse.includes('kindle')) return 'fire_creation';
        if (lowerResponse.includes('trap') || lowerResponse.includes('snare')) return 'hunting_tool';
        if (lowerResponse.includes('dry') || lowerResponse.includes('preserve') || lowerResponse.includes('store food')) return 'food_preservation';
        
        // Water innovations
        if (lowerResponse.includes('collect water') || lowerResponse.includes('rain') || lowerResponse.includes('dew')) return 'water_collection';
        if (lowerResponse.includes('filter') || lowerResponse.includes('clean water')) return 'water_purification';
        
        return 'experimental_technique';
    }

    extractMaterialsNeeded(response) {
        const materials = [];
        const lowerResponse = response.toLowerCase();
        
        if (lowerResponse.includes('rock') || lowerResponse.includes('stone')) materials.push('rock');
        if (lowerResponse.includes('stick') || lowerResponse.includes('branch')) materials.push('stick');
        if (lowerResponse.includes('leaf') || lowerResponse.includes('leaves')) materials.push('leaves');
        if (lowerResponse.includes('vine') || lowerResponse.includes('rope')) materials.push('vine');
        if (lowerResponse.includes('clay') || lowerResponse.includes('mud')) materials.push('clay');
        
        return materials;
    }

    assessInnovationDifficulty(response) {
        const lowerResponse = response.toLowerCase();
        
        if (lowerResponse.includes('simple') || lowerResponse.includes('easy') || lowerResponse.includes('basic')) return 'easy';
        if (lowerResponse.includes('complex') || lowerResponse.includes('difficult') || lowerResponse.includes('challenging')) return 'hard';
        
        return 'medium';
    }

    predictInnovationResults(response) {
        const results = [];
        const lowerResponse = response.toLowerCase();
        
        if (lowerResponse.includes('cut') || lowerResponse.includes('sharp')) results.push('cutting_ability');
        if (lowerResponse.includes('shelter') || lowerResponse.includes('protect')) results.push('protection_from_elements');
        if (lowerResponse.includes('fire') || lowerResponse.includes('warm')) results.push('heat_and_light');
        if (lowerResponse.includes('food') || lowerResponse.includes('hunt')) results.push('food_acquisition');
        if (lowerResponse.includes('water') || lowerResponse.includes('drink')) results.push('water_access');
        if (lowerResponse.includes('store') || lowerResponse.includes('carry')) results.push('storage_capacity');
        
        return results;
    }

    assessInnovationOpportunity(npc) {
        let score = 0;
        
        // High urgency needs drive innovation
        if (npc.needs.hunger < 50) score += 2;
        if (npc.needs.thirst < 50) score += 2;
        if (npc.needs.shelter < 60) score += 1;
        
        // Available materials enable experimentation
        if (npc.inventory.length >= 2) score += 3;
        if (npc.inventory.length >= 4) score += 2;
        
        // Personality traits affect innovation drive
        if (npc.attributes.creativity > 70) score += 2;
        if (npc.attributes.curiosity > 70) score += 2;
        if (npc.attributes.intelligence > 70) score += 1;
        
        // Previous failures should encourage new approaches
        const failures = this.getRecentFailures(npc);
        if (failures.length > 0) score += 1;
        
        return score >= 5 ? 'high' : score >= 3 ? 'medium' : 'low';
    }

    assessCollaborationPotential(npc, worldState) {
        // Check for nearby NPCs with complementary skills
        const nearbyNPCs = this.checkForNearbyNPCs(npc, worldState);
        if (!nearbyNPCs || nearbyNPCs.length === 0) return 'none';
        
        // Look for collaboration opportunities
        let score = 0;
        for (const otherNPC of nearbyNPCs) {
            if (this.hasComplementarySkills(npc, otherNPC)) score += 2;
            if (this.hasSharedInterests(npc, otherNPC)) score += 1;
            if (this.hasTrustRelationship(npc, otherNPC)) score += 1;
        }
        
        return score >= 4 ? 'high' : score >= 2 ? 'medium' : 'low';
    }

    hasTrustRelationship(npc1, npc2) {
        // Check if NPCs have established trust
        const relationships = npc1.socialSystems?.relationships || {};
        const relationship = relationships[npc2.name];
        return relationship && (relationship.trust > 0.6 || relationship.includes('friend'));
    }

    // Main decision-making method with tiered approach
    async makeNPCDecision(npc, worldState, availableActions) {
        console.log(`[Advanced AI] makeNPCDecision called for ${npc.name}`);
        
        const situation = {
            type: this.determineSituationType(npc, worldState),
            available_actions: availableActions,
            involves_other_npcs: this.checkForNearbyNPCs(npc, worldState),
            allows_experimentation: availableActions.includes('experiment'),
            affects_community: npc.socialSystems.leadership.followers.length > 0,
            innovation_opportunity: this.assessInnovationOpportunity(npc),
            collaboration_potential: this.assessCollaborationPotential(npc, worldState)
        };

        const complexity = this.assessDecisionComplexity(npc, situation);
        console.log(`[Advanced AI] Decision complexity for ${npc.name}: ${complexity.tier} (${complexity.complexity})`);

        // Try cache first for non-critical situations
        if (complexity.urgency !== 'critical') {
            const cacheKey = this.generateDecisionKey(npc, situation);
            const cached = this.getCachedDecision(cacheKey);
            if (cached && availableActions.includes(cached.action)) {
                this.performanceStats.cacheHits++;
                console.log(`[Advanced AI] Using cached decision for ${npc.name}: ${cached.action}`);
                return cached;
            }
        }

        // Check for innovation opportunities first (unless critical survival situation)
        if (complexity.urgency !== 'critical' && situation.innovation_opportunity === 'high') {
            const innovationDecision = await this.generateInnovativeAction(npc, this.buildRelevantContext(npc, situation, this.promptTemplates.creative));
            if (innovationDecision) {
                console.log(`[Advanced AI] ${npc.name} choosing innovation: ${innovationDecision.innovation.type}`);
                return innovationDecision;
            }
        }

        // Check for collaboration opportunities when social needs are met
        if (complexity.urgency !== 'critical' && situation.collaboration_potential !== 'none' && 
            npc.needs.hunger > 40 && npc.needs.thirst > 40) {
            const collaborationDecision = await this.generateCollaborativeAction(npc, situation);
            if (collaborationDecision && Math.random() < 0.4) { // 40% chance to prioritize collaboration
                console.log(`[Advanced AI] ${npc.name} choosing collaboration: ${collaborationDecision.collaboration_type}`);
                return collaborationDecision;
            }
        }

        // Route to appropriate decision tier
        let decision;
        try {
            switch (complexity.tier) {
                case 'fast':
                    decision = this.makeFastHeuristicDecision(npc, situation, availableActions);
                    break;
                case 'lightweight':
                    decision = await this.makeLightweightAIDecision(npc, situation, availableActions);
                    break;
                case 'standard':
                    decision = await this.makeStandardAIDecision(npc, situation, availableActions);
                    break;
                case 'full':
                    decision = await this.makeFullAIDecision(npc, situation, availableActions);
                    break;
                default:
                    decision = await this.makeStandardAIDecision(npc, situation, availableActions);
            }

            // Cache the decision if appropriate
            if (complexity.urgency !== 'critical' && decision) {
                const cacheKey = this.generateDecisionKey(npc, situation);
                this.cacheDecision(cacheKey, decision);
            }

            this.performanceStats.totalRequests++;
            return decision;

        } catch (error) {
            console.log(`[Advanced AI] AI decision failed for ${npc.name}:`, error);
            return this.fallbackDecision(npc, availableActions);
        }
    }

    // Fast heuristic decisions for critical situations
    makeFastHeuristicDecision(npc, situation, availableActions) {
        console.log(`[Advanced AI] Using fast heuristic decision for ${npc.name}`);

        // Critical survival priorities
        if (npc.needs.thirst < 20 && availableActions.includes('consume_water')) {
            return { action: 'consume_water', reasoning: 'Critical thirst - consuming water immediately', tier: 'fast' };
        }
        if (npc.needs.thirst < 20 && availableActions.includes('seek_water')) {
            return { action: 'seek_water', reasoning: 'Critical thirst - seeking water immediately', tier: 'fast' };
        }
        if (npc.needs.hunger < 20 && availableActions.includes('consume_food')) {
            return { action: 'consume_food', reasoning: 'Critical hunger - consuming food immediately', tier: 'fast' };
        }
        if (npc.needs.hunger < 20 && availableActions.includes('seek_food')) {
            return { action: 'seek_food', reasoning: 'Critical hunger - seeking food immediately', tier: 'fast' };
        }
        if (npc.health < 30 && availableActions.includes('rest')) {
            return { action: 'rest', reasoning: 'Critical health - resting to recover', tier: 'fast' };
        }

        // Default to first available action
        return { 
            action: availableActions[0] || 'idle', 
            reasoning: 'Emergency fallback decision', 
            tier: 'fast' 
        };
    }

    // Lightweight AI decisions for simple situations
    async makeLightweightAIDecision(npc, situation, availableActions) {
        const template = this.selectPromptTemplate(npc, situation);
        const context = this.buildRelevantContext(npc, situation, template);

        const prompt = `${template.systemPrompt}

You are ${npc.name}. Current situation:
${JSON.stringify(context, null, 2)}

Available actions: ${availableActions.join(', ')}

Choose the best action and give a brief reason (one sentence).`;

        const response = await this.makeRequest([{
            role: 'user',
            content: prompt
        }], template.temperature, template.maxTokens);

        return this.parseNPCResponse(response, availableActions, 'lightweight');
    }

    // Standard AI decisions for medium complexity
    async makeStandardAIDecision(npc, situation, availableActions) {
        const template = this.selectPromptTemplate(npc, situation);
        const context = this.buildRelevantContext(npc, situation, template);

        const messages = [
            {
                role: 'system',
                content: `${template.systemPrompt} You are ${npc.name}, a unique individual with your own personality and experiences.`
            },
            {
                role: 'user',
                content: `Current situation:
${JSON.stringify(context, null, 2)}

Available actions: ${availableActions.join(', ')}

Consider your personality, needs, relationships, and knowledge. What do you decide to do and why?`
            }
        ];

        const response = await this.makeRequest(messages, template.temperature, template.maxTokens);
        return this.parseNPCResponse(response, availableActions, 'standard');
    }

    // Full AI decisions for complex situations
    async makeFullAIDecision(npc, situation, availableActions) {
        // Use the existing comprehensive prompt from the original AI service
        const knowledge = npc.knowledge.getFormattedKnowledge(situation.type);
        const social = npc.socialSystems.getFormattedSocialContext();
        const economic = npc.economics.getFormattedEconomicContext();
        const lifecycle = this.formatLifecycleContext(npc);

        const messages = [
            {
                role: "system",
                content: `You are ${npc.name}, a primitive human in an evolving world. You have these attributes:
                - Intelligence: ${npc.attributes.intelligence}/100 (affects learning and problem-solving)
                - Creativity: ${npc.attributes.creativity}/100 (affects innovation and experimentation)
                - Strength: ${npc.attributes.strength}/100 (affects physical tasks)
                - Dexterity: ${npc.attributes.dexterity}/100 (affects tool use and crafting)
                - Perception: ${npc.attributes.perception}/100 (affects noticing things)
                - Social: ${npc.attributes.social}/100 (affects communication)
                - Patience: ${npc.attributes.patience}/100 (affects trial-and-error tolerance)
                - Curiosity: ${npc.attributes.curiosity}/100 (affects exploration drive)

                Your current needs (lower numbers = more desperate):
                - Hunger: ${Math.round(npc.needs.hunger)}/100 (${this.getNeedDescription(npc.needs.hunger)})
                - Thirst: ${Math.round(npc.needs.thirst)}/100 (${this.getNeedDescription(npc.needs.thirst)})
                - Shelter: ${Math.round(npc.needs.shelter)}/100
                - Safety: ${Math.round(npc.needs.safety)}/100

                Health: ${Math.round(npc.health)}/100

                Your accumulated knowledge and experience:
                ${knowledge.experiments.length > 0 ? `- Experiments tried: ${knowledge.experiments.join(', ')}` : '- Experiments: None yet'}
                ${knowledge.techniques.length > 0 ? `- Techniques learned: ${knowledge.techniques.join(', ')}` : '- Techniques: None discovered yet'}
                ${knowledge.resources.length > 0 ? `- Resource knowledge: ${knowledge.resources.join(', ')}` : '- Resource knowledge: Limited'}

                Your social life and relationships:
                ${social.family.length > 0 ? `- Family: ${social.family.join(', ')}` : '- Family: None'}
                ${social.relationships.length > 0 ? `- Close relationships: ${social.relationships.join(', ')}` : '- Close relationships: None yet'}
                - Reputation: ${social.reputation}

                Your economic role and experience:
                - Economic role: ${economic.economicRole}
                ${economic.specializations.length > 0 ? `- Specializations: ${economic.specializations.join(', ')}` : '- Specializations: None yet'}

                You think and act like a real person with your unique personality. Be creative, make mistakes, learn from experience, and evolve naturally.`
            },
            {
                role: "user",
                content: `Current situation:
                Location: (${npc.x}, ${npc.y})
                Inventory: ${npc.inventory.map(item => item.type || item.name).join(', ') || 'empty hands'}
                
                Available actions: ${availableActions.join(', ')}
                
                Consider your full context, personality, relationships, and goals. What do you decide to do and why? Keep response under 100 words.`
            }
        ];

        const response = await this.makeRequest(messages, 0.8, 150);
        return this.parseNPCResponse(response, availableActions, 'full');
    }

    // Format lifecycle context
    formatLifecycleContext(npc) {
        const age = npc.lifecycle?.age || 25;
        let stage = 'young adult';
        
        if (age < 25) stage = 'young adult';
        else if (age < 40) stage = 'adult';
        else if (age < 55) stage = 'mature adult';
        else stage = 'elder';

        return {
            stage: stage,
            age: age
        };
    }

    // Determine situation type - enhanced to encourage diverse activities
    determineSituationType(npc, worldState) {
        // Only survival if truly critical
        if (npc.needs.hunger < 20 || npc.needs.thirst < 20) return 'survival';
        
        // Leadership for those with followers
        if (npc.socialSystems?.leadership?.followers?.length > 0) return 'leadership';
        
        // Creative/innovation for those with materials and moderate needs
        if (npc.inventory.length >= 2 && npc.needs.hunger > 40 && npc.needs.thirst > 40) return 'creative';
        
        // Social when other NPCs are nearby
        if (worldState && this.checkForNearbyNPCs(npc, worldState)) return 'social';
        
        // Economic for those with specializations or trade opportunities
        if (npc.economics?.specializations?.length > 0) return 'economic';
        
        // Exploration as last resort, not first choice
        return 'development';
    }

    // Check for nearby NPCs
    checkForNearbyNPCs(npc, worldState) {
        // This would be implemented based on world state structure
        return false; // Simplified for now
    }

    // Cache management
    getCachedDecision(key) {
        const cached = this.decisionCache.get(key);
        if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
            return cached.decision;
        }
        this.decisionCache.delete(key);
        return null;
    }

    cacheDecision(key, decision) {
        this.decisionCache.set(key, {
            decision: decision,
            timestamp: Date.now()
        });

        // Limit cache size
        if (this.decisionCache.size > 100) {
            const oldestKey = this.decisionCache.keys().next().value;
            this.decisionCache.delete(oldestKey);
        }
    }

    // Enhanced response parsing
    parseNPCResponse(response, availableActions, tier) {
        const lowerResponse = response.toLowerCase();
        
        // Enhanced action priority mapping including new actions
        const actionPriority = {
            'consume_water': ['consume_water', 'drink water', 'drink', 'consume water'],
            'consume_food': ['consume_food', 'eat food', 'eat', 'consume food'],
            'seek_water': ['seek_water', 'find water', 'look for water', 'search for water'],
            'seek_food': ['seek_food', 'find food', 'look for food', 'search for food'],
            'experiment': ['experiment', 'try combining', 'test materials', 'innovate'],
            'attempt_innovation': ['attempt_innovation', 'try to invent', 'create new', 'discover', 'innovate'],
            'collaborate': ['collaborate', 'work together', 'team up', 'share knowledge', 'teach', 'learn from'],
            'socialize': ['socialize', 'talk to', 'interact with', 'converse'],
            'trade': ['trade', 'exchange', 'barter'],
            'build_shelter': ['build shelter', 'construct', 'build', 'create shelter'],
            'craft_tool': ['craft tool', 'make tool', 'create tool', 'fashion tool'],
            'explore': ['explore', 'wander', 'search around', 'investigate'],
            'rest': ['rest', 'sleep', 'recover']
        };
        
        // Find the best matching action
        let bestMatch = null;
        let bestScore = 0;
        
        for (const action of availableActions) {
            const patterns = actionPriority[action] || [action];
            
            for (const pattern of patterns) {
                if (lowerResponse.includes(pattern)) {
                    const score = pattern.length;
                    if (score > bestScore) {
                        bestScore = score;
                        bestMatch = action;
                    }
                }
            }
        }
        
        return {
            action: bestMatch || availableActions[0] || 'idle',
            reasoning: response,
            aiGenerated: true,
            tier: tier
        };
    }

    // Fallback decision for errors
    fallbackDecision(npc, availableActions) {
        if (npc.health < 20) return { action: 'rest', reasoning: 'Emergency health recovery' };
        if (npc.needs.thirst < 30) return { action: 'seek_water', reasoning: 'Need water urgently' };
        if (npc.needs.hunger < 30) return { action: 'seek_food', reasoning: 'Need food urgently' };
        
        return { 
            action: availableActions[Math.floor(Math.random() * availableActions.length)] || 'idle',
            reasoning: 'Random choice - AI unavailable',
            tier: 'fallback'
        };
    }

    // Core request method (reused from original)
    async makeRequest(messages, temperature = 0.7, maxTokens = 150) {
        return new Promise((resolve, reject) => {
            this.requestQueue.push({ messages, temperature, maxTokens, resolve, reject });
            this.processQueue();
        });
    }

    async processQueue() {
        if (this.processing || this.requestQueue.length === 0) return;
        
        this.processing = true;
        
        while (this.requestQueue.length > 0) {
            const now = Date.now();
            const timeSinceLastRequest = now - this.lastRequest;
            if (timeSinceLastRequest < this.minRequestInterval) {
                await new Promise(resolve => setTimeout(resolve, this.minRequestInterval - timeSinceLastRequest));
            }
            
            const request = this.requestQueue.shift();
            try {
                const startTime = Date.now();
                const result = await this._executeRequest(request.messages, request.temperature, request.maxTokens);
                const responseTime = Date.now() - startTime;
                
                // Update performance stats
                this.updatePerformanceStats(responseTime, true);
                
                request.resolve(result);
            } catch (error) {
                console.error('[Advanced AI] Request failed:', error);
                this.updatePerformanceStats(0, false);
                request.reject(error);
            }
            
            this.lastRequest = Date.now();
        }
        
        this.processing = false;
    }

    async _executeRequest(messages, temperature, maxTokens) {
        if (!this.apiKey) {
            throw new Error('No API key available. AI features are disabled.');
        }
        
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: this.primaryModel,
                messages: messages,
                temperature: temperature,
                max_tokens: maxTokens,
                top_p: 0.9,
                frequency_penalty: 0.1,
                presence_penalty: 0.1
            })
        });

        if (!response.ok) {
            throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data.choices[0].message.content.trim();
    }

    // Update performance statistics
    updatePerformanceStats(responseTime, success) {
        this.performanceStats.totalRequests++;
        
        if (success) {
            const currentAvg = this.performanceStats.averageResponseTime;
            const count = this.performanceStats.totalRequests - this.performanceStats.errorRate;
            this.performanceStats.averageResponseTime = (currentAvg * (count - 1) + responseTime) / count;
        } else {
            this.performanceStats.errorRate++;
        }
    }

    // Generate AI thoughts about current situation including civilization aspects
    async generateAIThought(npc, context = {}) {
        if (!this.apiKey) {
            return null;
        }

        try {
            const knowledge = npc.knowledge ? npc.knowledge.getFormattedKnowledge() : {};
            const social = npc.socialSystems ? npc.socialSystems.getFormattedSocialContext() : {};
            const economic = npc.economics ? npc.economics.getFormattedEconomicContext() : {};

            const situation = {
                currentAction: npc.currentAction || 'idle',
                recentDecision: npc.lastDecisionReasoning || null,
                observation: context.observation || null,
                actionResult: context.actionResult || null,
                inventoryCount: npc.inventory ? npc.inventory.length : 0,
                experiments: knowledge.experiments || [],
                techniques: knowledge.techniques || [],
                relationships: social.relationships || [],
                reputation: social.reputation || 'unknown',
                economicRole: economic.economicRole || 'none',
                specializations: economic.specializations || [],
                followers: npc.socialSystems?.leadership?.followers?.length || 0
            };

            const messages = [{
                role: 'system',
                content: `You are ${npc.name}, a person in a developing civilization. Generate a natural thought (15-30 words) about your current situation. Consider:
- Your knowledge and experiments (${situation.experiments.length} tried)
- Your relationships and social standing (reputation: ${situation.reputation})
- Your economic role and specializations (${situation.specializations.join(', ') || 'none'})
- Your leadership status (${situation.followers} followers)
- Crafting, innovation, socializing, trading, teaching, leading
Think like a real person with ambitions beyond just survival.`
            }, {
                role: 'user', 
                content: `Current state:
- Action: ${situation.currentAction}
- Health: ${Math.round(npc.health)}/100
- Hunger: ${Math.round(npc.needs.hunger)}/100 
- Thirst: ${Math.round(npc.needs.thirst)}/100
- Inventory: ${situation.inventoryCount} items
- Experiments tried: ${situation.experiments.length}
- Techniques known: ${situation.techniques.length}
- Relationships: ${situation.relationships.length}
- Economic role: ${situation.economicRole}
- Followers: ${situation.followers}
${situation.recentDecision ? `- Recent decision: ${situation.recentDecision}` : ''}
${situation.observation ? `- Noticed: ${situation.observation}` : ''}
${situation.actionResult ? `- Result: ${situation.actionResult}` : ''}

What are you thinking about your life, work, relationships, or innovations?`
            }];

            const response = await this.makeRequest(messages, 0.9, 50);
            return response.replace(/^["']|["']$/g, '').trim();
        } catch (error) {
            console.log('[Advanced AI] Thought generation failed:', error);
            return null;
        }
    }

    // Collaborative Knowledge Sharing System
    async generateCollaborativeAction(npc, situation) {
        if (!this.apiKey) return null;
        
        const collaborationContext = this.buildCollaborationContext(npc, situation);
        
        try {
            const messages = [{
                role: 'system',
                content: `You are ${npc.name}. You can share knowledge, form research partnerships, teach others, or learn from experts. Focus on collaborative discovery and community advancement.`
            }, {
                role: 'user',
                content: collaborationContext
            }];

            const response = await this.makeRequest(messages, 0.8, 80);
            return this.parseCollaborativeResponse(response, npc, situation);
        } catch (error) {
            console.log('[Advanced AI] Collaboration generation failed:', error);
            return null;
        }
    }

    buildCollaborationContext(npc, situation) {
        const nearbyExperts = this.identifyNearbyExperts(npc, situation);
        const knowledgeToShare = this.getShareableKnowledge(npc);
        const learningNeeds = this.identifyLearningNeeds(npc);
        
        return `Collaboration opportunities:
- Your expertise: ${knowledgeToShare.join(', ') || 'beginner in all areas'}
- Learning needs: ${learningNeeds.join(', ') || 'general knowledge'}
- Nearby experts: ${nearbyExperts.map(e => `${e.name} (${e.expertise.join(', ')})`).join('; ') || 'none identified'}
- Trust relationships: ${this.getTrustNetwork(npc).join(', ') || 'none yet'}
- Current project: ${npc.persistentProjects?.[0]?.type || 'none'}

Collaboration options:
- Share your discoveries with trusted individuals
- Seek mentorship from experts in areas you need
- Form research partnerships for complex problems
- Teach your knowledge to interested learners
- Join ongoing community projects

What collaborative action would benefit both you and the community?`;
    }

    identifyNearbyExperts(npc, situation) {
        const nearbyNPCs = situation.involves_other_npcs || [];
        return nearbyNPCs.filter(otherNpc => {
            const expertise = this.getExpertiseAreas(otherNpc);
            return expertise.length > 0;
        }).map(npc => ({
            name: npc.name,
            expertise: this.getExpertiseAreas(npc)
        }));
    }

    getExpertiseAreas(npc) {
        const expertise = [];
        const knowledge = npc.knowledge || {};
        const experiments = knowledge.experiments || [];
        const techniques = knowledge.techniques || [];
        
        if (experiments.length >= 3) expertise.push('experimentation');
        if (techniques.length >= 2) expertise.push('crafting');
        if (npc.economics?.specializations?.length > 0) {
            expertise.push(...npc.economics.specializations);
        }
        
        return expertise;
    }

    getShareableKnowledge(npc) {
        const sharable = [];
        const knowledge = npc.knowledge || {};
        
        // Share successful techniques
        if (knowledge.techniques) sharable.push(...knowledge.techniques);
        
        // Share successful experiments
        const experiments = knowledge.experiments || [];
        const recentSuccesses = experiments.filter(exp => exp.success && exp.discoveredAt > Date.now() - 86400000); // Last 24 hours
        sharable.push(...recentSuccesses.map(exp => exp.result));
        
        return sharable;
    }

    identifyLearningNeeds(npc) {
        const needs = [];
        const urgentNeeds = this.identifyUrgentNeeds(npc);
        
        // Convert urgent needs to learning opportunities
        if (urgentNeeds.includes('food_acquisition')) needs.push('hunting_techniques', 'foraging_knowledge');
        if (urgentNeeds.includes('shelter_construction')) needs.push('building_techniques', 'material_selection');
        if (urgentNeeds.includes('basic_tools')) needs.push('tool_making', 'material_shaping');
        if (urgentNeeds.includes('water_access')) needs.push('water_finding', 'purification_methods');
        
        return needs;
    }

    parseCollaborativeResponse(response, npc, situation) {
        const lowerResponse = response.toLowerCase();
        
        // Determine collaboration type
        let collaborationType = 'general_interaction';
        if (lowerResponse.includes('teach') || lowerResponse.includes('show')) collaborationType = 'teaching';
        if (lowerResponse.includes('learn') || lowerResponse.includes('ask')) collaborationType = 'learning';
        if (lowerResponse.includes('partner') || lowerResponse.includes('work together')) collaborationType = 'partnership';
        if (lowerResponse.includes('share') || lowerResponse.includes('tell')) collaborationType = 'knowledge_sharing';
        
        return {
            action: 'collaborate',
            collaboration_type: collaborationType,
            reasoning: response,
            aiGenerated: true,
            tier: 'collaborative'
        };
    }

    // Innovation Incentives and Community Learning System
    processInnovationSuccess(npc, innovation, result) {
        // Reward successful innovation with social and economic benefits
        this.updateInnovatorReputation(npc, innovation, result);
        this.shareInnovationWithCommunity(npc, innovation, result);
        this.updateEconomicValue(npc, innovation, result);
        this.generateInnovationThought(npc, innovation, result);
    }

    updateInnovatorReputation(npc, innovation, result) {
        if (!npc.socialSystems) return;
        
        // Increase reputation based on innovation impact
        const impact = this.assessInnovationImpact(innovation, result);
        const reputationGain = impact * 10; // Significant reputation for innovation
        
        if (npc.socialSystems.reputation) {
            npc.socialSystems.reputation = Math.min(100, npc.socialSystems.reputation + reputationGain);
        }
        
        // Add innovator trait
        if (!npc.socialSystems.traits) npc.socialSystems.traits = [];
        if (!npc.socialSystems.traits.includes('innovator')) {
            npc.socialSystems.traits.push('innovator');
        }
    }

    shareInnovationWithCommunity(npc, innovation, result) {
        // This would propagate the innovation to other NPCs based on social networks
        // For now, we mark it as community knowledge
        if (!window.communityKnowledge) window.communityKnowledge = new Map();
        
        window.communityKnowledge.set(innovation.type, {
            discoverer: npc.name,
            discovery_time: innovation.discovery_time,
            method: innovation.method,
            materials_needed: innovation.materials_needed,
            results: innovation.potential_results,
            actual_result: result,
            difficulty: innovation.difficulty,
            community_value: this.assessCommunityValue(innovation, result)
        });
    }

    updateEconomicValue(npc, innovation, result) {
        if (!npc.economics) return;
        
        // Innovation creates economic specialization
        const innovationType = innovation.type;
        if (!npc.economics.specializations) npc.economics.specializations = [];
        
        if (!npc.economics.specializations.includes(innovationType)) {
            npc.economics.specializations.push(innovationType);
        }
        
        // Increase trade value for innovative items
        if (!npc.economics.innovationValue) npc.economics.innovationValue = 0;
        npc.economics.innovationValue += this.assessInnovationImpact(innovation, result) * 5;
    }

    assessInnovationImpact(innovation, result) {
        let impact = 1;
        
        // Higher impact for more complex innovations
        if (innovation.difficulty === 'hard') impact += 2;
        if (innovation.difficulty === 'medium') impact += 1;
        
        // Higher impact for widely useful innovations
        const useful_results = ['cutting_ability', 'protection_from_elements', 'food_acquisition', 'water_access'];
        const utility = innovation.potential_results.filter(r => useful_results.includes(r)).length;
        impact += utility;
        
        // First-time discoveries have higher impact
        if (!window.communityKnowledge?.has(innovation.type)) impact += 2;
        
        return Math.min(5, impact); // Cap at 5
    }

    assessCommunityValue(innovation, result) {
        const essential_innovations = ['fire_creation', 'cutting_tool', 'basic_shelter', 'water_collection'];
        if (essential_innovations.includes(innovation.type)) return 'high';
        
        const useful_innovations = ['food_preservation', 'storage_container', 'hunting_tool'];
        if (useful_innovations.includes(innovation.type)) return 'medium';
        
        return 'low';
    }

    async generateInnovationThought(npc, innovation, result) {
        const context = {
            observation: `Successfully created ${innovation.type}`,
            actionResult: `Innovation worked: ${result}`,
            achievement: 'discovery'
        };
        
        const thought = await this.generateAIThought(npc, context);
        if (thought) {
            npc.addThought(thought);
        }
    }

    // Community Learning Network
    propagateKnowledgeToNetwork(fromNPC, knowledge, trustNetwork) {
        trustNetwork.forEach(trustedNPC => {
            const learningChance = this.calculateLearningChance(fromNPC, trustedNPC, knowledge);
            if (Math.random() < learningChance) {
                this.transferKnowledge(fromNPC, trustedNPC, knowledge);
            }
        });
    }

    calculateLearningChance(teacher, learner, knowledge) {
        let chance = 0.3; // Base 30% chance
        
        // Trust increases learning
        const relationship = teacher.socialSystems?.relationships?.[learner.name];
        if (relationship && relationship.trust > 0.7) chance += 0.3;
        
        // Intelligence affects learning ability
        chance += (learner.attributes.intelligence - 50) / 200; // -25% to +25%
        
        // Curiosity drives learning
        if (learner.attributes.curiosity > 70) chance += 0.2;
        
        // Need relevance increases learning
        const relevantNeeds = this.identifyUrgentNeeds(learner);
        if (this.isKnowledgeRelevant(knowledge, relevantNeeds)) chance += 0.2;
        
        return Math.min(0.8, Math.max(0.1, chance)); // 10% to 80% chance
    }

    transferKnowledge(teacher, learner, knowledge) {
        if (!learner.knowledge) return;
        
        // Add knowledge with attribution
        learner.knowledge.addKnowledge('technique', knowledge.type, {
            method: knowledge.method,
            learned_from: teacher.name,
            confidence: 0.7, // Learned knowledge has lower confidence initially
            inherited_at: Date.now()
        });
        
        // Strengthen relationship through knowledge sharing
        if (learner.socialSystems && teacher.socialSystems) {
            this.strengthenRelationship(learner, teacher, 'knowledge_sharing');
        }
    }

    isKnowledgeRelevant(knowledge, urgentNeeds) {
        const knowledgeMap = {
            'cutting_tool': ['basic_tools', 'food_acquisition'],
            'fire_creation': ['food_acquisition', 'protection_tools'],
            'basic_shelter': ['shelter_construction'],
            'water_collection': ['water_access'],
            'food_preservation': ['food_acquisition']
        };
        
        const relevantNeeds = knowledgeMap[knowledge.type] || [];
        return urgentNeeds.some(need => relevantNeeds.includes(need));
    }

    strengthenRelationship(npc1, npc2, reason) {
        // Increase trust and respect between NPCs who share knowledge
        if (npc1.socialSystems && npc1.socialSystems.relationships) {
            const relationship = npc1.socialSystems.relationships[npc2.name] || { trust: 0.5, respect: 0.5 };
            relationship.trust = Math.min(1.0, relationship.trust + 0.1);
            relationship.respect = Math.min(1.0, relationship.respect + 0.05);
            relationship.last_interaction = reason;
            npc1.socialSystems.relationships[npc2.name] = relationship;
        }
    }

    // Get performance statistics
    getPerformanceStats() {
        const total = this.performanceStats.totalRequests;
        return {
            totalRequests: total,
            cacheHitRate: total > 0 ? (this.performanceStats.cacheHits / total * 100).toFixed(1) + '%' : '0%',
            averageResponseTime: Math.round(this.performanceStats.averageResponseTime) + 'ms',
            errorRate: total > 0 ? (this.performanceStats.errorRate / total * 100).toFixed(1) + '%' : '0%',
            cacheSize: this.decisionCache.size
        };
    }

    // Multi-Step Collaborative Actions System
    async planMultiStepProject(npc, projectType, collaborators = []) {
        if (!this.apiKey) return null;

        try {
            const messages = [{
                role: 'system',
                content: `You are ${npc.name}, planning a complex project. Break it down into 3-5 achievable steps that can be done with primitive tools and materials.`
            }, {
                role: 'user',
                content: `Project: ${projectType}
Available materials: ${npc.inventory.map(i => i.type || i.name).join(', ') || 'none'}
Collaborators: ${collaborators.map(c => c.name).join(', ') || 'working alone'}
Your expertise: ${this.getExpertiseAreas(npc).join(', ') || 'beginner'}

Plan 3-5 steps to complete this project. Each step should be specific and achievable with current resources or materials that can be gathered.`
            }];

            const response = await this.makeRequest(messages, 0.7, 120);
            return this.parseProjectPlan(response, npc, projectType, collaborators);
        } catch (error) {
            console.log('[Advanced AI] Project planning failed:', error);
            return null;
        }
    }

    parseProjectPlan(response, npc, projectType, collaborators) {
        const lines = response.split('\n').filter(line => line.trim());
        const steps = [];
        
        lines.forEach((line, index) => {
            if (line.match(/^\d+/) || line.includes('step') || line.includes('Step')) {
                steps.push({
                    step_number: steps.length + 1,
                    description: line.replace(/^\d+\.?\s*/, '').replace(/step \d+:?\s*/i, '').trim(),
                    status: 'pending',
                    assigned_to: collaborators[index % collaborators.length]?.name || npc.name,
                    materials_needed: this.extractMaterialsFromStep(line),
                    estimated_difficulty: this.estimateStepDifficulty(line)
                });
            }
        });

        const project = {
            id: `project_${Date.now()}`,
            type: projectType,
            leader: npc.name,
            collaborators: collaborators.map(c => c.name),
            steps: steps,
            current_step: 0,
            status: 'planned',
            created_at: Date.now(),
            deadline: Date.now() + (steps.length * 3600000) // 1 hour per step
        };

        // Add project to NPC's persistent projects
        if (!npc.persistentProjects) npc.persistentProjects = [];
        npc.persistentProjects.push(project);

        return {
            action: 'start_project',
            project: project,
            reasoning: `Planning multi-step project: ${projectType}`,
            aiGenerated: true,
            tier: 'collaborative'
        };
    }

    extractMaterialsFromStep(stepDescription) {
        const materials = [];
        const lowerStep = stepDescription.toLowerCase();
        
        const materialKeywords = ['rock', 'stone', 'stick', 'branch', 'leaf', 'leaves', 'vine', 'clay', 'mud', 'water', 'food'];
        materialKeywords.forEach(material => {
            if (lowerStep.includes(material)) materials.push(material);
        });
        
        return materials;
    }

    estimateStepDifficulty(stepDescription) {
        const lowerStep = stepDescription.toLowerCase();
        const hardKeywords = ['complex', 'difficult', 'precise', 'careful', 'multiple'];
        const easyKeywords = ['simple', 'basic', 'easy', 'gather', 'collect'];
        
        if (hardKeywords.some(keyword => lowerStep.includes(keyword))) return 'hard';
        if (easyKeywords.some(keyword => lowerStep.includes(keyword))) return 'easy';
        return 'medium';
    }

    // Execute next step in ongoing project
    executeProjectStep(npc, project) {
        if (!project || project.current_step >= project.steps.length) return null;
        
        const currentStep = project.steps[project.current_step];
        currentStep.status = 'in_progress';
        currentStep.started_at = Date.now();
        
        return {
            action: 'execute_project_step',
            project_id: project.id,
            step: currentStep,
            reasoning: `Working on: ${currentStep.description}`,
            aiGenerated: true,
            tier: 'project'
        };
    }

    // Complete a project step and advance to next
    completeProjectStep(npc, project, stepResult) {
        if (!project || project.current_step >= project.steps.length) return;
        
        const completedStep = project.steps[project.current_step];
        completedStep.status = 'completed';
        completedStep.completed_at = Date.now();
        completedStep.result = stepResult;
        
        project.current_step++;
        
        // Check if project is complete
        if (project.current_step >= project.steps.length) {
            project.status = 'completed';
            project.completed_at = Date.now();
            this.processProjectCompletion(npc, project);
        }
    }

    processProjectCompletion(npc, project) {
        // Reward collaborative project completion
        const collaborationBonus = project.collaborators.length * 5;
        const complexityBonus = project.steps.length * 3;
        
        // Increase reputation
        if (npc.socialSystems && npc.socialSystems.reputation) {
            npc.socialSystems.reputation = Math.min(100, 
                npc.socialSystems.reputation + collaborationBonus + complexityBonus);
        }
        
        // Add project completion to knowledge
        if (npc.knowledge) {
            npc.knowledge.addKnowledge('technique', `project_${project.type}`, {
                description: `Successfully completed collaborative ${project.type} project`,
                collaborators: project.collaborators,
                steps_completed: project.steps.length,
                duration: project.completed_at - project.created_at,
                confidence: 0.9
            });
        }
        
        // Generate celebration thought
        this.generateAIThought(npc, {
            observation: `Completed ${project.type} project with ${project.collaborators.length} collaborators`,
            actionResult: 'Project success',
            achievement: 'collaboration'
        });
    }
}

// Replace the global AI service
window.AdvancedAIService = new AdvancedAIService();