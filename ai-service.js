// OpenAI GPT-4o-mini Integration for True AI NPCs
class AIService {
    constructor() {
        console.log('[AI] AIService initializing...');
        // Load API key from environment or prompt user
        this.apiKey = this.loadApiKey();
        this.apiUrl = 'https://api.openai.com/v1/chat/completions';
        this.model = 'gpt-4o-mini';
        
        // Rate limiting
        this.lastRequest = 0;
        this.minRequestInterval = 1000; // 1 second between requests
        this.requestQueue = [];
        this.processing = false;
        
        console.log('[AI] AIService initialized successfully');
    }

    loadApiKey() {
        // Try to load from localStorage first
        let apiKey = localStorage.getItem('openai_api_key');
        
        if (!apiKey) {
            // Prompt user for API key if not found
            apiKey = prompt('Please enter your OpenAI API key (it will be stored locally):');
            if (apiKey) {
                localStorage.setItem('openai_api_key', apiKey);
            } else {
                console.warn('[AI] No API key provided. AI features will be disabled.');
                return null;
            }
        }
        
        return apiKey;
    }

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
            // Rate limiting
            const now = Date.now();
            const timeSinceLastRequest = now - this.lastRequest;
            if (timeSinceLastRequest < this.minRequestInterval) {
                await new Promise(resolve => setTimeout(resolve, this.minRequestInterval - timeSinceLastRequest));
            }
            
            const request = this.requestQueue.shift();
            try {
                const result = await this._executeRequest(request.messages, request.temperature, request.maxTokens);
                request.resolve(result);
            } catch (error) {
                console.error('AI Service Error:', error);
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
                model: this.model,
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

    // Helper function to format NPC knowledge for AI context
    formatNPCKnowledge(npc) {
        const knowledge = {
            experiments: [],
            techniques: [],
            resources: [],
            successes: [],
            failures: []
        };

        // Format experiment history
        if (npc.knowledge.experiments.size > 0) {
            Array.from(npc.knowledge.experiments.entries()).slice(-5).forEach(([combo, data]) => {
                knowledge.experiments.push(`${combo} (tried ${data.attempts}x, ${data.idea || 'exploring combination'})`);
            });
        }

        // Format discovered techniques
        if (npc.knowledge.techniques.size > 0) {
            Array.from(npc.knowledge.techniques.entries()).slice(-3).forEach(([name, data]) => {
                knowledge.techniques.push(`${name}: ${data.description || 'learned technique'}`);
            });
        }

        // Format resource knowledge
        if (npc.knowledge.resources.size > 0) {
            Array.from(npc.knowledge.resources.entries()).slice(-3).forEach(([resource, data]) => {
                knowledge.resources.push(`${resource}: ${data.properties || 'basic understanding'}`);
            });
        }

        // Format recent successes
        if (npc.knowledge.successes.size > 0) {
            Array.from(npc.knowledge.successes.entries()).slice(-3).forEach(([activity, data]) => {
                knowledge.successes.push(`${activity}: ${data.lesson || 'positive outcome'}`);
            });
        }

        // Format learned failures
        if (npc.knowledge.failures.size > 0) {
            Array.from(npc.knowledge.failures.entries()).slice(-3).forEach(([activity, data]) => {
                knowledge.failures.push(`${activity}: ${data.lesson || 'learned what not to do'}`);
            });
        }

        return knowledge;
    }

    // Helper function to format social and family context for AI
    formatSocialContext(npc) {
        const social = {
            relationships: [],
            family: [],
            community: [],
            reputation: 'unknown'
        };

        // Format family relationships
        if (npc.family.partner) {
            social.family.push(`Partner: ${npc.family.partner}`);
        }
        if (npc.family.children && npc.family.children.length > 0) {
            social.family.push(`Children: ${npc.family.children.join(', ')}`);
        }
        if (npc.family.parents && npc.family.parents.length > 0) {
            social.family.push(`Parents: ${npc.family.parents.join(', ')}`);
        }

        // Format close relationships
        if (npc.socialSystems.detailedRelationships.size > 0) {
            Array.from(npc.socialSystems.detailedRelationships.entries()).slice(0, 3).forEach(([name, data]) => {
                const trust = Math.round((data.trust || 0.5) * 100);
                const bond = Math.round((data.emotionalBond || 0.5) * 100);
                social.relationships.push(`${name} (trust: ${trust}%, bond: ${bond}%)`);
            });
        }

        // Format community role and reputation
        social.reputation = `${Math.round(npc.socialSystems.reputation * 100)}% respected`;
        if (npc.emergentRole && npc.emergentRole !== 'survivor') {
            social.community.push(`Role: ${npc.emergentRole}`);
        }
        if (npc.socialSystems.leadership.followers.length > 0) {
            social.community.push(`Leader of ${npc.socialSystems.leadership.followers.length} people`);
        }
        if (npc.socialSystems.communityRoles.length > 0) {
            social.community.push(`Community roles: ${npc.socialSystems.communityRoles.join(', ')}`);
        }

        return social;
    }

    // Helper function to format economic and specialization context for AI
    formatEconomicContext(npc) {
        const economic = {
            specializations: [],
            tradeHistory: [],
            valuations: [],
            economicRole: 'basic survivor'
        };

        // Format specializations and comparative advantages
        if (npc.specialization.comparativeAdvantage.length > 0) {
            npc.specialization.comparativeAdvantage.slice(0, 3).forEach(advantage => {
                economic.specializations.push(`${advantage.activity} (${Math.round(advantage.advantage * 100)}% better than average)`);
            });
        }

        // Format recent trade history
        if (npc.economics.tradeHistory.length > 0) {
            npc.economics.tradeHistory.slice(-3).forEach(trade => {
                economic.tradeHistory.push(`Traded ${trade.gave} for ${trade.received} with ${trade.partner}`);
            });
        }

        // Format personal valuations for key items
        if (npc.economics.personalValueMap.size > 0) {
            Array.from(npc.economics.personalValueMap.entries()).slice(0, 3).forEach(([item, value]) => {
                economic.valuations.push(`${item}: ${value > 1.5 ? 'highly valued' : value > 0.8 ? 'valued normally' : 'valued less'}`);
            });
        }

        // Determine economic role
        if (npc.economics.tradeHistory.length > 5) {
            economic.economicRole = 'experienced trader';
        } else if (npc.specialization.comparativeAdvantage.length > 0) {
            economic.economicRole = 'skilled specialist';
        } else if (npc.economics.tradeHistory.length > 0) {
            economic.economicRole = 'learning trader';
        }

        return economic;
    }

    // Helper function to format lifecycle and development context for AI
    formatLifecycleContext(npc) {
        const lifecycle = {
            stage: 'young adult',
            age: npc.lifecycle.age,
            goals: [],
            development: []
        };

        // Determine life stage
        if (npc.lifecycle.age < 25) {
            lifecycle.stage = 'young adult';
        } else if (npc.lifecycle.age < 40) {
            lifecycle.stage = 'adult';
        } else if (npc.lifecycle.age < 55) {
            lifecycle.stage = 'mature adult';
        } else {
            lifecycle.stage = 'elder';
        }

        // Format personal goals based on life stage and desires
        if (npc.lifecycle.age < 20) {
            lifecycle.goals.push('learning about the world and finding my place');
        }
        if (npc.lifecycle.partnershipDesire > 0.6 && !npc.family.partner) {
            lifecycle.goals.push('seeking a life partner');
        }
        if (npc.lifecycle.reproductionDesire > 0.6 && npc.family.partner && npc.family.children.length === 0) {
            lifecycle.goals.push('considering starting a family');
        }
        if (npc.family.children.length > 0) {
            lifecycle.goals.push('caring for family');
        }

        // Format personal development path
        if (npc.emergentRole && npc.emergentRole !== 'survivor') {
            lifecycle.development.push(`evolved from survivor to ${npc.emergentRole}`);
        }
        if (npc.experiencePoints > 100) {
            lifecycle.development.push(`gained significant life experience (${npc.experiencePoints} points)`);
        }

        return lifecycle;
    }

    // Generate NPC decision based on context
    async makeNPCDecision(npc, worldState, availableActions) {
        console.log(`[AI] makeNPCDecision called for ${npc.name}`);
        console.log(`[AI] World state:`, worldState);
        console.log(`[AI] Available actions:`, availableActions);
        
        // Get formatted context for AI
        const knowledge = this.formatNPCKnowledge(npc);
        const social = this.formatSocialContext(npc);
        const economic = this.formatEconomicContext(npc);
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
                - Hunger: ${Math.round(npc.needs.hunger)}/100 (${npc.needs.hunger > 70 ? 'well fed' : npc.needs.hunger > 40 ? 'getting hungry' : npc.needs.hunger > 15 ? 'hungry' : 'starving'})
                - Thirst: ${Math.round(npc.needs.thirst)}/100 (${npc.needs.thirst > 70 ? 'well hydrated' : npc.needs.thirst > 40 ? 'getting thirsty' : npc.needs.thirst > 15 ? 'thirsty' : 'desperately thirsty'})
                - Shelter: ${Math.round(npc.needs.shelter)}/100 (${npc.needs.shelter > 60 ? 'secure' : npc.needs.shelter > 30 ? 'need some protection' : 'need shelter badly'})
                - Warmth: ${Math.round(npc.needs.warmth)}/100 (${npc.needs.warmth > 60 ? 'comfortable' : npc.needs.warmth > 30 ? 'getting cold' : 'very cold'})
                - Safety: ${Math.round(npc.needs.safety)}/100 (${npc.needs.safety > 60 ? 'feel safe' : npc.needs.safety > 30 ? 'somewhat worried' : 'feel threatened'})

                Health: ${Math.round(npc.health)}/100
                Experience Points: ${npc.experiencePoints}

                Your accumulated knowledge and experience:
                ${knowledge.experiments.length > 0 ? `- Experiments tried: ${knowledge.experiments.join(', ')}` : '- Experiments: None yet (you could try combining materials!)'}
                ${knowledge.techniques.length > 0 ? `- Techniques learned: ${knowledge.techniques.join(', ')}` : '- Techniques: None discovered yet'}
                ${knowledge.resources.length > 0 ? `- Resource knowledge: ${knowledge.resources.join(', ')}` : '- Resource knowledge: Limited (experiment to learn more!)'}
                ${knowledge.successes.length > 0 ? `- Recent successes: ${knowledge.successes.join(', ')}` : '- Recent successes: None recorded'}
                ${knowledge.failures.length > 0 ? `- Lessons from failures: ${knowledge.failures.join(', ')}` : '- Lessons learned: None yet (failures teach valuable lessons!)'}

                Your social life and relationships:
                ${social.family.length > 0 ? `- Family: ${social.family.join(', ')}` : '- Family: None (you could form relationships and start a family!)'}
                ${social.relationships.length > 0 ? `- Close relationships: ${social.relationships.join(', ')}` : '- Close relationships: None yet (socializing builds trust and bonds!)'}
                ${social.community.length > 0 ? `- Community status: ${social.community.join(', ')}` : '- Community status: Basic member'}
                - Reputation: ${social.reputation}

                Your economic role and trade experience:
                - Economic role: ${economic.economicRole}
                ${economic.specializations.length > 0 ? `- Specializations: ${economic.specializations.join(', ')}` : '- Specializations: None yet (develop skills through practice!)'}
                ${economic.tradeHistory.length > 0 ? `- Recent trades: ${economic.tradeHistory.join(', ')}` : '- Recent trades: None (trading helps everyone!)'}
                ${economic.valuations.length > 0 ? `- Item preferences: ${economic.valuations.join(', ')}` : '- Item preferences: Still learning what has value'}

                Your life stage and personal development:
                - Age: ${lifecycle.age} (${lifecycle.stage})
                ${lifecycle.goals.length > 0 ? `- Personal goals: ${lifecycle.goals.join(', ')}` : '- Personal goals: Surviving and growing'}
                ${lifecycle.development.length > 0 ? `- Development path: ${lifecycle.development.join(', ')}` : '- Development path: Just starting your journey'}

                You think and act like a real person with your unique personality. Be creative, make mistakes, learn from experience, and evolve naturally. Use your accumulated knowledge, relationships, economic understanding, and life goals to make informed decisions. Consider your role in the community, your specialized abilities, and your stage in life. Respond in character with your decision and reasoning.`
            },
            {
                role: "user",
                content: `Current situation:
                Location: (${npc.x}, ${npc.y})
                Health: ${Math.round(npc.health)}/100
                Inventory: ${npc.inventory.map(item => item.type || item.name).join(', ') || 'empty hands'}
                Recent thoughts: ${npc.thoughtProcess?.slice(-3).map(t => t.thought).join(' ') || 'no recent thoughts'}
                
                World around you:
                ${worldState}
                
                Available actions: ${availableActions.join(', ')}
                
                CRITICAL SURVIVAL RULES: 
                - URGENT PRIORITY: If ANY need is below 20/100, DROP EVERYTHING and address that need immediately! Below 20 = life-threatening emergency!
                - HIGH PRIORITY: If any need is 20-50/100, focus on survival first before other activities.
                - COMFORTABLE: If all needs are above 50/100, you can focus on creative/social activities like experimenting, socializing, building, or exploring.
                - CONSUME FROM INVENTORY FIRST: If hungry and have berries/herbs/meat, choose 'consume_food'. If thirsty and have water, choose 'consume_water'.
                - You can build structures if you have 3+ materials: choose 'build_structure' to create shelter, storage, or defenses.
                - You can craft tools if you have 2+ materials: choose 'craft_tool' to make useful items for survival.
                - EXPERIMENT TO LEARN: If you have 2+ different materials and are comfortable, choose 'experiment' to discover new techniques and properties.
                - USE YOUR KNOWLEDGE: Reference your past experiments, successes, and failures when making decisions. Apply what you've learned!
                - KNOWLEDGE ACTIVITIES: Use 'analyze_past_experiments', 'practice_techniques', or 'reflect_on_failures' to improve your understanding.
                - SOCIAL PRIORITIES: Spend time with family members, lead your community if you're a leader, or build relationships through conversation.
                - ECONOMIC THINKING: Use your trade experience and specializations to make smart economic decisions.
                - SURVIVAL ALWAYS COMES FIRST! Never explore or experiment when desperately thirsty, starving, or in danger!
                
                REMEMBER: With Thirst at ${Math.round(npc.needs.thirst)}/100 (${npc.needs.thirst > 70 ? 'well hydrated' : npc.needs.thirst > 40 ? 'getting thirsty' : npc.needs.thirst > 15 ? 'thirsty' : 'DESPERATELY THIRSTY - EMERGENCY!'}), ${npc.needs.thirst <= 20 ? 'you MUST seek water immediately or you will die!' : npc.needs.hunger <= 20 ? 'you MUST seek food immediately or you will die!' : 'you can focus on other activities.'}
                
                What do you decide to do and why? Keep response under 100 words, focus on your choice and brief reasoning.`
            }
        ];

        try {
            console.log(`[AI] Making API request for ${npc.name}...`);
            const startTime = Date.now();
            const response = await this.makeRequest(messages, 0.8, 100);
            const endTime = Date.now();
            console.log(`[AI] API response for ${npc.name} (${endTime - startTime}ms):`, response);
            const decision = this.parseNPCResponse(response, availableActions);
            console.log(`[AI] Parsed decision for ${npc.name}:`, decision);
            return decision;
        } catch (error) {
            console.log(`[AI] AI decision failed for ${npc.name}:`, error);
            return this.fallbackDecision(npc, availableActions);
        }
    }

    // Generate creative experimentation ideas
    async generateExperimentIdea(npc, materials) {
        const messages = [
            {
                role: "system",
                content: `You are ${npc.name}, a curious primitive human. Your creativity is ${npc.attributes.creativity}/100 and intelligence is ${npc.attributes.intelligence}/100. You're naturally experimental and curious about combining materials.`
            },
            {
                role: "user",
                content: `You have these materials: ${materials.map(m => m.type).join(', ')}
                
                What creative experiment would you try? Consider the natural properties of these materials. What might happen if you combine them? 
                
                Respond as yourself with a brief idea (1-2 sentences) about what you want to try and why.`
            }
        ];

        try {
            return await this.makeRequest(messages, 0.9, 80);
        } catch (error) {
            return `I wonder what happens if I combine ${materials[0].type} with ${materials[1].type}...`;
        }
    }

    // Organic material property discovery through AI observation
    async discoverMaterialProperties(npc, material) {
        const messages = [
            {
                role: "system",
                content: `You are ${npc.name}, a primitive human with no pre-existing knowledge about materials. You must discover properties through direct observation and testing. Your intelligence is ${npc.attributes.intelligence}/100 and perception is ${npc.attributes.perception}/100.`
            },
            {
                role: "user",
                content: `You're examining ${material.type} for the first time. Through careful observation, testing, and experimentation, what properties do you discover?

                Think like a real person would - touch it, try to break it, see how it bends, test its weight, etc.
                
                Describe what you observe in 1-2 sentences and assign basic property scores from 1-10 for:
                - Hardness (1=very soft, 10=extremely hard)
                - Flexibility (1=rigid, 10=very bendable)  
                - Sharpness (1=dull, 10=very sharp)
                - Weight (1=very light, 10=very heavy)
                - Durability (1=breaks easily, 10=very strong)
                
                Format: "I observe that [material] is [description]. Hardness: X, Flexibility: X, Sharpness: X, Weight: X, Durability: X"`
            }
        ];

        try {
            const response = await this.makeRequest(messages, 0.7, 120);
            return this.parseMaterialDiscovery(response, material.type);
        } catch (error) {
            // Fallback to basic random discovery
            return {
                hardness: Math.floor(Math.random() * 10) + 1,
                flexibility: Math.floor(Math.random() * 10) + 1,
                sharpness: Math.floor(Math.random() * 10) + 1,
                weight: Math.floor(Math.random() * 10) + 1,
                durability: Math.floor(Math.random() * 10) + 1,
                observation: `I need to examine this ${material.type} more carefully...`
            };
        }
    }

    // AI-driven tool creation based on need and discovered properties
    async createTool(npc, material1, material2, props1, props2, currentNeed) {
        const messages = [
            {
                role: "system", 
                content: `You are ${npc.name}, a creative primitive human. Your creativity is ${npc.attributes.creativity}/100 and intelligence is ${npc.attributes.intelligence}/100. You have NO pre-existing knowledge about tools - you must invent based on necessity and material properties.`
            },
            {
                role: "user",
                content: `You desperately need: ${currentNeed || 'to survive better'}

                You have two materials:
                - ${material1.type}: Hardness ${props1.hardness}/10, Flexibility ${props1.flexibility}/10, Sharpness ${props1.sharpness}/10, Weight ${props1.weight}/10, Durability ${props1.durability}/10
                - ${material2.type}: Hardness ${props2.hardness}/10, Flexibility ${props2.flexibility}/10, Sharpness ${props2.sharpness}/10, Weight ${props2.weight}/10, Durability ${props2.durability}/10

                How would you combine these materials to address your need? What would you create and what would you call it?
                
                Think creatively and practically. Respond with:
                "I would create a [NAME] by [HOW YOU COMBINE THEM]. This could help me [FUNCTION] because [REASONING]."
                
                Be inventive with names - don't use common tool names unless you naturally think of them.`
            }
        ];

        try {
            const response = await this.makeRequest(messages, 0.9, 100);
            return this.parseToolCreation(response);
        } catch (error) {
            return {
                name: `${material1.type}-${material2.type} thing`,
                function: 'help me somehow',
                reasoning: 'Maybe this combination will be useful'
            };
        }
    }

    // Parse AI material discovery response
    parseMaterialDiscovery(response, materialType) {
        const discovery = {
            hardness: 5, flexibility: 5, sharpness: 5, weight: 5, durability: 5,
            observation: response
        };

        // Extract numerical values from AI response
        const hardnessMatch = response.match(/hardness:\s*(\d+)/i);
        const flexibilityMatch = response.match(/flexibility:\s*(\d+)/i);
        const sharpnessMatch = response.match(/sharpness:\s*(\d+)/i);
        const weightMatch = response.match(/weight:\s*(\d+)/i);
        const durabilityMatch = response.match(/durability:\s*(\d+)/i);

        if (hardnessMatch) discovery.hardness = Math.min(10, Math.max(1, parseInt(hardnessMatch[1])));
        if (flexibilityMatch) discovery.flexibility = Math.min(10, Math.max(1, parseInt(flexibilityMatch[1])));
        if (sharpnessMatch) discovery.sharpness = Math.min(10, Math.max(1, parseInt(sharpnessMatch[1])));
        if (weightMatch) discovery.weight = Math.min(10, Math.max(1, parseInt(weightMatch[1])));
        if (durabilityMatch) discovery.durability = Math.min(10, Math.max(1, parseInt(durabilityMatch[1])));

        return discovery;
    }

    // Parse AI tool creation response  
    parseToolCreation(response) {
        const creation = {
            name: 'Unknown Tool',
            function: 'help somehow',
            reasoning: 'Experimental creation'
        };

        // Extract tool name
        const nameMatch = response.match(/create (?:a |an )?([^.]+?)(?:\s+by|\s+to|\.|$)/i);
        if (nameMatch) {
            creation.name = nameMatch[1].trim();
        }

        // Extract function/purpose
        const functionMatch = response.match(/help me ([^.]+)/i) || response.match(/This could ([^.]+)/i);
        if (functionMatch) {
            creation.function = functionMatch[1].trim();
        }

        // Extract reasoning
        const reasoningMatch = response.match(/because ([^.]+)/i);
        if (reasoningMatch) {
            creation.reasoning = reasoningMatch[1].trim();
        }

        creation.fullResponse = response;
        return creation;
    }

    // Generate NPC thoughts and personality-driven responses
    async generateThought(npc, situation) {
        const messages = [
            {
                role: "system",
                content: `You are ${npc.name}. Generate a brief internal thought (1 sentence) that reflects your personality and current situation. Be authentic to your attributes and needs.`
            },
            {
                role: "user",
                content: situation
            }
        ];

        try {
            return await this.makeRequest(messages, 0.8, 50);
        } catch (error) {
            return "I need to focus on surviving...";
        }
    }

    parseNPCResponse(response, availableActions) {
        // Extract action from AI response with improved parsing
        const lowerResponse = response.toLowerCase();
        
        // Create action priority mapping - ORDER MATTERS! Check primary intents first
        const actionPriority = {
            'explore': ['i decide to explore', 'explore the area', 'explore', 'wander around', 'search around', 'move around', 'look around'],
            'investigate': ['investigate', 'examine', 'check out', 'look closer', 'study'],
            'experiment': ['experiment', 'try combining', 'test materials', 'create tool'],
            'consume_food': ['consume_food', 'eat food', 'consume food', 'eat berries', 'eat herbs', 'consume berries', 'consume herbs', 'eat some berries', 'eat some herbs', 'consume some berries', 'consume some herbs', 'eat my berries', 'eat my herbs', 'consume from my inventory', 'eat from my inventory'],
            'consume_water': ['consume_water', 'drink water', 'consume water', 'drink', 'drink some water', 'consume some water', 'drink my water', 'drink from my inventory'],
            'seek_food': ['seek_food', 'seek food', 'find food', 'look for food', 'forage for food', 'hunt for food', 'need food'],
            'seek_water': ['seek_water', 'seek water', 'find water', 'look for water', 'need water'],
            'seek_shelter': ['seek_shelter', 'seek shelter', 'find shelter', 'build shelter', 'need shelter'],
            'seek_warmth': ['seek_warmth', 'seek warmth', 'find warmth', 'make fire', 'need warmth'],
            'idle': ['idle', 'wait', 'think', 'rest', 'do nothing']
        };
        
        // Find the best matching action based on priority and specificity
        let bestMatch = null;
        let bestScore = 0;
        
        for (const action of availableActions) {
            const patterns = actionPriority[action] || [action];
            
            for (const pattern of patterns) {
                if (lowerResponse.includes(pattern)) {
                    // Score based on pattern length (more specific = higher score)
                    const score = pattern.length;
                    if (score > bestScore) {
                        bestScore = score;
                        bestMatch = action;
                    }
                }
            }
        }
        
        if (bestMatch) {
            console.log(`[AI] Action parsed: "${bestMatch}" from response: "${response.substring(0, 100)}..."`);
            return {
                action: bestMatch,
                reasoning: response,
                aiGenerated: true
            };
        }
        
        // Default action if none detected
        console.warn(`[AI] No action pattern matched for response: "${response.substring(0, 100)}..." - using default`);
        return {
            action: availableActions[0] || 'idle',
            reasoning: response,
            aiGenerated: true
        };
    }

    fallbackDecision(npc, availableActions) {
        // Simple fallback logic when AI fails
        if (npc.health < 20) return { action: 'seek_survival', reasoning: 'Emergency survival mode' };
        if (npc.needs.thirst < 30) return { action: 'seek_water', reasoning: 'Need water urgently' };
        if (npc.needs.hunger < 30) return { action: 'seek_food', reasoning: 'Need food urgently' };
        
        return { 
            action: availableActions[Math.floor(Math.random() * availableActions.length)] || 'idle',
            reasoning: 'Random choice - AI unavailable'
        };
    }
}

// Global AI service instance
window.AIService = new AIService();