class NPC {
    constructor(id, x, y) {
        this.id = id;
        this.x = x;
        this.y = y;
        
        // Generate random name
        const firstNames = ['Alex', 'Emma', 'James', 'Sarah', 'Michael', 'Lisa', 'David', 'Anna', 'Chris', 'Maria', 'John', 'Kate'];
        const lastNames = ['Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson'];
        this.name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
        
        // Core survival needs (0-100, higher = more satisfied, like standard games)
        this.needs = {
            hunger: 100,     // Start with full hunger satisfaction
            thirst: 100,     // Start with full thirst satisfaction
            shelter: 100,    // Start with full shelter satisfaction
            warmth: 100,     // Start with full warmth satisfaction
            safety: 100      // Start with full safety satisfaction
        };
        
        // Physical/mental attributes affecting learning and survival
        this.attributes = {
            intelligence: Math.floor(Math.random() * 40) + 30,  // Learning speed
            creativity: Math.floor(Math.random() * 50) + 25,    // Innovation ability
            strength: Math.floor(Math.random() * 40) + 30,      // Physical capability
            dexterity: Math.floor(Math.random() * 40) + 30,     // Tool use skill
            perception: Math.floor(Math.random() * 40) + 30,    // Noticing things
            social: Math.floor(Math.random() * 50) + 25,        // Communication
            patience: Math.floor(Math.random() * 60) + 20,      // Trial/error tolerance
            curiosity: Math.floor(Math.random() * 70) + 15      // Exploration drive
        };
        
        // Learning and memory system
        this.knowledge = {
            resources: new Map(),      // What they know about resource properties
            techniques: new Map(),     // Discovered methods/tools
            locations: new Map(),      // Remembered resource locations
            social: new Map(),         // What they know about other NPCs
            failures: new Map(),       // Things that didn't work
            successes: new Map(),      // Things that worked well
            experiments: new Map(),    // Track all experimental attempts
            materialExperience: new Map(),  // Experience with different materials
            conceptual: new Map(),     // Abstract concepts (currency, jobs, roles)
            marketObservations: new Map()  // Supply/demand patterns observed
        };
        
        // Economic and social systems
        this.economics = {
            personalValueMap: new Map(),  // How much this NPC values different items
            tradeHistory: [],            // Past trades made
            debtRelations: new Map(),     // Who owes what to whom
            surplusItems: [],            // Items they have too much of
            wantedItems: [],             // Items they need/want
            barterSkill: 0,              // Experience in trading
            lastCurrencyConsideration: 0, // When they last considered currency
            usesCurrency: false,         // Whether they use community currency
            currencyItem: null           // What item serves as currency
        };
        
        this.specialization = {
            skillSuccess: new Map(),     // Success rates for different activities
            reputation: new Map(),       // What others think of their skills
            comparativeAdvantage: [],    // What they're best at
            teaching: new Map(),         // What they can teach others
            learning: new Map(),         // What they want to learn from others
            lastSpecializationEvaluation: 0, // When they last evaluated specialization
            primaryFocus: null,          // Their chosen specialization
            focusAdoptionDate: null,     // When they adopted their specialization
            focusReasoning: null,        // Why they chose this specialization
            learningBonus: new Map()     // Learning rate bonuses for specialized skills
        };
        
        this.socialSystems = {
            detailedRelationships: new Map(), // Deep relationship tracking
            groupMemberships: [],            // Groups/organizations they belong to
            leadership: {                    // Leadership capabilities and status
                charisma: Math.floor(Math.random() * 100),
                competence: 0,
                followers: [],
                influence: 0
            },
            socialContracts: [],            // Agreements and promises made
            communityRoles: [],             // Jobs/roles within community
            politicalViews: new Map(),      // Opinions on governance, economics, etc.
            votingHistory: [],              // Record of votes cast
            groupDecisionParticipation: [], // Participation in collective decisions
            reputationNetwork: new Map(),   // What others think of this NPC (propagated reputation)
            personalOpinions: new Map(),    // This NPC's direct opinions of others
            recentInteractions: [],         // Track recent social interactions for context
            trustLevel: 0.5,               // Overall community trust (0-1)
            reputation: 0.5,               // Overall reputation score (0-1)
            culturalContributions: [],     // Cultural practices they've contributed to community
            lastCulturalEvaluation: 0      // When they last evaluated cultural development
        };
        
        // Environmental adaptation and responsiveness
        this.environmentalAdaptation = {
            lastEnvironmentalEvaluation: 0,    // When they last evaluated environmental conditions
            conservationMode: false,           // Currently conserving resources
            conservationUntil: 0,              // When conservation mode ends
            storageBonus: false,               // Enhanced storage behavior active
            storageBonusUntil: 0,              // When storage bonus ends
            cooperationBonus: false,           // Enhanced cooperation active
            cooperationBonusUntil: 0,          // When cooperation bonus ends
            innovationBonus: false,            // Enhanced innovation active
            innovationBonusUntil: 0,           // When innovation bonus ends
            consideringMigration: false,       // Evaluating migration options
            migrationEvaluationUntil: 0,       // When migration evaluation ends
            explorationBonus: false,           // Enhanced exploration active
            generalAdaptation: false,          // General adaptation mode active
            generalAdaptationUntil: 0          // When general adaptation ends
        };
        
        // Event-driven behavior tracking
        this.eventTracking = {
            lastSeenNPC: null,                 // When they last spotted another NPC
            lastSeenResource: null,            // When they last found a resource
            decisionReason: null,              // Why the AI was triggered
            currentPlan: null,                 // What they're currently planning to do
            planPriority: 'low',               // Priority of current plan (low/medium/high)
            lastIdleDecision: null             // When they last made an idle decision
        };
        
        // Governance and group decision systems
        this.governance = {
            canVote: true,                  // Eligibility to participate in decisions
            votingWeight: 1,                // Influence in group decisions
            leadershipBids: [],             // Attempts to become a leader
            proposalsMade: [],              // Suggestions for group action
            mediationSkill: 0,              // Ability to resolve conflicts
            lastGovernanceEvaluation: 0     // When they last evaluated governance needs
        };
        
        // Inventory and tools (start with nothing!)
        this.inventory = [];
        this.equippedTool = null;
        this.maxInventorySize = 5; // Limited carrying capacity
        
        // Current state and goals
        this.currentAction = 'idle';
        this.targetX = x;
        this.targetY = y;
        this.actionProgress = 0;
        this.actionTarget = null;
        
        // AI decision making (event-driven)
        this.needsDecision = true;     // Start with needing initial decision
        this.isProcessingDecision = false; // Initialize processing flag
        this.justCompletedAIDecision = false; // Prevent legacy system interference
        this.lastDecisionTime = 0;
        this.thoughtProcess = [];      // Track reasoning for debugging
        
        // Enhanced memory and learning systems
        this.memory = {
            episodic: [],              // Significant events and experiences
            semantic: new Map(),       // General knowledge and patterns
            procedural: new Map(),     // Learned skills and techniques
            emotional: new Map(),      // Emotional associations with people/places/items
            cultural: []               // Shared community knowledge and customs
        };
        
        // Long-term consequence tracking
        this.consequences = {
            actions: [],               // Record of significant actions taken
            legacyImpacts: new Map(),  // Long-term effects of past actions
            communityInfluence: 0,     // How much this NPC has influenced the community
            innovations: [],           // Innovations created that affected others
            relationships: new Map(),  // Long-term relationship consequences
            territorialChanges: [],    // Territory/resource changes caused
            culturalContributions: [], // Ideas/customs introduced to community
            economicImpacts: [],       // Economic systems or practices established
            environmentalContributions: [] // Environmental adaptations contributed to community
        };
        
        this.learning = {
            patternRecognition: new Map(),  // Recognized patterns and their outcomes
            successStrategies: new Map(),   // Strategies that worked in different situations
            failureAnalysis: new Map(),     // What went wrong and why
            skillProgression: new Map(),    // How skills improve over time
            teachingHistory: [],            // Who taught us what, and who we've taught
            curiosityTargets: new Set()     // Things we want to learn more about
        };
        
        // Multi-generational knowledge transfer systems
        this.knowledge.inheritance = {
            ancestralKnowledge: new Map(),  // Knowledge received from predecessors
            culturalTraditions: [],         // Cultural practices learned from community
            mentors: [],                    // NPCs who have taught this one
            students: [],                   // NPCs this one has taught
            knowledgeLineage: [],           // Chain of knowledge transmission
            teachingCapacity: Math.floor(this.attributes.social / 20), // How many can teach simultaneously
            learningReceptivity: this.attributes.curiosity / 100       // How easily they learn from others
        };
        
        // Organic family and relationship systems
        this.family = {
            partner: null,                  // Romantic partner/spouse
            children: [],                   // Offspring NPCs
            parents: [],                    // Parent NPCs (if any)
            siblings: [],                   // Sibling NPCs (if any)
            relationshipHistory: [],        // History of romantic relationships
            parentingExperience: 0,         // Experience in raising children
            familyBonds: new Map()          // Emotional bonds with family members
        };
        
        // Reproduction and lifecycle
        this.lifecycle = {
            age: Math.floor(Math.random() * 20) + 18,  // Start as young adult (18-38)
            reproductiveAge: 18,            // Minimum age for reproduction
            maxAge: 60 + Math.floor(Math.random() * 30), // Natural lifespan (60-90)
            partnershipDesire: Math.random(), // Desire for romantic partnership (0-1)
            reproductionDesire: Math.random(), // Desire to have children (0-1)
            partnershipReadiness: 0,        // Readiness to form partnerships (based on stability)
            lastPartnershipConsideration: 0, // When they last evaluated partnership opportunities
            lastReproductionConsideration: 0 // When they last evaluated having children
        };
        this.emergentRole = 'survivor'; // Will evolve: gatherer, crafter, leader, etc.
        
        // Social and communication
        this.relationships = new Map();
        this.communicationRange = 3;   // Tiles within which they can talk
        this.lastCommunication = 0;
        this.conversationHistory = []; // Track actual conversations
        this.activeConversations = new Map(); // Ongoing dialogues with other NPCs
        this.groupMeetings = [];       // Participation in group discussions
        
        // Innovation and experimentation
        this.experimentCount = 0;
        this.innovationAttempts = [];
        this.discoveredCombinations = new Set();
        
        // Time and experience
        this.age = Math.floor(Math.random() * 30) + 20;
        this.experiencePoints = 0;
        this.daysSurvived = 0;
        
        // Status tracking
        this.health = 100;
        this.energy = Math.floor(Math.random() * 30) + 50;
        this.mood = 50; // Neutral start
        this.stress = Math.floor(Math.random() * 20) + 10;
        
        // Visual appearance
        const colors = [
            { shirt: '#3498db', hair: '#8b4513' },
            { shirt: '#e74c3c', hair: '#2c3e50' },
            { shirt: '#f39c12', hair: '#d68910' },
            { shirt: '#9b59b6', hair: '#6c3483' },
            { shirt: '#1abc9c', hair: '#148f77' },
            { shirt: '#2ecc71', hair: '#27ae60' }
        ];
        this.appearance = colors[Math.floor(Math.random() * colors.length)];
        
        // No initial thoughts - AI will add thoughts only when making decisions
        this.thoughtProcess = [];
        
        // Initialize modular systems after all basic properties are set
        this.knowledge = new KnowledgeSystem(this);
        this.socialSystems = new SocialSystem(this);
        this.economics = new EconomicSystem(this);
        this.personalityEvolution = new PersonalityEvolution(this);
    }
    
    // Core AI methods for survival and learning
    addThought(thought, isAIGenerated = false) {
        // Only allow AI-generated thoughts - block all hardcoded legacy thoughts
        if (!isAIGenerated) {
            return; // Block hardcoded thoughts
        }
        
        this.thoughtProcess.push({
            time: Date.now(),
            thought: thought,
            context: this.currentAction
        });
        // Keep only recent thoughts for immediate display
        if (this.thoughtProcess.length > 10) {
            this.thoughtProcess = this.thoughtProcess.slice(-10);
        }
    }
    
    // Create episodic memories for significant events
    createEpisodicMemory(thought, context, significance = null) {
        // Determine significance of the event
        let memorySignificance = significance || this.assessThoughtSignificance(thought);
        
        if (memorySignificance > 0.3) { // Only store significant memories
            const memory = {
                id: Date.now() + Math.random(), // Unique identifier
                timestamp: Date.now(),
                thought: thought,
                context: context,
                location: { x: this.x, y: this.y },
                healthStatus: this.health,
                needs: { ...this.needs },
                inventory: [...this.inventory],
                significance: memorySignificance,
                emotionalTone: this.assessEmotionalTone(thought),
                peopleInvolved: this.extractPeopleFromThought(thought),
                resourcesInvolved: this.extractResourcesFromThought(thought),
                recalled: 0 // How often this memory has been recalled
            };
            
            this.memory.episodic.push(memory);
            
            // Limit episodic memory size, keeping only most significant
            if (this.memory.episodic.length > 50) {
                this.memory.episodic.sort((a, b) => b.significance - a.significance);
                this.memory.episodic = this.memory.episodic.slice(0, 50);
            }
            
            // Update semantic knowledge based on this experience
            this.updateSemanticKnowledge(memory);
        }
    }
    
    // Assess how significant a thought is for long-term memory
    assessThoughtSignificance(thought) {
        let significance = 0.1; // Base significance
        
        // High significance keywords
        const highSignificanceWords = [
            'discovered', 'learned', 'failed', 'succeeded', 'died', 'conflict', 
            'agreement', 'trade', 'taught', 'helped', 'betrayed', 'trusted'
        ];
        
        const mediumSignificanceWords = [
            'found', 'made', 'talked', 'decided', 'realized', 'remembered'
        ];
        
        const lowerThought = thought.toLowerCase();
        
        highSignificanceWords.forEach(word => {
            if (lowerThought.includes(word)) significance += 0.4;
        });
        
        mediumSignificanceWords.forEach(word => {
            if (lowerThought.includes(word)) significance += 0.2;
        });
        
        // Events involving other NPCs are more significant
        const npcNames = ['alice', 'bob', 'charlie', 'diana', 'eve']; // Common NPC names
        npcNames.forEach(name => {
            if (lowerThought.includes(name.toLowerCase())) significance += 0.3;
        });
        
        // First-time experiences are more significant
        if (lowerThought.includes('first time') || lowerThought.includes('never')) {
            significance += 0.5;
        }
        
        return Math.min(1.0, significance);
    }
    
    // Assess emotional tone of a thought
    assessEmotionalTone(thought) {
        const lowerThought = thought.toLowerCase();
        
        const positiveWords = ['happy', 'satisfied', 'successful', 'grateful', 'excited', 'pleased'];
        const negativeWords = ['angry', 'frustrated', 'sad', 'worried', 'failed', 'disappointed'];
        
        let emotionalScore = 0;
        
        positiveWords.forEach(word => {
            if (lowerThought.includes(word)) emotionalScore += 0.2;
        });
        
        negativeWords.forEach(word => {
            if (lowerThought.includes(word)) emotionalScore -= 0.2;
        });
        
        return Math.max(-1, Math.min(1, emotionalScore)); // -1 to 1 scale
    }
    
    // Extract people mentioned in thoughts
    extractPeopleFromThought(thought) {
        const people = [];
        // Simple extraction - look for capitalized words that might be names
        const words = thought.split(' ');
        words.forEach(word => {
            if (word.length > 2 && word[0] === word[0].toUpperCase() && 
                word.slice(1) === word.slice(1).toLowerCase()) {
                people.push(word);
            }
        });
        return people;
    }
    
    // Extract resources mentioned in thoughts
    extractResourcesFromThought(thought) {
        const resources = [];
        const resourceWords = ['berries', 'herbs', 'meat', 'water', 'wood', 'stone', 'iron'];
        const lowerThought = thought.toLowerCase();
        
        resourceWords.forEach(resource => {
            if (lowerThought.includes(resource)) {
                resources.push(resource);
            }
        });
        
        return resources;
    }
    
    // Update semantic knowledge based on episodic experiences
    updateSemanticKnowledge(memory) {
        // Learn general patterns from specific experiences
        if (memory.context && memory.emotionalTone !== 0) {
            const contextKey = memory.context;
            if (!this.memory.semantic.has(contextKey)) {
                this.memory.semantic.set(contextKey, {
                    experiences: 0,
                    averageOutcome: 0,
                    associatedEmotions: [],
                    commonResources: new Map(),
                    commonPeople: new Map()
                });
            }
            
            const semantic = this.memory.semantic.get(contextKey);
            semantic.experiences += 1;
            semantic.averageOutcome = ((semantic.averageOutcome * (semantic.experiences - 1)) + 
                                    memory.emotionalTone) / semantic.experiences;
            semantic.associatedEmotions.push(memory.emotionalTone);
            
            // Track resource associations
            memory.resourcesInvolved.forEach(resource => {
                const count = semantic.commonResources.get(resource) || 0;
                semantic.commonResources.set(resource, count + 1);
            });
            
            // Track people associations
            memory.peopleInvolved.forEach(person => {
                const count = semantic.commonPeople.get(person) || 0;
                semantic.commonPeople.set(person, count + 1);
            });
        }
    }
    
    // Recall relevant memories based on current situation
    recallRelevantMemories(context, maxMemories = 5) {
        const relevantMemories = this.memory.episodic.filter(memory => {
            // Same context
            if (memory.context === context) return true;
            
            // Similar location (within 3 tiles)
            const distance = Math.abs(memory.location.x - this.x) + Math.abs(memory.location.y - this.y);
            if (distance <= 3) return true;
            
            // Similar needs state
            const currentUrgentNeed = this.getMostUrgentNeed();
            const memoryUrgentNeed = Object.entries(memory.needs)
                .reduce((min, [need, value]) => value < min.value ? {need, value} : min, 
                       {need: 'hunger', value: 100});
            if (currentUrgentNeed.need === memoryUrgentNeed.need) return true;
            
            // Contains relevant people
            const nearbyNPCs = this.getCurrentNearbyNPCs();
            if (memory.peopleInvolved.some(person => 
                nearbyNPCs.some(npc => npc.name.toLowerCase() === person.toLowerCase()))) {
                return true;
            }
            
            return false;
        });
        
        // Sort by significance and recency
        relevantMemories.sort((a, b) => {
            const aScore = a.significance * 0.7 + (Date.now() - a.timestamp) / 1000000 * 0.3;
            const bScore = b.significance * 0.7 + (Date.now() - b.timestamp) / 1000000 * 0.3;
            return bScore - aScore;
        });
        
        // Mark as recalled
        const selectedMemories = relevantMemories.slice(0, maxMemories);
        selectedMemories.forEach(memory => memory.recalled += 1);
        
        return selectedMemories;
    }
    
    // Get current nearby NPCs (helper method)
    getCurrentNearbyNPCs() {
        // This would be passed from the game loop, but for now we'll return empty
        // In actual implementation, this would need the mapGenerator reference
        return [];
    }
    
    // Learn from success or failure
    recordOutcome(activity, success, context = null, details = null) {
        const outcomeKey = context ? `${activity}_${context}` : activity;
        
        if (!this.learning.successStrategies.has(outcomeKey)) {
            this.learning.successStrategies.set(outcomeKey, {
                attempts: 0,
                successes: 0,
                successRate: 0,
                bestConditions: [],
                worstConditions: [],
                patterns: new Map()
            });
        }
        
        const strategy = this.learning.successStrategies.get(outcomeKey);
        strategy.attempts += 1;
        
        if (success) {
            strategy.successes += 1;
            strategy.bestConditions.push({
                timestamp: Date.now(),
                location: { x: this.x, y: this.y },
                health: this.health,
                needs: { ...this.needs },
                details: details
            });
        } else {
            strategy.worstConditions.push({
                timestamp: Date.now(),
                location: { x: this.x, y: this.y },
                health: this.health,
                needs: { ...this.needs },
                details: details
            });
            
            // Analyze what went wrong
            this.analyzeFailure(activity, context, details);
        }
        
        strategy.successRate = strategy.successes / strategy.attempts;
        
        // Create memorable experience
        const outcomeThought = success ? 
            `I successfully ${activity}${context ? ' in ' + context : ''}!` :
            `I failed at ${activity}${context ? ' in ' + context : ''}. I need to learn from this.`;
        
        this.createEpisodicMemory(outcomeThought, activity, success ? 0.6 : 0.8);
    }
    
    // Analyze failure to learn from mistakes
    analyzeFailure(activity, context, details) {
        const failureKey = `${activity}_failure`;
        
        if (!this.learning.failureAnalysis.has(failureKey)) {
            this.learning.failureAnalysis.set(failureKey, {
                failures: 0,
                commonCauses: new Map(),
                patterns: [],
                lessonLearned: false
            });
        }
        
        const analysis = this.learning.failureAnalysis.get(failureKey);
        analysis.failures += 1;
        
        // Identify likely causes based on current state
        let probableCause = 'unknown';
        if (this.health < 30) probableCause = 'low_health';
        else if (this.needs.hunger < 20) probableCause = 'hunger';
        else if (this.needs.thirst < 20) probableCause = 'thirst';
        else if (this.inventory.length === 0) probableCause = 'no_resources';
        else if (details) probableCause = details;
        
        const causeCount = analysis.commonCauses.get(probableCause) || 0;
        analysis.commonCauses.set(probableCause, causeCount + 1);
        
        // Learn lesson after multiple failures
        if (analysis.failures >= 3 && !analysis.lessonLearned) {
            const mostCommonCause = Array.from(analysis.commonCauses.entries())
                .reduce((max, [cause, count]) => count > max.count ? {cause, count} : max, 
                       {cause: 'unknown', count: 0});
            
            // No hardcoded thoughts
            analysis.lessonLearned = true;
            
            // Add to curiosity targets for future learning
            this.learning.curiosityTargets.add(`solve_${mostCommonCause.cause}`);
        }
    }
    
    // Get success rate for an activity
    getSuccessRate(activity, context = null) {
        const outcomeKey = context ? `${activity}_${context}` : activity;
        const strategy = this.learning.successStrategies.get(outcomeKey);
        return strategy ? strategy.successRate : 0.5; // Default neutral if no experience
    }
    
    // Check if we should try an activity based on past experience
    shouldAttemptActivity(activity, context = null) {
        const successRate = this.getSuccessRate(activity, context);
        const urgentNeed = this.getMostUrgentNeed();
        
        // More willing to try risky activities when desperate
        const desperationBonus = urgentNeed.urgency > 80 ? 0.3 : 0;
        const personalityFactor = this.attributes.curiosity / 100 * 0.2;
        
        return (successRate + desperationBonus + personalityFactor) > 0.4;
    }
    
    // Determine most urgent need (lowest value = most urgent)
    getMostUrgentNeed() {
        let minNeed = 100;
        let urgentNeed = null;
        
        // Check basic survival needs first
        for (const [need, value] of Object.entries(this.needs)) {
            if (value < minNeed) {
                minNeed = value;
                urgentNeed = need;
            }
        }
        
        // If all basic needs are satisfied (>50), consider higher-order needs
        const allBasicNeedsMet = Object.values(this.needs).every(value => value > 50);
        
        if (allBasicNeedsMet) {
            // Calculate progression needs based on experience and attributes
            const progressionNeeds = {
                experimentation: Math.max(10, 100 - (this.experimentCount * 15) - (this.attributes.curiosity * 0.5)),
                learning: Math.max(10, 100 - (this.experiencePoints * 2) - (this.attributes.intelligence * 0.5)),
                stockpiling: Math.max(10, 100 - (this.getTotalInventoryCount() * 6) - (this.attributes.perception * 0.5)),
                crafting: Math.max(10, 100 - (this.getUniqueCraftedItems() * 20) - (this.attributes.creativity * 0.5)),
                social: Math.max(10, 100 - (this.socialSystems.reputation * 80) - (this.attributes.social * 0.5))
            };
            
            // Find most urgent progression need
            for (const [need, value] of Object.entries(progressionNeeds)) {
                if (100 - value > 100 - minNeed) { // Higher urgency than basic needs
                    minNeed = value;
                    urgentNeed = need;
                }
            }
        }
        
        return { need: urgentNeed, urgency: 100 - minNeed };
    }
    
    // Helper methods for progression needs calculation
    getTotalInventoryCount() {
        return this.inventory.reduce((total, item) => total + (item.quantity || 1), 0);
    }
    
    getUniqueCraftedItems() {
        const uniqueTypes = new Set();
        this.memory.episodic.forEach(memory => {
            if (memory.action === 'crafted' && memory.item) {
                uniqueTypes.add(memory.item.type || memory.item);
            }
        });
        return uniqueTypes.size;
    }
    
    // TRUE AI decision making - powered by GPT-4o-mini!
    async makeDecision(mapGenerator) {
        console.log(`[AI] ${this.name} makeDecision() called - needsDecision: ${this.needsDecision}`);
        
        // Only make decisions when explicitly needed (event-driven)
        if (!this.needsDecision) {
            console.log(`[AI] ${this.name} needsDecision is false, returning early`);
            return;
        }
        
        // CRITICAL: Dead NPCs don't make decisions!
        if (this.health <= 0) {
            console.log(`[AI] ${this.name} is dead, returning early`);
            this.currentAction = 'dead';
            this.needsDecision = false;
            return;
        }
        
        console.log(`[AI] ${this.name} getting most urgent need...`);
        
        // Needs are already updated in updateAI()
        
        // Get most urgent need
        const urgentNeed = this.getMostUrgentNeed();
        console.log(`[AI] ${this.name} urgent need: ${urgentNeed.need} (urgency: ${urgentNeed.urgency})`);
        
        console.log(`[AI] ${this.name} checking AdvancedAIService availability...`);
        
        // DEBUG: Log decision making process for low health NPCs (but not dead ones)
        if (this.health < 30 && this.health > 0) {
            console.log(`[DEBUG] ${this.name} - Health: ${Math.round(this.health)}, Needs:`, {
                hunger: Math.round(this.needs.hunger),
                thirst: Math.round(this.needs.thirst),
                shelter: Math.round(this.needs.shelter),
                warmth: Math.round(this.needs.warmth),
                safety: Math.round(this.needs.safety)
            });
            console.log(`[DEBUG] ${this.name} - Most urgent: ${urgentNeed.need} (${Math.round(urgentNeed.urgency)}), Action: ${this.currentAction}`);
        }
        
        // AI ALWAYS DECIDES - no fallbacks, no scripted behavior
        if (window.AdvancedAIService || window.AIService) {
            console.log(`[AI] ${this.name} making AI decision (urgency: ${Math.round(urgentNeed.urgency)}, health: ${Math.round(this.health)})`);
            try {
                const startTime = Date.now();
                await this.makeAIDecision(mapGenerator, urgentNeed);
                const endTime = Date.now();
                this.needsDecision = false; // Decision made, wait for next trigger
                console.log(`[AI] ${this.name} completed AI decision in ${endTime - startTime}ms`);
                return;
            } catch (error) {
                console.log(`[AI] AI decision failed for ${this.name}:`, error);
                // Retry AI decision instead of falling back
                try {
                    console.log(`[AI] ${this.name} retrying AI decision...`);
                    await this.makeAIDecision(mapGenerator, urgentNeed);
                    this.needsDecision = false; // Decision made, wait for next trigger
                    return;
                } catch (retryError) {
                    console.log(`[AI] ${this.name} AI retry failed:`, retryError);
                    // AI failed twice - trigger a new decision
                    this.clearIdleTimeout(); // Clear idle timeout when changing action
                    this.currentAction = 'idle';
                    // No hardcoded thoughts
                    this.triggerDecision('ai_retry_failed');
                }
            }
        } else {
            console.log(`[ERROR] ${this.name} - No AI service available! NPCs cannot function without AI.`);
            this.clearIdleTimeout(); // Clear idle timeout when changing action
            this.currentAction = 'idle';
            // No hardcoded thoughts
            this.needsDecision = false;
        }
    }
    
    // Evaluate whether to interact with another NPC based on contextual needs
    evaluateInteractionNeed(targetNPC, mapGenerator) {
        // Don't interact if we just talked to them recently
        const recentInteraction = this.socialSystems.recentInteractions.find(
            interaction => interaction.with === targetNPC.name && 
            Date.now() - interaction.time < 120000 // 2 minutes
        );
        if (recentInteraction) {
            return { interact: false, reason: 'recently interacted' };
        }
        
        // Consider reputation when deciding to interact
        const theirReputation = targetNPC.calculateNetworkReputation(mapGenerator);
        const reputationThreshold = 0.3; // Avoid NPCs with very low reputation
        
        if (theirReputation < reputationThreshold) {
            return { interact: false, reason: 'reputation concerns' };
        }
        
        // Check for urgent needs that this NPC might help with
        const urgentNeed = this.getMostUrgentNeed();
        
        // Need resources they might have
        if (urgentNeed.urgency > 70) {
            const neededItemType = this.getNeededItemType(urgentNeed.need);
            const hasNeededItem = targetNPC.inventory.some(item => 
                item.type === neededItemType && (item.quantity || 1) > 1
            );
            if (hasNeededItem) {
                return { interact: true, reason: 'need help with ' + urgentNeed.need };
            }
        }
        
        // Have surplus items they might want
        if (this.inventory.length > 6) {
            const surplusItems = this.getSurplusItems();
            const theirNeed = targetNPC.getMostUrgentNeed();
            if (theirNeed.urgency > 50) {
                const canHelp = surplusItems.some(item => 
                    item.type === this.getNeededItemType(theirNeed.need)
                );
                if (canHelp) {
                    return { interact: true, reason: 'offer help with ' + theirNeed.need };
                }
            }
        }
        
        // Want to share important information
        if (this.hasImportantInformation(targetNPC)) {
            return { interact: true, reason: 'share important information' };
        }
        
        // Lonely and seeking social interaction (high social need, low recent interactions)
        const socialNeed = this.attributes.social / 100;
        const recentSocialCount = this.socialSystems.recentInteractions.filter(
            interaction => Date.now() - interaction.time < 300000 // 5 minutes
        ).length;
        
        if (socialNeed > 0.7 && recentSocialCount === 0 && Math.random() < socialNeed) {
            return { interact: true, reason: 'seek social interaction' };
        }
        
        // Check relationship status - want to improve bad relationships
        const relationship = this.detailedRelationships.get(targetNPC);
        if (relationship && relationship.trust < -0.2) {
            const willTryReconciliation = this.attributes.social > 60 && Math.random() < 0.3;
            if (willTryReconciliation) {
                return { interact: true, reason: 'attempt reconciliation' };
            }
        }
        
        // No compelling reason to interact
        return { interact: false, reason: 'no immediate need' };
    }
    
    // Get item type needed for a specific need
    getNeededItemType(need) {
        switch(need) {
            case 'hunger': return ['berries', 'herbs', 'meat'][Math.floor(Math.random() * 3)];
            case 'thirst': return 'water';
            case 'shelter': return 'wood';
            case 'warmth': return 'wood';
            case 'safety': return 'stone';
            default: return 'berries';
        }
    }
    
    // Get surplus items we could trade
    getSurplusItems() {
        return this.inventory.filter(item => {
            const value = this.assessItemValue(item);
            const quantity = item.quantity || 1;
            return value < 20 && quantity > 2; // Low personal value and high quantity
        });
    }
    
    // Check if we have important information to share
    hasImportantInformation(targetNPC) {
        // Share resource discoveries
        if (this.knowledge.resources.size > targetNPC.knowledge.resources.size) {
            return true;
        }
        
        // Share danger warnings
        if (this.socialSystems.recentInteractions.some(interaction => 
            interaction.type === 'conflict' && Date.now() - interaction.time < 600000
        )) {
            return true;
        }
        
        // Share economic opportunities
        if (this.economicSystems.tradeHistory.length > targetNPC.economicSystems.tradeHistory.length + 2) {
            return true;
        }
        
        return false;
    }
    
    // Evaluate whether to gather a resource based on need and context
    evaluateResourceGatheringNeed(resource) {
        // Always gather if inventory has space and we have urgent matching need
        if (this.inventory.length < this.maxInventorySize) {
            const urgentNeed = this.getMostUrgentNeed();
            
            // High urgency for matching resource type
            if (urgentNeed.urgency > 80) {
                const neededType = this.getNeededItemType(urgentNeed.need);
                if (resource.type === neededType || (Array.isArray(neededType) && neededType.includes(resource.type))) {
                    return { gather: true, reason: 'urgent need' };
                }
            }
            
            // Moderate urgency for matching resource type
            if (urgentNeed.urgency > 50) {
                const neededType = this.getNeededItemType(urgentNeed.need);
                if (resource.type === neededType || (Array.isArray(neededType) && neededType.includes(resource.type))) {
                    return { gather: true, reason: 'moderate need' };
                }
            }
            
            // Gather valuable resources even without immediate need (for trade)
            const resourceValue = this.assessResourceTradeValue(resource.type);
            if (resourceValue > 15 && this.economicSystems.tradeHistory.length > 2) {
                return { gather: true, reason: 'valuable for trade' };
            }
            
            // Gather unknown resources to learn about them
            if (!this.knowledge.resources.has(resource.type) && this.attributes.curiosity > 60) {
                return { gather: true, reason: 'curiosity about new resource' };
            }
            
            // Gather if we're a specialist in this resource type
            const isSpecialist = this.specialization.comparativeAdvantage.some(
                advantage => advantage.activity === resource.type + '_gathering' && advantage.advantage > 0.3
            );
            if (isSpecialist) {
                return { gather: true, reason: 'specialist expertise' };
            }
        }
        
        // Don't gather if inventory is full and resource isn't critical
        if (this.inventory.length >= this.maxInventorySize) {
            const urgentNeed = this.getMostUrgentNeed();
            if (urgentNeed.urgency > 90) {
                const neededType = this.getNeededItemType(urgentNeed.need);
                if (resource.type === neededType || (Array.isArray(neededType) && neededType.includes(resource.type))) {
                    return { gather: true, reason: 'critical need despite full inventory' };
                }
            }
        }
        
        return { gather: false, reason: 'no compelling need' };
    }
    
    // Assess trade value of a resource type
    assessResourceTradeValue(resourceType) {
        // Base values for different resource types
        const baseValues = {
            'berries': 8,
            'herbs': 6, 
            'meat': 15,
            'water': 10,
            'wood': 12,
            'stone': 10,
            'iron': 20
        };
        
        let value = baseValues[resourceType] || 5;
        
        // Increase value if we've successfully traded this type before
        const successfulTrades = this.economics.tradeHistory.filter(
            trade => trade.offered === resourceType && trade.success
        ).length;
        value += successfulTrades * 2;
        
        return value;
    }

    // === CONTEXTUAL ACTIVITY TRIGGERS ===
    
    // Should consider faction formation based on social conditions
    shouldConsiderFactionFormation(mapGenerator) {
        // Already in a faction
        const existingFaction = this.socialSystems.groupMemberships.find(group => group.type === 'faction');
        if (existingFaction) return false;
        
        // Need sufficient social skills and reputation
        if (this.attributes.social < 60 || this.socialSystems.reputation < 0.5) return false;
        
        // Look for ideological conflicts or shared interests
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 8 && 
            Math.abs(npc.y - this.y) <= 8 &&
            npc.health > 0
        );
        
        // Check for strong shared political views
        const sharedViewsCount = nearbyNPCs.filter(npc => {
            return this.socialSystems.politicalViews.some(myView => 
                npc.socialSystems.politicalViews.some(theirView => 
                    myView.topic === theirView.topic && 
                    Math.abs(myView.stance - theirView.stance) < 0.3
                )
            );
        }).length;
        
        // Form faction if multiple NPCs share views and there's been recent community activity
        return sharedViewsCount >= 2 && this.socialSystems.recentInteractions.length > 3;
    }
    
    // Should mediate disputes based on social role and conflicts
    shouldMediateDisputes(mapGenerator) {
        // Need social skills and good reputation
        if (this.attributes.social < 60 || this.socialSystems.reputation < 0.6) return false;
        
        // Look for active conflicts nearby
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 5 && 
            Math.abs(npc.y - this.y) <= 5 &&
            npc.health > 0
        );
        
        // Check for NPCs with negative relationships or recent conflicts
        for (let i = 0; i < nearbyNPCs.length; i++) {
            for (let j = i + 1; j < nearbyNPCs.length; j++) {
                const relationship1 = nearbyNPCs[i].detailedRelationships.get(nearbyNPCs[j]);
                const relationship2 = nearbyNPCs[j].detailedRelationships.get(nearbyNPCs[i]);
                
                if ((relationship1 && relationship1.trust < -0.2) || 
                    (relationship2 && relationship2.trust < -0.2)) {
                    return true; // Found conflict to mediate
                }
            }
        }
        
        return false;
    }
    
    // Should consider territory based on resources and competition
    shouldConsiderTerritory(mapGenerator) {
        // Need intelligence and some reputation
        if (this.attributes.intelligence < 50 || this.socialSystems.reputation < 0.4) return false;
        
        // Already have maximum territory claims
        if (this.socialSystems.territoryClaims && this.socialSystems.territoryClaims.length >= 2) return false;
        
        // Check if current area has valuable resources worth claiming
        const locationValue = this.assessLocationValue(this.x, this.y, mapGenerator);
        if (locationValue < 15) return false;
        
        // Check if there's competition for resources (other NPCs nearby)
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 6 && 
            Math.abs(npc.y - this.y) <= 6 &&
            npc.health > 0
        );
        
        // Consider territory if there are competing NPCs and valuable resources
        return nearbyNPCs.length >= 2 && this.inventory.length > 4;
    }
    
    // Should engage in advanced economics based on experience
    shouldEngageAdvancedEconomics(mapGenerator) {
        // Need intelligence and economic foundation
        if (this.attributes.intelligence < 60 || this.specialization.comparativeAdvantage.length === 0) return false;
        
        // Need sufficient trade experience
        if (this.economicSystems.tradeHistory.length < 3) return false;
        
        // Check for economic opportunities or problems
        const hasEconomicOpportunity = 
            this.hasSurplusGoods() || // Can lend
            this.getMostUrgentNeed().urgency > 70 || // Need to borrow
            this.economicSystems.tradeHistory.length > 5; // Experienced enough for currency/markets
        
        if (!hasEconomicOpportunity) return false;
        
        // Look for other economically active NPCs
        const nearbyTraders = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 6 && 
            Math.abs(npc.y - this.y) <= 6 &&
            npc.health > 0 &&
            npc.economicSystems.tradeHistory.length > 2
        );
        
        return nearbyTraders.length > 0;
    }

    // Trigger AI decision when events occur (event-driven system)
    // Clear idle timeout when action changes
    clearIdleTimeout() {
        if (this.idleTimeout) {
            clearTimeout(this.idleTimeout);
            this.idleTimeout = null;
        }
    }
    
    triggerDecision(reason = 'unknown') {
        // Don't trigger decisions when game is paused
        // Try multiple ways to access the mapGenerator
        const mapGen = window.mapGenerator || (typeof mapGenerator !== 'undefined' ? mapGenerator : null);
        if (mapGen && !mapGen.simulationRunning) {
            console.log(`[AI] ${this.name} decision blocked - game paused`);
            return;
        }
        
        // Don't trigger decisions too frequently (minimum 3 second cooldown)
        // EXCEPT for critical situations AND natural action progressions
        const isCritical = reason.includes('critical') || this.health < 20 || this.needs.hunger < 10 || this.needs.thirst < 10;
        const isNaturalProgression = reason === 'action_completed' || reason === 'reached_target';
        const isMovementRelated = reason === 'target_unreachable' || reason === 'stuck' || reason === 'pathfinding';
        const isLowUrgency = reason.includes('curiosity') || reason.includes('exploration');
        
        const shouldBypassFrequency = isCritical || isNaturalProgression || isMovementRelated;
        
        // Different frequency limits for different types of decisions
        let frequencyLimit = 3000; // Default 3 seconds
        if (isLowUrgency) {
            frequencyLimit = 5000; // 5 seconds for low-priority decisions like curiosity
        } else if (isMovementRelated) {
            frequencyLimit = 1000; // 1 second for movement-related decisions
        } else if (isCritical) {
            frequencyLimit = 0; // No limit for critical decisions
        }
        
        if (!shouldBypassFrequency && this.lastDecisionTime && Date.now() - this.lastDecisionTime < frequencyLimit) {
            console.log(`[AI] ${this.name} decision blocked - too frequent (${reason}) - cooldown: ${frequencyLimit}ms`);
            return;
        } else if (shouldBypassFrequency) {
            console.log(`[AI] ${this.name} bypassing frequency limit - ${isCritical ? 'critical' : isNaturalProgression ? 'natural progression' : 'movement issue'} (${reason})`);
        }
        
        // Extra cooldown after timeout resets (10 second cooldown)
        if (this.lastTimeoutReset && Date.now() - this.lastTimeoutReset < 10000) {
            console.log(`[AI] ${this.name} decision blocked - timeout cooldown active (${reason})`);
            return;
        }
        
        if (!this.needsDecision) {
            console.log(`[AI] ${this.name} decision triggered: ${reason}`);
            this.needsDecision = true;
            this.lastDecisionTime = Date.now();
        }
    }
    
    // Check if situation has changed significantly enough to warrant a new decision
    checkForSignificantChanges(mapGenerator) {
        // Environmental pressure awareness - react to scarcity
        const currentSeason = mapGenerator.environmentalPressures.currentSeason;
        if (currentSeason === 'winter' && this.needs.warmth < 30) {
            this.triggerDecision('seasonal survival - winter warmth needed');
            return;
        }
        
        // Check for severe resource scarcity that affects behavior
        if (mapGenerator.isResourceScarce('berries') && this.needs.hunger < 50) {
            this.triggerDecision('food scarcity - urgent foraging needed');
            return;
        }
        
        if (mapGenerator.isResourceScarce('water') && this.needs.thirst < 60) {
            this.triggerDecision('water scarcity - urgent search needed');
            return;
        }
        
        // Health is critically low (< 20)
        if (this.health < 20) {
            this.triggerDecision('critical health');
            return;
        }
        
        // Any need is extremely urgent (< 10)
        const criticalNeeds = Object.entries(this.needs).filter(([need, value]) => value < 10);
        if (criticalNeeds.length > 0) {
            this.triggerDecision(`critical need: ${criticalNeeds[0][0]}`);
            return;
        }
        
        // Spotted another NPC nearby (within communication range)
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= this.communicationRange && 
            Math.abs(npc.y - this.y) <= this.communicationRange
        );
        
        // Contextual interaction logic instead of random chance
        if (nearbyNPCs.length > 0) {
            const shouldInteract = this.evaluateInteractionNeed(nearbyNPCs[0], mapGenerator);
            if (shouldInteract.interact) {
                this.triggerDecision(`${shouldInteract.reason} with ${nearbyNPCs[0].name}`);
                return;
            }
        }
        
        // Found new resources at current location
        const currentResources = mapGenerator.resources[this.y] && mapGenerator.resources[this.y][this.x];
        if (currentResources && currentResources.quantity > 0) {
            const shouldGatherResource = this.evaluateResourceGatheringNeed(currentResources);
            if (shouldGatherResource.gather) {
                this.triggerDecision(`${shouldGatherResource.reason}: ${currentResources.type}`);
                return;
            }
        }
    }
    
    // === ECONOMIC SYSTEMS ===
    
    // Assess personal value of an item based on current needs and experience
    assessItemValue(item) {
        let baseValue = 10; // Starting value
        
        // Value based on current needs
        if (item.type === 'berries' || item.type === 'herbs' || item.type === 'meat') {
            baseValue += (100 - this.needs.hunger) * 0.8; // More valuable when hungry
        } else if (item.type === 'water') {
            baseValue += (100 - this.needs.thirst) * 1.0; // Critical for survival
        } else if (item.type === 'wood' || item.type === 'stone') {
            baseValue += (100 - this.needs.shelter) * 0.3; // Building materials
        }
        
        // Adjust for personal experience and preferences
        const experience = this.knowledge.materialExperience.get(item.type) || 0;
        baseValue += experience * 2; // More valuable if we know how to use it well
        
        // Rarity increases value (based on how often we see this item)
        const observations = this.knowledge.marketObservations.get(item.type) || { scarcity: 50 };
        baseValue += observations.scarcity * 0.5;
        
        // Personal trait modifiers
        if (this.attributes.creativity > 70 && item.type !== 'water' && item.type !== 'berries') {
            baseValue += 15; // Creative NPCs value materials for experimentation
        }
        
        // Store this assessment for future reference
        this.economics.personalValueMap.set(item.type, Math.round(baseValue));
        
        return Math.round(baseValue);
    }
    
    // Identify items we have surplus of vs. items we need
    updateEconomicNeeds() {
        this.economics.surplusItems = [];
        this.economics.wantedItems = [];
        
        // Count inventory items
        const itemCounts = new Map();
        this.inventory.forEach(item => {
            itemCounts.set(item.type, (itemCounts.get(item.type) || 0) + 1);
        });
        
        // Identify surplus (more than we typically need)
        itemCounts.forEach((count, itemType) => {
            if (count > 3) { // Arbitrary surplus threshold
                this.economics.surplusItems.push({
                    type: itemType,
                    quantity: count - 2, // Keep 2, trade the rest
                    value: this.assessItemValue({ type: itemType })
                });
            }
        });
        
        // Identify needs based on current situation
        if (this.needs.hunger < 40) {
            this.economics.wantedItems.push({
                type: 'food',
                urgency: 100 - this.needs.hunger,
                maxValue: 80 // Willing to pay high for food when hungry
            });
        }
        
        if (this.needs.thirst < 30) {
            this.economics.wantedItems.push({
                type: 'water',
                urgency: 100 - this.needs.thirst,
                maxValue: 100 // Water is always critical
            });
        }
        
        if (this.needs.shelter < 50 && !itemCounts.has('wood') && !itemCounts.has('stone')) {
            this.economics.wantedItems.push({
                type: 'building_materials',
                urgency: 100 - this.needs.shelter,
                maxValue: 40
            });
        }
    }
    
    // Recognize potential trades with nearby NPCs
    identifyTradeOpportunities(mapGenerator) {
        this.updateEconomicNeeds();
        
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 3 && 
            Math.abs(npc.y - this.y) <= 3
        );
        
        const opportunities = [];
        
        nearbyNPCs.forEach(otherNPC => {
            otherNPC.updateEconomicNeeds();
            
            // Check if they want what we have surplus of
            this.economics.surplusItems.forEach(ourSurplus => {
                otherNPC.economics.wantedItems.forEach(theirWant => {
                    if (this.itemsMatch(ourSurplus.type, theirWant.type)) {
                        // Check if they have something we want
                        otherNPC.economics.surplusItems.forEach(theirSurplus => {
                            this.economics.wantedItems.forEach(ourWant => {
                                if (this.itemsMatch(theirSurplus.type, ourWant.type)) {
                                    opportunities.push({
                                        partner: otherNPC,
                                        offer: ourSurplus,
                                        want: theirSurplus,
                                        mutualBenefit: ourWant.urgency + theirWant.urgency
                                    });
                                }
                            });
                        });
                    }
                });
            });
        });
        
        return opportunities.sort((a, b) => b.mutualBenefit - a.mutualBenefit);
    }
    
    // Check if item types match for trading purposes
    itemsMatch(type1, type2) {
        if (type1 === type2) return true;
        
        // Food category matching
        const foodTypes = ['berries', 'herbs', 'meat'];
        if (type2 === 'food' && foodTypes.includes(type1)) return true;
        if (type1 === 'food' && foodTypes.includes(type2)) return true;
        
        // Building materials matching
        const buildingTypes = ['wood', 'stone'];
        if (type2 === 'building_materials' && buildingTypes.includes(type1)) return true;
        if (type1 === 'building_materials' && buildingTypes.includes(type2)) return true;
        
        return false;
    }
    
    // Execute a trade with another NPC
    async executeTrade(partner, ourOffer, theirOffer, mapGenerator) {
        try {
            // AI-powered trade negotiation
            const tradeResult = await this.negotiateTrade(partner, ourOffer, theirOffer);
            
            if (tradeResult.success) {
                // Execute the actual item exchange
                this.performItemExchange(partner, ourOffer, theirOffer);
                
                // Record trade history
                this.recordTrade(partner, ourOffer, theirOffer, true);
                partner.recordTrade(this, theirOffer, ourOffer, true);
                
                // Update barter skills
                this.economics.barterSkill += 1;
                partner.economics.barterSkill += 1;
                
                // Update reputation through successful trade
                this.updateReputation('fair_trade', true, 'medium', partner);
                partner.updateReputation('fair_trade', true, 'medium', this);
                
                // Record consequential action for long-term tracking
                this.recordConsequentialAction('successful trade', 
                    `traded ${ourOffer.type} for ${theirOffer.type}`, 'medium', [partner]);
                partner.recordConsequentialAction('successful trade', 
                    `traded ${theirOffer.type} for ${ourOffer.type}`, 'medium', [this]);
                
                // Log successful trade
                mapGenerator.logEvent(
                    `${this.name} trades ${ourOffer.type} with ${partner.name} for ${theirOffer.type}`,
                    'economy',
                    this
                );
                
                // No hardcoded thoughts
                
                return true;
            }
        } catch (error) {
            console.log(`[TRADE] Trade failed between ${this.name} and ${partner.name}:`, error);
        }
        
        return false;
    }
    
    // AI-powered trade negotiation
    async negotiateTrade(partner, ourOffer, theirOffer) {
        if (!window.AdvancedAIService && !window.AIService) {
            // Simple fallback logic
            return { success: Math.random() > 0.3 };
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. You're negotiating a trade with ${partner.name}. Consider your needs, the value of items, and your relationship with them.`
                },
                {
                    role: "user",
                    content: `Trade proposal:
                    You give: ${ourOffer.type} (you value at ${ourOffer.value})
                    You get: ${theirOffer.type} (you need this urgency: ${this.economics.wantedItems.find(w => this.itemsMatch(w.type, theirOffer.type))?.urgency || 50})
                    
                    Your relationship with ${partner.name}: ${this.getRelationshipStatus(partner)}
                    Your barter experience: ${this.economics.barterSkill}
                    
                    Do you accept this trade? Reply "YES" or "NO" with brief reasoning.`
                }
            ];
            
            const aiService = window.AdvancedAIService || window.AIService;
            const response = await aiService.makeRequest(messages, 0.7, 50);
            const accept = response.toLowerCase().includes('yes');
            
            return { success: accept, reasoning: response };
        } catch (error) {
            return { success: Math.random() > 0.4 }; // Fallback
        }
    }
    
    // === SPECIALIZATION SYSTEMS ===
    
    // Track success/failure in different activities
    recordActivityResult(activity, success, quality = 50) {
        if (!this.specialization.skillSuccess.has(activity)) {
            this.specialization.skillSuccess.set(activity, {
                attempts: 0,
                successes: 0,
                averageQuality: 50,
                totalQuality: 0
            });
        }
        
        const skill = this.specialization.skillSuccess.get(activity);
        skill.attempts += 1;
        skill.totalQuality += quality;
        skill.averageQuality = skill.totalQuality / skill.attempts;
        
        if (success) {
            skill.successes += 1;
        }
        
        // Update comparative advantages
        this.updateComparativeAdvantages();
    }
    
    // Determine what this NPC is best at
    updateComparativeAdvantages() {
        const activities = Array.from(this.specialization.skillSuccess.entries());
        
        // Sort by success rate and quality
        const sortedSkills = activities
            .filter(([_, skill]) => skill.attempts >= 3) // Need minimum attempts
            .map(([activity, skill]) => ({
                activity,
                successRate: skill.successes / skill.attempts,
                quality: skill.averageQuality,
                score: (skill.successes / skill.attempts) * skill.averageQuality
            }))
            .sort((a, b) => b.score - a.score);
        
        this.specialization.comparativeAdvantage = sortedSkills.slice(0, 3); // Top 3 skills
    }
    
    // Observe other NPCs' activities and build reputation maps
    observeOtherNPCActivity(otherNPC, activity, success, quality) {
        if (!this.specialization.reputation.has(otherNPC.name)) {
            this.specialization.reputation.set(otherNPC.name, new Map());
        }
        
        const npcReputation = this.specialization.reputation.get(otherNPC.name);
        
        if (!npcReputation.has(activity)) {
            npcReputation.set(activity, {
                observed: 0,
                successes: 0,
                averageQuality: 50,
                totalQuality: 0
            });
        }
        
        const activityRep = npcReputation.get(activity);
        activityRep.observed += 1;
        activityRep.totalQuality += quality;
        activityRep.averageQuality = activityRep.totalQuality / activityRep.observed;
        
        if (success) {
            activityRep.successes += 1;
        }
    }
    
    // Find the best NPC for a specific task
    findSpecialist(activity, mapGenerator) {
        let bestNPC = null;
        let bestScore = 0;
        
        mapGenerator.npcs.forEach(npc => {
            if (npc === this) return;
            
            const reputation = this.specialization.reputation.get(npc.name);
            if (reputation && reputation.has(activity)) {
                const skill = reputation.get(activity);
                const score = (skill.successes / skill.observed) * skill.averageQuality;
                
                if (score > bestScore) {
                    bestScore = score;
                    bestNPC = npc;
                }
            }
        });
        
        return bestNPC;
    }
    
    // Helper methods for trading
    performItemExchange(partner, ourOffer, theirOffer) {
        // Remove our offered item
        const ourItemIndex = this.inventory.findIndex(item => item.type === ourOffer.type);
        if (ourItemIndex !== -1) {
            this.inventory.splice(ourItemIndex, 1);
        }
        
        // Remove their offered item
        const theirItemIndex = partner.inventory.findIndex(item => item.type === theirOffer.type);
        if (theirItemIndex !== -1) {
            const theirItem = partner.inventory.splice(theirItemIndex, 1)[0];
            this.inventory.push(theirItem);
        }
        
        // Add our item to their inventory
        partner.inventory.push({ type: ourOffer.type });
    }
    
    recordTrade(partner, ourOffer, theirOffer, success) {
        this.economics.tradeHistory.push({
            partner: partner.name,
            timestamp: Date.now(),
            gave: ourOffer,
            received: theirOffer,
            success: success
        });
    }
    
    getRelationshipStatus(otherNPC) {
        const relationship = this.socialSystems.detailedRelationships.get(otherNPC.name);
        if (!relationship) return 'neutral';
        
        const trust = relationship.trust || 50;
        if (trust > 80) return 'trusted friend';
        if (trust > 60) return 'friendly';
        if (trust < 30) return 'distrusted';
        return 'neutral';
    }
    
    // Attempt to execute a trade with nearby NPCs
    async attemptTrade(mapGenerator) {
        const tradeOpportunities = this.identifyTradeOpportunities(mapGenerator);
        
        if (tradeOpportunities.length > 0) {
            const bestOpportunity = tradeOpportunities[0]; // Highest mutual benefit
            
            const success = await this.executeTrade(
                bestOpportunity.partner,
                bestOpportunity.offer,
                bestOpportunity.want,
                mapGenerator
            );
            
            if (success) {
                this.currentAction = 'idle';
                this.triggerDecision('completed trade');
            } else {
                this.addThought(`${bestOpportunity.partner.name} wasn't interested in trading.`);
                this.currentAction = 'idle';
                this.triggerDecision('trade_rejected');
            }
        } else {
            this.addThought("No good trade opportunities right now.");
            this.currentAction = 'idle';
            this.triggerDecision('no_trade_opportunities');
        }
    }
    
    // === ABSTRACT CONCEPT CREATION ===
    
    // Create or evolve abstract concepts through AI reasoning
    async developAbstractConcept(conceptType, context, mapGenerator) {
        if (!window.AIService) return null;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, a primitive human developing abstract thinking. Your intelligence is ${this.attributes.intelligence}/100. You're beginning to think about concepts beyond physical objects.`
                },
                {
                    role: "user",
                    content: `Context: ${context}
                    
                    You're starting to think about ${conceptType}. Based on your experiences and observations, what abstract concept or system might emerge?
                    
                    Examples of abstract thinking:
                    - "Maybe we need something to represent value when trading"
                    - "We could organize tasks better if someone leads"
                    - "What if we agreed on rules for sharing resources?"
                    
                    Describe your emerging concept in 1-2 sentences, like a real person having an insight.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 100);
            
            // Store the concept
            this.knowledge.conceptual.set(conceptType, {
                description: response,
                createdTime: Date.now(),
                confidence: Math.random() * 0.5 + 0.3, // 30-80% confidence
                applications: []
            });
            
            this.addThought(response);
            
            // Log significant conceptual breakthroughs
            if (Math.random() < 0.3) {
                mapGenerator.logEvent(
                    `${this.name} develops new concept: "${response}"`,
                    'innovation',
                    this
                );
            }
            
            return response;
        } catch (error) {
            return null;
        }
    }
    
    // Recognize when abstract concepts might be needed
    checkForConceptualNeeds(mapGenerator) {
        // Currency concept - when trade becomes frequent
        if (this.economics.tradeHistory.length >= 3 && !this.knowledge.conceptual.has('currency')) {
            this.developAbstractConcept('currency', 
                `I've made ${this.economics.tradeHistory.length} trades recently. Trading would be easier with a standard way to represent value.`, 
                mapGenerator);
        }
        
        // Leadership concept - when group coordination is needed
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && Math.abs(npc.x - this.x) <= 5 && Math.abs(npc.y - this.y) <= 5
        );
        
        if (nearbyNPCs.length >= 2 && !this.knowledge.conceptual.has('leadership')) {
            this.developAbstractConcept('leadership',
                `There are ${nearbyNPCs.length + 1} of us in this area. We could accomplish more with better coordination.`,
                mapGenerator);
        }
        
        // Specialization concept - when skill differences become apparent
        if (this.specialization.comparativeAdvantage.length > 0 && !this.knowledge.conceptual.has('roles')) {
            const myBestSkill = this.specialization.comparativeAdvantage[0];
            this.developAbstractConcept('roles',
                `I'm particularly good at ${myBestSkill.activity}. Maybe different people should focus on what they do best.`,
                mapGenerator);
        }
    }
    
    // === ENHANCED SOCIAL SYSTEMS ===
    
    // Update social observations and relationships
    updateSocialObservations(mapGenerator) {
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && Math.abs(npc.x - this.x) <= 4 && Math.abs(npc.y - this.y) <= 4
        );
        
        nearbyNPCs.forEach(otherNPC => {
            this.updateRelationship(otherNPC);
            this.observeNPCSkills(otherNPC);
        });
    }
    
    // Enhance relationship tracking
    updateRelationship(otherNPC) {
        if (!this.socialSystems.detailedRelationships.has(otherNPC.name)) {
            this.socialSystems.detailedRelationships.set(otherNPC.name, {
                trust: 50,
                respect: 50,
                cooperation: 0,
                lastInteraction: 0,
                sharedExperiences: [],
                conflictHistory: [],
                favorsDone: 0,
                favorsReceived: 0
            });
        }
        
        const relationship = this.socialSystems.detailedRelationships.get(otherNPC.name);
        
        // Proximity increases familiarity
        relationship.trust += 0.1;
        relationship.trust = Math.min(100, relationship.trust);
        
        // Update last interaction
        relationship.lastInteraction = Date.now();
    }
    
    // Observe other NPCs' activities and skills
    observeNPCSkills(otherNPC) {
        if (otherNPC.currentAction && otherNPC.currentAction !== 'idle') {
            const activity = otherNPC.currentAction.replace('seeking_', '').replace('_', ' ');
            const quality = Math.random() * 100; // Observed quality
            const success = Math.random() > 0.3; // Assume most activities succeed
            
            this.observeOtherNPCActivity(otherNPC, activity, success, quality);
        }
    }
    
    // === REPUTATION PROPAGATION SYSTEM ===
    
    // Update reputation based on actions and propagate through network
    updateReputation(action, success, impact = 'medium', witness = null) {
        const reputationChange = this.calculateReputationChange(action, success, impact);
        this.socialSystems.reputation = Math.max(0, Math.min(1, this.socialSystems.reputation + reputationChange));
        
        // Propagate reputation change through social network
        if (witness) {
            this.propagateReputationChange(witness, action, success, reputationChange);
        }
    }
    
    // Calculate how much reputation should change based on an action
    calculateReputationChange(action, success, impact) {
        let baseChange = success ? 0.05 : -0.03;
        
        // Scale by impact magnitude
        const impactMultiplier = {
            'small': 0.5,
            'medium': 1.0,
            'large': 2.0,
            'major': 3.0
        };
        
        baseChange *= (impactMultiplier[impact] || 1.0);
        
        // Action-specific modifiers
        const actionModifiers = {
            'helping': 1.5,
            'sharing': 1.3,
            'innovative_success': 2.0,
            'leadership': 1.8,
            'betrayal': -3.0,
            'stealing': -2.5,
            'fighting': -1.5
        };
        
        baseChange *= (actionModifiers[action] || 1.0);
        
        return baseChange;
    }
    
    // Propagate reputation changes through social network
    propagateReputationChange(witness, action, success, change) {
        // Witness updates their opinion of this NPC
        if (!this.socialSystems.personalOpinions.has(witness.name)) {
            this.socialSystems.personalOpinions.set(witness.name, {
                respect: 0.5,
                trust: 0.5,
                competence: 0.5,
                reliability: 0.5
            });
        }
        
        const opinion = this.socialSystems.personalOpinions.get(witness.name);
        opinion.competence += change * 0.8;
        opinion.reliability += success ? change * 0.6 : change * -0.4;
        
        // Witness may share this information with others
        if (Math.random() < 0.3) { // 30% chance to gossip
            this.propagateGossip(witness, action, success, change);
        }
    }
    
    // Spread reputation information through gossip
    propagateGossip(gossiper, action, success, originalChange, mapGenerator) {
        if (!mapGenerator) return;
        
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && npc !== gossiper &&
            Math.abs(npc.x - gossiper.x) <= 3 && 
            Math.abs(npc.y - gossiper.y) <= 3
        );
        
        nearbyNPCs.forEach(listener => {
            // Gossip degrades information quality
            const degradedChange = originalChange * (0.6 + Math.random() * 0.3); // 60-90% of original
            
            // Update listener's opinion based on second-hand information
            if (!listener.socialSystems.reputationNetwork.has(this.name)) {
                listener.socialSystems.reputationNetwork.set(this.name, {
                    directKnowledge: 0.5,
                    secondHandInfo: 0.5,
                    trustworthiness: 0.5,
                    competence: 0.5
                });
            }
            
            const networkRep = listener.socialSystems.reputationNetwork.get(this.name);
            networkRep.secondHandInfo += degradedChange * 0.5;
            networkRep.secondHandInfo = Math.max(0, Math.min(1, networkRep.secondHandInfo));
            
            // Adjust overall opinion based on both direct and indirect knowledge
            const combinedRep = (networkRep.directKnowledge * 0.7) + (networkRep.secondHandInfo * 0.3);
            listener.socialSystems.trustLevel = Math.max(0, Math.min(1, combinedRep));
        });
    }
    
    // Calculate overall reputation from network
    calculateNetworkReputation(mapGenerator) {
        if (!mapGenerator) return this.socialSystems.reputation;
        
        let totalOpinion = 0;
        let opinionCount = 0;
        
        mapGenerator.npcs.forEach(npc => {
            if (npc === this) return;
            
            // Check if they have an opinion of this NPC
            if (npc.socialSystems.reputationNetwork.has(this.name)) {
                const opinion = npc.socialSystems.reputationNetwork.get(this.name);
                const combinedOpinion = (opinion.directKnowledge * 0.7) + (opinion.secondHandInfo * 0.3);
                
                totalOpinion += combinedOpinion;
                opinionCount++;
            }
        });
        
        if (opinionCount === 0) return this.socialSystems.reputation;
        
        // Average community opinion with personal reputation
        const networkRep = totalOpinion / opinionCount;
        return (this.socialSystems.reputation * 0.6) + (networkRep * 0.4);
    }
    
    // === CONSEQUENCE SYSTEMS FOR LONG-TERM IMPACT ===
    
    // Record a significant action and its potential consequences
    recordConsequentialAction(action, context, impact = 'medium', affectedNPCs = []) {
        const actionRecord = {
            action: action,
            context: context,
            timestamp: Date.now(),
            impact: impact,
            affectedNPCs: affectedNPCs.map(npc => npc.name),
            location: { x: this.x, y: this.y },
            circumstances: this.getCurrentCircumstances()
        };
        
        this.consequences.actions.push(actionRecord);
        
        // Track community influence based on how many NPCs were affected
        this.consequences.communityInfluence += affectedNPCs.length * this.getImpactWeight(impact);
        
        // Process immediate consequences
        this.processImmediateConsequences(actionRecord, affectedNPCs);
        
        return actionRecord;
    }
    
    // Get current circumstances for context
    getCurrentCircumstances() {
        return {
            health: this.health,
            reputation: this.socialSystems.reputation,
            needsUrgency: Math.max(...Object.values(this.needs).map(n => 100 - n)),
            resourceAvailability: this.inventory.length,
            socialConnections: this.socialSystems.recentInteractions.length
        };
    }
    
    // Get numerical weight for different impact levels
    getImpactWeight(impact) {
        const weights = {
            'small': 0.1,
            'medium': 0.3,
            'large': 0.6,
            'major': 1.0,
            'transformative': 2.0
        };
        return weights[impact] || 0.3;
    }
    
    // Process immediate consequences of an action
    processImmediateConsequences(actionRecord, affectedNPCs) {
        affectedNPCs.forEach(npc => {
            // Update their memory with this event
            npc.recordEpisodicMemory(
                `${this.name} ${actionRecord.action}`,
                actionRecord.context,
                this.calculateEmotionalTone(actionRecord.action, npc),
                [this.name],
                [],
                actionRecord.impact
            );
            
            // Update relationship consequences
            if (!this.consequences.relationships.has(npc.name)) {
                this.consequences.relationships.set(npc.name, []);
            }
            
            this.consequences.relationships.get(npc.name).push({
                action: actionRecord.action,
                impact: actionRecord.impact,
                timestamp: actionRecord.timestamp,
                relationshipChange: this.calculateRelationshipImpact(actionRecord.action, npc)
            });
        });
    }
    
    // Calculate emotional tone of an action for another NPC
    calculateEmotionalTone(action, targetNPC) {
        const actionEmotions = {
            'shared resources': 0.8,
            'helped with need': 0.9,
            'successful trade': 0.6,
            'innovative success': 0.7,
            'territorial claim': -0.3,
            'resource competition': -0.5,
            'conflict resolution': 0.8,
            'teaching': 0.6,
            'leadership': 0.4
        };
        
        let baseEmotion = actionEmotions[action] || 0;
        
        // Modify based on target NPC's current needs and personality
        if (targetNPC.needsDecision && baseEmotion > 0) {
            baseEmotion += 0.2; // More positive when they need help
        }
        
        if (targetNPC.attributes.social > 70 && action.includes('social')) {
            baseEmotion += 0.1; // Social NPCs appreciate social actions more
        }
        
        return Math.max(-1, Math.min(1, baseEmotion));
    }
    
    // Calculate impact of action on relationship
    calculateRelationshipImpact(action, targetNPC) {
        const actionImpacts = {
            'shared resources': 0.3,
            'helped with need': 0.5,
            'successful trade': 0.2,
            'innovative success': 0.1,
            'territorial claim': -0.4,
            'resource competition': -0.6,
            'conflict resolution': 0.4,
            'teaching': 0.3,
            'leadership': 0.2
        };
        
        return actionImpacts[action] || 0;
    }
    
    // Process long-term consequences that emerge over time
    processLongTermConsequences(mapGenerator) {
        this.consequences.actions.forEach(actionRecord => {
            const timeSinceAction = Date.now() - actionRecord.timestamp;
            const daysElapsed = timeSinceAction / (24 * 60 * 60 * 1000); // Convert to days
            
            // Process consequences that emerge after time has passed
            if (daysElapsed > 1 && !actionRecord.longTermProcessed) {
                this.emergeLongTermEffects(actionRecord, mapGenerator);
                actionRecord.longTermProcessed = true;
            }
        });
    }
    
    // Emerge long-term effects from past actions
    emergeLongTermEffects(actionRecord, mapGenerator) {
        const action = actionRecord.action;
        
        // Innovation consequences - innovations spread and influence others
        if (action === 'innovative success') {
            this.spreadInnovationInfluence(actionRecord, mapGenerator);
        }
        
        // Leadership consequences - successful leadership builds influence
        if (action === 'leadership' && actionRecord.impact !== 'small') {
            this.buildLeadershipLegacy(actionRecord, mapGenerator);
        }
        
        // Economic consequences - trade patterns influence community economy
        if (action === 'successful trade') {
            this.influenceTradePatterns(actionRecord, mapGenerator);
        }
        
        // Territorial consequences - claims affect resource distribution
        if (action === 'territorial claim') {
            this.shapeResourceAccess(actionRecord, mapGenerator);
        }
        
        // Social consequences - conflict resolution affects community norms
        if (action === 'conflict resolution') {
            this.establishSocialNorms(actionRecord, mapGenerator);
        }
    }
    
    // Spread innovation influence to other NPCs
    spreadInnovationInfluence(actionRecord, mapGenerator) {
        const innovation = this.consequences.innovations.find(i => 
            Math.abs(i.timestamp - actionRecord.timestamp) < 1000
        );
        
        if (innovation) {
            // Other NPCs may learn about or be inspired by the innovation
            mapGenerator.npcs.forEach(npc => {
                if (npc !== this && Math.random() < 0.3) { // 30% chance to be influenced
                    npc.learnFromOthersInnovation(innovation, this);
                }
            });
            
            // Mark as a cultural contribution
            this.consequences.culturalContributions.push({
                type: 'innovation',
                name: innovation.name,
                timestamp: Date.now(),
                adoptionRate: 0.3,
                culturalImpact: 'medium'
            });
        }
    }
    
    // Build leadership legacy from successful leadership actions
    buildLeadershipLegacy(actionRecord, mapGenerator) {
        // Increase leadership influence
        this.socialSystems.leadership.influence += this.getImpactWeight(actionRecord.impact);
        
        // Other NPCs may start following this NPC's decisions
        actionRecord.affectedNPCs.forEach(npcName => {
            const npc = mapGenerator.npcs.find(n => n.name === npcName);
            if (npc && !this.socialSystems.leadership.followers.includes(npcName)) {
                if (Math.random() < 0.4) { // 40% chance to become a follower
                    this.socialSystems.leadership.followers.push(npcName);
                    npc.addThought(`I'm starting to look up to ${this.name} as a leader.`);
                }
            }
        });
        
        // Establish leadership patterns that influence community decisions
        this.consequences.legacyImpacts.set('leadership_style', {
            style: this.determineLearshipStyle(),
            influence: this.socialSystems.leadership.influence,
            followers: this.socialSystems.leadership.followers.length,
            timestamp: Date.now()
        });
    }
    
    // Determine this NPC's leadership style based on their actions and attributes
    determineLearshipStyle() {
        const styles = [];
        
        if (this.attributes.social > 70) styles.push('collaborative');
        if (this.attributes.intelligence > 70) styles.push('strategic');
        if (this.attributes.creativity > 70) styles.push('innovative');
        if (this.consequences.actions.some(a => a.action === 'conflict resolution')) styles.push('diplomatic');
        if (this.consequences.actions.some(a => a.action === 'resource sharing')) styles.push('generous');
        
        return styles.length > 0 ? styles[0] : 'basic';
    }
    
    // Influence community trade patterns based on successful trades
    influenceTradePatterns(actionRecord, mapGenerator) {
        const tradePattern = {
            initiator: this.name,
            pattern: actionRecord.context,
            success: true,
            timestamp: actionRecord.timestamp
        };
        
        // Other NPCs may adopt similar trade strategies
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this && npc.socialSystems.reputation > 0.6) {
                if (Math.random() < 0.25) { // 25% chance to copy successful trade pattern
                    npc.learnTradePattern(tradePattern);
                }
            }
        });
        
        this.consequences.economicImpacts.push({
            type: 'trade_pattern',
            pattern: actionRecord.context,
            timestamp: Date.now(),
            adoptionRate: 0.25,
            economicImpact: actionRecord.impact
        });
    }
    
    // Shape resource access through territorial claims
    shapeResourceAccess(actionRecord, mapGenerator) {
        this.consequences.territorialChanges.push({
            type: 'territory_established',
            location: actionRecord.location,
            timestamp: actionRecord.timestamp,
            resourcesAffected: this.identifyAffectedResources(actionRecord.location, mapGenerator),
            communityImpact: actionRecord.impact
        });
        
        // This may influence other NPCs' territorial behaviors
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this) {
                npc.observeTerritorialAction(actionRecord, this);
            }
        });
    }
    
    // Identify resources affected by a territorial action
    identifyAffectedResources(location, mapGenerator) {
        const affectedResources = [];
        const radius = 3;
        
        for (let dx = -radius; dx <= radius; dx++) {
            for (let dy = -radius; dy <= radius; dy++) {
                const x = location.x + dx;
                const y = location.y + dy;
                
                if (mapGenerator.resources[y] && mapGenerator.resources[y][x]) {
                    affectedResources.push({
                        type: mapGenerator.resources[y][x].type,
                        quantity: mapGenerator.resources[y][x].quantity,
                        location: { x, y }
                    });
                }
            }
        }
        
        return affectedResources;
    }
    
    // Establish social norms through conflict resolution
    establishSocialNorms(actionRecord, mapGenerator) {
        const norm = {
            type: 'conflict_resolution',
            method: actionRecord.context,
            establisher: this.name,
            timestamp: actionRecord.timestamp,
            effectiveness: actionRecord.impact
        };
        
        // Add to community cultural knowledge
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this) {
                npc.memory.cultural.push(norm);
                if (Math.random() < 0.5) { // 50% chance to adopt the norm
                    npc.addThought(`I learned from ${this.name}'s approach to resolving conflicts.`);
                }
            }
        });
        
        this.consequences.culturalContributions.push({
            type: 'social_norm',
            norm: norm,
            timestamp: Date.now(),
            adoptionRate: 0.5,
            culturalImpact: actionRecord.impact
        });
    }
    
    // Learn from another NPC's innovation
    learnFromOthersInnovation(innovation, innovator) {
        // Add to their knowledge if they don't already know it
        if (!this.knowledge.techniques.has(innovation.name)) {
            this.knowledge.techniques.set(innovation.name, {
                ...innovation,
                learnedFrom: innovator.name,
                learningMethod: 'observation'
            });
            
            this.addThought(`I learned about ${innovation.name} from watching ${innovator.name}.`);
            this.experiencePoints += 5; // Gain experience from learning
        }
    }
    
    // Learn a new trade pattern from successful examples
    learnTradePattern(pattern) {
        if (!this.knowledge.tradePatterns) {
            this.knowledge.tradePatterns = [];
        }
        
        this.knowledge.tradePatterns.push({
            ...pattern,
            learnedAt: Date.now(),
            personalAdaptation: this.adaptTradePatternToSelf(pattern)
        });
        
        this.addThought(`I noticed ${pattern.initiator}'s trading approach worked well. I should try something similar.`);
    }
    
    // Adapt a trade pattern to this NPC's personality and circumstances
    adaptTradePatternToSelf(pattern) {
        const adaptations = [];
        
        if (this.attributes.social > 70) {
            adaptations.push('more_social_approach');
        }
        if (this.attributes.intelligence > 70) {
            adaptations.push('strategic_timing');
        }
        if (this.attributes.creativity > 70) {
            adaptations.push('innovative_offerings');
        }
        
        return adaptations;
    }
    
    // Observe another NPC's territorial action and learn from it
    observeTerritorialAction(actionRecord, actor) {
        // Learn about territorial strategies
        if (!this.knowledge.territorialStrategies) {
            this.knowledge.territorialStrategies = [];
        }
        
        this.knowledge.territorialStrategies.push({
            observer: actor.name,
            action: actionRecord.action,
            success: actionRecord.impact !== 'small',
            location: actionRecord.location,
            timestamp: Date.now()
        });
        
        // Potentially adapt their own territorial behavior
        if (actionRecord.impact === 'large' || actionRecord.impact === 'major') {
            this.addThought(`${actor.name}'s territorial approach seems effective. I should consider my own territorial needs.`);
            
            // Increase likelihood of territorial behavior
            if (Math.random() < 0.3) {
                this.considerTerritorialAction();
            }
        }
    }
    
    // Consider taking territorial action based on observed success
    considerTerritorialAction() {
        if (this.socialSystems.territoryClaims && this.socialSystems.territoryClaims.length < 2) {
            // Schedule territorial evaluation for near future
            this.memory.semantic.set('territorial_consideration', {
                priority: 'medium',
                reason: 'observed_successful_territorial_action',
                timestamp: Date.now()
            });
        }
    }
    
    // === MULTI-GENERATIONAL KNOWLEDGE TRANSFER ===
    
    // Evaluate opportunities to teach knowledge to others
    evaluateTeachingOpportunities(mapGenerator) {
        if (this.knowledge.inheritance.students.length >= this.knowledge.inheritance.teachingCapacity) {
            return; // Already at teaching capacity
        }
        
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            npc.health > 50 &&
            Math.abs(npc.x - this.x) <= 2 && 
            Math.abs(npc.y - this.y) <= 2 &&
            !this.knowledge.inheritance.students.includes(npc.name)
        );
        
        nearbyNPCs.forEach(npc => {
            if (this.shouldTeach(npc)) {
                this.initiateKnowledgeTransfer(npc, mapGenerator);
            }
        });
    }
    
    // Determine if this NPC should teach another NPC
    shouldTeach(targetNPC) {
        // Don't teach if the target is already our student or if they're not receptive
        if (this.knowledge.inheritance.students.includes(targetNPC.name) ||
            targetNPC.knowledge.inheritance.learningReceptivity < 0.3) {
            return false;
        }
        
        // Check if we have valuable knowledge to share
        const ourKnowledge = this.getTeachableKnowledge();
        const theirKnowledge = targetNPC.getExistingKnowledge();
        
        // Find knowledge gaps we can fill
        const knowledgeGaps = ourKnowledge.filter(knowledge => 
            !theirKnowledge.includes(knowledge.type)
        );
        
        // Teach if we have significant knowledge gaps to fill and they need help
        return knowledgeGaps.length > 0 && (
            targetNPC.experiencePoints < this.experiencePoints * 0.7 ||
            targetNPC.knowledge.techniques.size < this.knowledge.techniques.size * 0.8
        );
    }
    
    // Get knowledge that this NPC can teach
    getTeachableKnowledge() {
        const teachable = [];
        
        // Techniques and innovations
        this.knowledge.techniques.forEach((technique, name) => {
            if (technique.effectiveness > 60) { // Only teach effective techniques
                teachable.push({
                    type: 'technique',
                    name: name,
                    content: technique,
                    difficulty: this.assessTeachingDifficulty(technique)
                });
            }
        });
        
        // Successful strategies
        this.learning.successStrategies.forEach((strategy, situation) => {
            if (strategy.successRate > 0.6) {
                teachable.push({
                    type: 'strategy',
                    name: situation,
                    content: strategy,
                    difficulty: 'medium'
                });
            }
        });
        
        // Material knowledge
        this.knowledge.materialExperience.forEach((experience, material) => {
            if (experience > 5) { // Significant experience
                teachable.push({
                    type: 'material_knowledge',
                    name: material,
                    content: { experience: experience, properties: this.knowledge.materialProperties.get(material) },
                    difficulty: 'easy'
                });
            }
        });
        
        return teachable;
    }
    
    // Get what knowledge this NPC already has
    getExistingKnowledge() {
        const existing = [];
        
        this.knowledge.techniques.forEach((_, name) => existing.push('technique'));
        this.learning.successStrategies.forEach((_, name) => existing.push('strategy'));
        this.knowledge.materialExperience.forEach((_, name) => existing.push('material_knowledge'));
        
        return existing;
    }
    
    // Assess how difficult it would be to teach this technique
    assessTeachingDifficulty(technique) {
        if (technique.components && technique.components.length > 2) return 'hard';
        if (technique.effectiveness > 80) return 'medium';
        return 'easy';
    }
    
    // Initiate knowledge transfer to another NPC
    async initiateKnowledgeTransfer(targetNPC, mapGenerator) {
        const teachableKnowledge = this.getTeachableKnowledge();
        if (teachableKnowledge.length === 0) return;
        
        // Select most appropriate knowledge to teach
        const selectedKnowledge = this.selectKnowledgeToTeach(teachableKnowledge, targetNPC);
        if (!selectedKnowledge) return;
        
        // Begin teaching process
        this.addThought(`I should teach ${targetNPC.name} about ${selectedKnowledge.name}.`);
        targetNPC.addThought(`${this.name} wants to teach me something about ${selectedKnowledge.name}.`);
        
        // Create teaching session
        const teachingSession = {
            teacher: this.name,
            student: targetNPC.name,
            knowledge: selectedKnowledge,
            startTime: Date.now(),
            progress: 0,
            success: false
        };
        
        // Process the teaching
        this.conductTeachingSession(teachingSession, targetNPC, mapGenerator);
    }
    
    // Select the most appropriate knowledge to teach based on student's needs
    selectKnowledgeToTeach(teachableKnowledge, targetNPC) {
        // Prioritize based on student's current needs and gaps
        const urgentNeed = targetNPC.getMostUrgentNeed();
        
        // Look for knowledge that addresses their urgent needs
        for (const knowledge of teachableKnowledge) {
            if (this.knowledgeAddressesNeed(knowledge, urgentNeed.need)) {
                return knowledge;
            }
        }
        
        // Otherwise, pick the easiest knowledge to start with
        const easyKnowledge = teachableKnowledge.filter(k => k.difficulty === 'easy');
        return easyKnowledge.length > 0 ? easyKnowledge[0] : teachableKnowledge[0];
    }
    
    // Check if knowledge addresses a specific need
    knowledgeAddressesNeed(knowledge, need) {
        const needMappings = {
            'hunger': ['technique', 'material_knowledge'],
            'thirst': ['technique', 'material_knowledge'],
            'shelter': ['technique', 'strategy'],
            'warmth': ['technique', 'material_knowledge'],
            'safety': ['strategy', 'technique']
        };
        
        return needMappings[need] && needMappings[need].includes(knowledge.type);
    }
    
    // Conduct a teaching session
    async conductTeachingSession(session, student, mapGenerator) {
        const teachingSuccess = this.calculateTeachingSuccess(session, student);
        
        if (teachingSuccess) {
            // Successful knowledge transfer
            this.transferKnowledge(session.knowledge, student);
            
            // Update relationships
            this.knowledge.inheritance.students.push(student.name);
            student.knowledge.inheritance.mentors.push(this.name);
            
            // Create knowledge lineage
            const lineage = {
                knowledge: session.knowledge.name,
                originalSource: this.name,
                recipient: student.name,
                timestamp: Date.now(),
                method: 'direct_teaching'
            };
            
            student.knowledge.inheritance.knowledgeLineage.push(lineage);
            
            // Log the teaching event
            mapGenerator.logEvent(
                `📚 ${this.name} taught ${student.name} about ${session.knowledge.name}`,
                'knowledge',
                this
            );
            
            // Record consequential action
            this.recordConsequentialAction('teaching', 
                `taught ${session.knowledge.name} to ${student.name}`, 'medium', [student]);
            
            this.addThought(`I successfully taught ${student.name} about ${session.knowledge.name}!`);
            student.addThought(`I learned about ${session.knowledge.name} from ${this.name}. This is very useful!`);
            
            session.success = true;
        } else {
            // Failed teaching attempt
            this.addThought(`${student.name} had difficulty understanding ${session.knowledge.name}. Maybe I need a different approach.`);
            student.addThought(`I'm having trouble understanding what ${this.name} is trying to teach me.`);
        }
        
        return session.success;
    }
    
    // Calculate probability of successful teaching
    calculateTeachingSuccess(session, student) {
        const baseSuccess = 0.7;
        
        // Teacher factors
        const teacherIntelligence = this.attributes.intelligence / 100;
        const teacherSocial = this.attributes.social / 100;
        const teacherExperience = Math.min(1, this.experiencePoints / 100);
        
        // Student factors
        const studentReceptivity = student.knowledge.inheritance.learningReceptivity;
        const studentIntelligence = student.attributes.intelligence / 100;
        const studentCuriosity = student.attributes.curiosity / 100;
        
        // Knowledge difficulty factor
        const difficultyPenalty = {
            'easy': 0,
            'medium': -0.1,
            'hard': -0.2
        };
        
        const difficulty = difficultyPenalty[session.knowledge.difficulty] || 0;
        
        // Calculate final success probability
        const successProbability = baseSuccess + 
            (teacherIntelligence * 0.2) + 
            (teacherSocial * 0.1) + 
            (teacherExperience * 0.1) +
            (studentReceptivity * 0.2) + 
            (studentIntelligence * 0.2) + 
            (studentCuriosity * 0.1) + 
            difficulty;
        
        return Math.random() < Math.max(0.1, Math.min(0.95, successProbability));
    }
    
    // Transfer knowledge from teacher to student
    transferKnowledge(knowledge, student) {
        switch (knowledge.type) {
            case 'technique':
                student.knowledge.techniques.set(knowledge.name, {
                    ...knowledge.content,
                    learnedFrom: this.name,
                    learningMethod: 'taught',
                    proficiency: 0.6 // Start with partial proficiency
                });
                student.experiencePoints += 8;
                break;
                
            case 'strategy':
                student.learning.successStrategies.set(knowledge.name, {
                    ...knowledge.content,
                    learnedFrom: this.name,
                    confidence: 0.7 // Lower confidence than personal experience
                });
                student.experiencePoints += 5;
                break;
                
            case 'material_knowledge':
                const currentExp = student.knowledge.materialExperience.get(knowledge.name) || 0;
                student.knowledge.materialExperience.set(knowledge.name, 
                    currentExp + (knowledge.content.experience * 0.6)); // Partial transfer
                student.experiencePoints += 3;
                break;
        }
    }
    
    // Spread cultural knowledge through the community
    propagateCulturalKnowledge(knowledge, mapGenerator) {
        const culturalKnowledge = {
            type: knowledge.type,
            content: knowledge.content,
            originator: this.name,
            timestamp: Date.now(),
            adoptionRate: 0
        };
        
        // Spread to other NPCs based on social connections and proximity
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this && Math.random() < 0.2) { // 20% base chance
                // Higher chance if they have social connections
                const socialBonus = npc.socialSystems.reputationNetwork.has(this.name) ? 0.2 : 0;
                const reputationBonus = npc.socialSystems.reputation > 0.7 ? 0.1 : 0;
                
                if (Math.random() < (0.2 + socialBonus + reputationBonus)) {
                    npc.adoptCulturalKnowledge(culturalKnowledge);
                    culturalKnowledge.adoptionRate += 1;
                }
            }
        });
        
        // Add to community cultural knowledge
        this.memory.cultural.push(culturalKnowledge);
        
        return culturalKnowledge.adoptionRate;
    }
    
    // Adopt cultural knowledge from the community
    adoptCulturalKnowledge(culturalKnowledge) {
        this.knowledge.inheritance.culturalTraditions.push({
            ...culturalKnowledge,
            adoptedAt: Date.now(),
            source: culturalKnowledge.originator
        });
        
        this.addThought(`I've learned about ${culturalKnowledge.type} from ${culturalKnowledge.originator}'s influence in our community.`);
        
        // Apply the knowledge if applicable
        this.applyCulturalKnowledge(culturalKnowledge);
    }
    
    // Apply cultural knowledge to behavior
    applyCulturalKnowledge(culturalKnowledge) {
        switch (culturalKnowledge.type) {
            case 'innovation':
                // Learn about innovations through cultural transmission
                if (culturalKnowledge.content.name && !this.knowledge.techniques.has(culturalKnowledge.content.name)) {
                    this.knowledge.techniques.set(culturalKnowledge.content.name, {
                        ...culturalKnowledge.content,
                        learnedFrom: culturalKnowledge.originator,
                        learningMethod: 'cultural_transmission',
                        proficiency: 0.4 // Low initial proficiency from cultural learning
                    });
                }
                break;
                
            case 'social_norm':
                // Adopt social norms and conflict resolution approaches
                this.memory.cultural.push(culturalKnowledge.content);
                break;
                
            case 'trade_pattern':
                // Learn trade patterns from cultural examples
                if (!this.knowledge.tradePatterns) {
                    this.knowledge.tradePatterns = [];
                }
                this.knowledge.tradePatterns.push({
                    ...culturalKnowledge.content,
                    learnedFrom: culturalKnowledge.originator,
                    learningMethod: 'cultural_observation'
                });
                break;
        }
    }
    
    // === ORGANIC FAMILY FORMATION AND REPRODUCTION ===
    
    // Evaluate opportunities for partnership formation
    evaluatePartnershipOpportunities(mapGenerator) {
        // Don't consider partnerships too frequently
        if (Date.now() - this.lifecycle.lastPartnershipConsideration < 120000) { // 2 minutes
            return;
        }
        
        this.lifecycle.lastPartnershipConsideration = Date.now();
        
        // Already have a partner
        if (this.family.partner) {
            return;
        }
        
        // Must meet basic readiness criteria
        if (!this.isReadyForPartnership()) {
            return;
        }
        
        // Find potential partners
        const potentialPartners = this.findPotentialPartners(mapGenerator);
        
        if (potentialPartners.length > 0) {
            // Evaluate each potential partner using AI reasoning
            this.considerPartnership(potentialPartners, mapGenerator);
        }
    }
    
    // Determine if this NPC is ready for partnership
    isReadyForPartnership() {
        // Basic age requirement
        if (this.lifecycle.age < this.lifecycle.reproductiveAge) {
            return false;
        }
        
        // Must have some stability (health, resources, social connections)
        const stabilityScore = this.calculateStabilityScore();
        this.lifecycle.partnershipReadiness = stabilityScore;
        
        // Must have some desire for partnership
        return this.lifecycle.partnershipDesire > 0.3 && stabilityScore > 0.4;
    }
    
    // Calculate how stable/ready this NPC is for partnership
    calculateStabilityScore() {
        const healthScore = this.health / 100;
        const resourceScore = Math.min(1, this.inventory.length / 5);
        const socialScore = this.socialSystems.reputation;
        const experienceScore = Math.min(1, this.experiencePoints / 50);
        const needsScore = Math.min(...Object.values(this.needs)) / 100;
        
        return (healthScore * 0.3 + resourceScore * 0.2 + socialScore * 0.2 + 
                experienceScore * 0.1 + needsScore * 0.2);
    }
    
    // Find NPCs who could be potential partners
    findPotentialPartners(mapGenerator) {
        return mapGenerator.npcs.filter(npc => {
            return npc !== this &&
                   npc.health > 50 &&
                   !npc.family.partner &&
                   npc.lifecycle.age >= npc.lifecycle.reproductiveAge &&
                   npc.lifecycle.partnershipDesire > 0.2 &&
                   this.socialSystems.reputation > 0.3 &&
                   !this.family.siblings.includes(npc.name) && // No siblings
                   !this.family.parents.includes(npc.name) &&  // No parents
                   !this.family.children.includes(npc.name);   // No children
        });
    }
    
    // Consider forming partnership with potential partners using AI
    async considerPartnership(potentialPartners, mapGenerator) {
        // Select the most compatible potential partner
        const bestMatch = this.findBestPartnerMatch(potentialPartners);
        
        if (!bestMatch) return;
        
        // Use AI to evaluate the partnership decision
        const partnershipDecision = await this.evaluatePartnershipWithAI(bestMatch, mapGenerator);
        
        if (partnershipDecision.shouldPartner) {
            // Ask the potential partner if they're interested
            const mutualInterest = await bestMatch.considerPartnershipProposal(this, mapGenerator);
            
            if (mutualInterest) {
                this.formPartnership(bestMatch, mapGenerator);
            } else {
                this.addThought(`${bestMatch.name} isn't interested in partnership right now.`);
            }
        }
    }
    
    // Find the most compatible potential partner
    findBestPartnerMatch(potentialPartners) {
        let bestMatch = null;
        let bestScore = 0;
        
        potentialPartners.forEach(partner => {
            const compatibility = this.calculatePartnerCompatibility(partner);
            if (compatibility > bestScore) {
                bestScore = compatibility;
                bestMatch = partner;
            }
        });
        
        return bestScore > 0.6 ? bestMatch : null; // Minimum compatibility threshold
    }
    
    // Calculate compatibility with a potential partner
    calculatePartnerCompatibility(partner) {
        let compatibilityScore = 0;
        
        // Social compatibility
        const relationship = this.socialSystems.detailedRelationships.get(partner.name);
        if (relationship) {
            compatibilityScore += (relationship.trust / 100) * 0.3;
            compatibilityScore += (relationship.respect / 100) * 0.2;
        }
        
        // Reputation compatibility
        const reputationDiff = Math.abs(this.socialSystems.reputation - partner.socialSystems.reputation);
        compatibilityScore += (1 - reputationDiff) * 0.2;
        
        // Age compatibility (prefer similar ages)
        const ageDiff = Math.abs(this.lifecycle.age - partner.lifecycle.age);
        const ageCompatibility = Math.max(0, 1 - (ageDiff / 20)); // 20 year difference = 0 compatibility
        compatibilityScore += ageCompatibility * 0.1;
        
        // Attribute compatibility (opposites can attract, but not too different)
        const attributeCompatibility = this.calculateAttributeCompatibility(partner);
        compatibilityScore += attributeCompatibility * 0.2;
        
        return Math.min(1, compatibilityScore);
    }
    
    // Calculate how compatible attributes are
    calculateAttributeCompatibility(partner) {
        let compatibility = 0;
        const attributes = ['intelligence', 'creativity', 'social', 'patience'];
        
        attributes.forEach(attr => {
            const diff = Math.abs(this.attributes[attr] - partner.attributes[attr]);
            // Sweet spot: 10-30 point difference (complementary but not too different)
            if (diff >= 10 && diff <= 30) {
                compatibility += 0.25;
            } else if (diff < 10) {
                compatibility += 0.15; // Very similar is okay but less interesting
            }
            // Large differences (>30) add nothing to compatibility
        });
        
        return compatibility;
    }
    
    // Use AI to evaluate whether to pursue partnership
    async evaluatePartnershipWithAI(partner, mapGenerator) {
        if (!window.AIService) {
            return { shouldPartner: Math.random() > 0.7, reasoning: 'No AI available' };
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, a ${this.lifecycle.age}-year-old person in a primitive community. You're considering forming a romantic partnership with ${partner.name}. Consider your personality, needs, and circumstances.`
                },
                {
                    role: "user",
                    content: `Situation:
                    - Your stability: ${Math.round(this.lifecycle.partnershipReadiness * 100)}/100
                    - Your partnership desire: ${Math.round(this.lifecycle.partnershipDesire * 100)}/100
                    - Your health: ${Math.round(this.health)}/100
                    - Your reputation: ${Math.round(this.socialSystems.reputation * 100)}/100
                    
                    About ${partner.name}:
                    - Age: ${partner.lifecycle.age}
                    - Health: ${Math.round(partner.health)}/100
                    - Reputation: ${Math.round(partner.socialSystems.reputation * 100)}/100
                    - Your relationship history: ${this.getRelationshipHistory(partner)}
                    
                    Current circumstances:
                    - Your most urgent need: ${this.getMostUrgentNeed().need}
                    - Resources: ${this.inventory.length} items
                    - Community size: ${mapGenerator.npcs.length} people
                    
                    Would you want to form a romantic partnership with ${partner.name}? Consider compatibility, timing, and your personal desires. Respond with your reasoning and decision.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 120);
            
            const shouldPartner = response.toLowerCase().includes('yes') || 
                                response.toLowerCase().includes('want to') ||
                                response.toLowerCase().includes('would like');
            
            return { shouldPartner, reasoning: response };
            
        } catch (error) {
            console.log(`[AI] Partnership evaluation failed for ${this.name}:`, error);
            return { shouldPartner: false, reasoning: 'Could not evaluate partnership' };
        }
    }
    
    // Get relationship history with a specific NPC
    getRelationshipHistory(partner) {
        const relationship = this.socialSystems.detailedRelationships.get(partner.name);
        if (!relationship) {
            return 'No significant relationship history';
        }
        
        const interactions = relationship.sharedExperiences?.length || 0;
        const trust = Math.round(relationship.trust);
        const respect = Math.round(relationship.respect);
        
        return `${interactions} shared experiences, trust: ${trust}/100, respect: ${respect}/100`;
    }
    
    // Consider a partnership proposal from another NPC
    async considerPartnershipProposal(proposer, mapGenerator) {
        // Quick compatibility check
        const compatibility = this.calculatePartnerCompatibility(proposer);
        
        if (compatibility < 0.5) {
            this.addThought(`${proposer.name} is interested in partnership, but I don't think we're compatible.`);
            return false;
        }
        
        // Use AI to decide on the proposal
        const decision = await this.evaluatePartnershipProposal(proposer, mapGenerator);
        
        if (decision.accept) {
            this.addThought(`${proposer.name} wants to be partners. ${decision.reasoning}`);
            return true;
        } else {
            this.addThought(`${proposer.name} is interested in partnership, but ${decision.reasoning}`);
            return false;
        }
    }
    
    // AI evaluation of partnership proposal
    async evaluatePartnershipProposal(proposer, mapGenerator) {
        if (!window.AIService) {
            return { accept: Math.random() > 0.6, reasoning: 'gut feeling' };
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. ${proposer.name} has expressed interest in forming a romantic partnership with you. Consider your feelings, circumstances, and compatibility.`
                },
                {
                    role: "user",
                    content: `${proposer.name} wants to be your partner. 
                    
                    Your situation:
                    - Age: ${this.lifecycle.age}
                    - Partnership desire: ${Math.round(this.lifecycle.partnershipDesire * 100)}/100
                    - Stability: ${Math.round(this.lifecycle.partnershipReadiness * 100)}/100
                    - Current needs: ${this.getMostUrgentNeed().need}
                    
                    About ${proposer.name}:
                    - Age: ${proposer.lifecycle.age} 
                    - Health: ${Math.round(proposer.health)}/100
                    - Your relationship: ${this.getRelationshipHistory(proposer)}
                    
                    Do you want to accept this partnership? Consider your compatibility, feelings, and life circumstances. Give your decision and brief reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 100);
            
            const accept = response.toLowerCase().includes('yes') || 
                          response.toLowerCase().includes('accept') ||
                          response.toLowerCase().includes('want to');
            
            return { accept, reasoning: response };
            
        } catch (error) {
            return { accept: false, reasoning: 'cannot decide right now' };
        }
    }
    
    // Form a partnership between two NPCs
    formPartnership(partner, mapGenerator) {
        // Set each other as partners
        this.family.partner = partner.name;
        partner.family.partner = this.name;
        
        // Record in relationship history
        this.family.relationshipHistory.push({
            partner: partner.name,
            startDate: Date.now(),
            status: 'active'
        });
        
        partner.family.relationshipHistory.push({
            partner: this.name,
            startDate: Date.now(),
            status: 'active'
        });
        
        // Update relationship bonds
        this.family.familyBonds.set(partner.name, 0.8); // Start with strong bond
        partner.family.familyBonds.set(this.name, 0.8);
        
        // Update social systems
        this.socialSystems.recentInteractions.push({
            with: partner.name,
            type: 'partnership_formation',
            outcome: 'positive',
            time: Date.now()
        });
        
        // Record consequential action
        this.recordConsequentialAction('partnership formation', 
            `formed romantic partnership with ${partner.name}`, 'major', [partner]);
        
        // Log the partnership
        mapGenerator.logEvent(
            `💕 ${this.name} and ${partner.name} have formed a romantic partnership`,
            'family',
            this
        );
        
        this.addThought(`${partner.name} and I have decided to be partners! This feels right.`);
        partner.addThought(`${this.name} and I are now partners! I'm excited about our future together.`);
    }
    
    // === ORGANIC REPRODUCTION AND CHILD-BEARING ===
    
    // Evaluate whether to have children with partner
    async evaluateReproduction(mapGenerator) {
        // Must have a partner and be in reproductive age range
        if (!this.family.partner || 
            this.lifecycle.age < this.lifecycle.reproductiveAge || 
            this.lifecycle.age > this.lifecycle.reproductiveAge + 25) {
            return;
        }
        
        // Don't consider too frequently
        if (Date.now() - this.lifecycle.lastReproductionConsideration < 180000) { // 3 minutes
            return;
        }
        
        this.lifecycle.lastReproductionConsideration = Date.now();
        
        // Find partner object
        const partner = mapGenerator.npcs.find(npc => npc.name === this.family.partner);
        if (!partner || partner.health < 60) {
            return;
        }
        
        // Both partners must be stable and ready
        const myReadiness = this.calculateReproductiveReadiness(mapGenerator);
        const partnerReadiness = partner.calculateReproductiveReadiness(mapGenerator);
        
        if (myReadiness > 0.6 && partnerReadiness > 0.6) {
            // Use AI to decide on having children
            const reproductionDecision = await this.makeReproductionDecision(partner, mapGenerator);
            
            if (reproductionDecision.shouldHaveChild) {
                // Both partners must agree
                const partnerDecision = await partner.makeReproductionDecision(this, mapGenerator);
                
                if (partnerDecision.shouldHaveChild) {
                    this.initiateReproduction(partner, mapGenerator);
                }
            }
        }
    }
    
    // Calculate readiness for having children
    calculateReproductiveReadiness(mapGenerator) {
        const stabilityScore = this.calculateStabilityScore();
        const partnershipQuality = this.family.familyBonds.get(this.family.partner) || 0;
        const resourceSecurity = Math.min(1, this.inventory.length / 8); // Need good resources
        const healthScore = this.health / 100;
        const communitySupport = Math.min(1, mapGenerator.npcs.length / 5); // Larger community helps
        const currentChildren = this.family.children.length;
        const childBurden = Math.max(0, 1 - (currentChildren * 0.3)); // Each child reduces readiness
        
        return (stabilityScore * 0.25 + partnershipQuality * 0.25 + resourceSecurity * 0.15 + 
                healthScore * 0.15 + communitySupport * 0.1 + childBurden * 0.1);
    }
    
    // AI-driven decision about having children
    async makeReproductionDecision(partner, mapGenerator) {
        if (!window.AIService) {
            return { shouldHaveChild: Math.random() > 0.7, reasoning: 'No AI available' };
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, a ${this.lifecycle.age}-year-old person in a primitive community. You're considering having a child with your partner ${partner.name}. Think about survival, resources, family dynamics, and your personal desires.`
                },
                {
                    role: "user",
                    content: `Partnership situation:
                    - Time with ${partner.name}: ${Math.round((Date.now() - this.family.relationshipHistory.find(r => r.partner === partner.name)?.startDate || Date.now()) / (1000 * 60 * 60 * 24))} days
                    - Bond strength: ${Math.round((this.family.familyBonds.get(partner.name) || 0) * 100)}/100
                    - Your health: ${Math.round(this.health)}/100
                    - Partner's health: ${Math.round(partner.health)}/100
                    
                    Resources & Stability:
                    - Your resources: ${this.inventory.length} items
                    - Community size: ${mapGenerator.npcs.length} people
                    - Your current children: ${this.family.children.length}
                    - Most urgent need: ${this.getMostUrgentNeed().need}
                    
                    Living Conditions:
                    - Your reputation: ${Math.round(this.socialSystems.reputation * 100)}/100
                    - Community support available: ${mapGenerator.npcs.length > 3 ? 'Good' : 'Limited'}
                    - Season/conditions: ${this.environment.currentSeason || 'Normal'}
                    
                    Would you want to have a child with ${partner.name} at this time? Consider the challenges of raising a child in this world, your relationship stability, available resources, and your personal feelings. Give your decision and reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 150);
            
            const shouldHaveChild = response.toLowerCase().includes('yes') || 
                                   response.toLowerCase().includes('want to have') ||
                                   response.toLowerCase().includes('ready for');
            
            return { shouldHaveChild, reasoning: response };
            
        } catch (error) {
            console.log(`[AI] Reproduction decision failed for ${this.name}:`, error);
            return { shouldHaveChild: false, reasoning: 'Could not evaluate having children' };
        }
    }
    
    // Create a child from two parents
    initiateReproduction(partner, mapGenerator) {
        // Create child with inherited traits
        const child = this.createChild(partner, mapGenerator);
        
        // Add child to both parents' family records
        this.family.children.push(child.name);
        partner.family.children.push(child.name);
        
        // Set child's parents
        child.family.parents = [this.name, partner.name];
        
        // Add child to global children array for growth tracking
        if (!mapGenerator.children) {
            mapGenerator.children = [];
        }
        mapGenerator.children.push(child);
        
        // Create family bonds
        this.family.familyBonds.set(child.name, 0.9); // Strong parental bond
        partner.family.familyBonds.set(child.name, 0.9);
        child.family.familyBonds.set(this.name, 0.8);
        child.family.familyBonds.set(partner.name, 0.8);
        
        // Add child to the world
        mapGenerator.npcs.push(child);
        
        // Record consequential actions
        this.recordConsequentialAction('reproduction', 
            `had a child (${child.name}) with ${partner.name}`, 'major', [partner, child]);
        
        // Update lifecycle tracking
        this.lifecycle.lastReproductionConsideration = Date.now() + 365 * 24 * 60 * 60 * 1000; // Don't consider again for a year
        partner.lifecycle.lastReproductionConsideration = Date.now() + 365 * 24 * 60 * 60 * 1000;
        
        // Log the birth
        mapGenerator.logEvent(
            `👶 ${this.name} and ${partner.name} have had a child: ${child.name}`,
            'family',
            child
        );
        
        this.addThought(`${partner.name} and I have brought ${child.name} into the world. This is a huge responsibility.`);
        partner.addThought(`Our child ${child.name} has been born! I feel the weight of being a parent.`);
    }
    
    // Create a child NPC with inherited traits
    createChild(partner, mapGenerator) {
        // Generate child name with family influence
        const childName = this.generateChildName();
        
        // Find a safe starting position near parents
        const startPos = this.findSafeChildPosition(partner, mapGenerator);
        
        // Create child NPC
        const child = {
            name: childName,
            x: startPos.x,
            y: startPos.y,
            health: 80, // Children start healthy but vulnerable
            
            // Inherited and randomized attributes
            attributes: this.inheritAttributes(partner),
            
            // Child-specific needs (higher dependency)
            needs: {
                hunger: 60, // Children get hungry faster
                thirst: 60,
                shelter: 40,
                warmth: 30,
                safety: 20 // Children need more safety
            },
            
            // Basic child properties
            inventory: [],
            experiencePoints: 0,
            thoughts: [],
            
            // Lifecycle - start as child
            lifecycle: {
                age: 0,
                reproductiveAge: 16,
                lifeExpectancy: 60 + Math.random() * 20,
                partnershipDesire: 0,
                partnershipReadiness: 0,
                lastPartnershipConsideration: 0,
                lastReproductionConsideration: 0
            },
            
            // Family relationships
            family: {
                partner: null,
                children: [],
                parents: [this.name, partner.name],
                siblings: [...this.family.children, ...partner.family.children].filter(c => c !== childName),
                relationshipHistory: [],
                familyBonds: new Map()
            },
            
            // Inherited social systems
            socialSystems: {
                reputation: (this.socialSystems.reputation + partner.socialSystems.reputation) / 4, // Start with some family reputation
                detailedRelationships: new Map(),
                recentInteractions: [],
                gossipNetwork: [],
                culturalContributions: []
            },
            
            // Learning from parents
            memory: {
                episodic: [],
                semantic: new Map(),
                procedural: new Map(),
                emotional: new Map(),
                cultural: [...this.memory.cultural, ...partner.memory.cultural] // Inherit some cultural knowledge
            },
            
            // Initialize other systems
            innovation: { discoveries: [], currentExperiments: [], teachingOthers: [] },
            specialization: { activities: new Map(), comparativeAdvantage: [], teachingOthers: [] },
            environment: { pressures: [], adaptations: [] },
            legacyImpact: { inventions: [], knowledgeTransfer: [], culturalContributions: [], reputation: [] }
        };
        
        // Add methods to child (copy from parent)
        Object.setPrototypeOf(child, Object.getPrototypeOf(this));
        
        return child;
    }
    
    // Generate a name for the child influenced by parents
    generateChildName() {
        const nameElements = ['Al', 'Be', 'Ca', 'Da', 'El', 'Fi', 'Go', 'Ha', 'Iz', 'Jo', 'Ka', 'Lu', 'Ma', 'Na', 'Ol', 'Pa', 'Qu', 'Ra', 'Si', 'Ta', 'Ul', 'Va', 'Wi', 'Xa', 'Yi', 'Za'];
        const endings = ['ra', 'na', 'ta', 'sa', 'ka', 'ma', 'la', 'do', 'ko', 'mo', 'ro', 'so', 'to', 'vo', 'wo', 'xo', 'yo', 'zo'];
        
        // Occasionally inherit syllables from parent names
        let name;
        if (Math.random() < 0.3 && this.name.length > 2) {
            const parentSyllable = this.name.substring(0, 2);
            name = parentSyllable + endings[Math.floor(Math.random() * endings.length)];
        } else {
            name = nameElements[Math.floor(Math.random() * nameElements.length)] + 
                   endings[Math.floor(Math.random() * endings.length)];
        }
        
        return name;
    }
    
    // Find a safe position for child near parents
    findSafeChildPosition(partner, mapGenerator) {
        // Try positions near this parent first
        for (let attempts = 0; attempts < 10; attempts++) {
            const x = this.x + Math.floor(Math.random() * 6) - 3;
            const y = this.y + Math.floor(Math.random() * 6) - 3;
            
            if (mapGenerator.isValidPosition(x, y) && mapGenerator.isWalkable(x, y)) {
                return { x, y };
            }
        }
        
        // Fallback to partner's position area
        for (let attempts = 0; attempts < 10; attempts++) {
            const x = partner.x + Math.floor(Math.random() * 6) - 3;
            const y = partner.y + Math.floor(Math.random() * 6) - 3;
            
            if (mapGenerator.isValidPosition(x, y) && mapGenerator.isWalkable(x, y)) {
                return { x, y };
            }
        }
        
        // Last resort - same position as parent
        return { x: this.x, y: this.y };
    }
    
    // Inherit attributes from both parents with some randomization
    inheritAttributes(partner) {
        const inherited = {};
        const attributeKeys = Object.keys(this.attributes);
        
        attributeKeys.forEach(attr => {
            // Average of parents with some random variation
            const parentAverage = (this.attributes[attr] + partner.attributes[attr]) / 2;
            const variation = (Math.random() - 0.5) * 20; // ±10 point variation
            inherited[attr] = Math.max(10, Math.min(90, parentAverage + variation));
        });
        
        return inherited;
    }
    
    // === NATURAL AGING AND DEATH WITH KNOWLEDGE INHERITANCE ===
    
    // Age the NPC naturally and handle lifecycle events
    processAging(mapGenerator) {
        // Age very slowly - about 1 year per real day of simulation
        const ageingRate = 1 / (24 * 60 * 60 * 1000); // 1 year per day in milliseconds
        this.lifecycle.age += ageingRate;
        
        // Check for natural death
        if (this.lifecycle.age >= this.lifecycle.maxAge || this.health <= 0) {
            this.processNaturalDeath(mapGenerator);
            return true; // Indicates NPC died
        }
        
        // Age-related health decline
        if (this.lifecycle.age > (this.lifecycle.maxAge * 0.7)) {
            this.health = Math.max(10, this.health - 0.1); // Gradual health decline in old age
        }
        
        // Partnership desire changes with age
        if (this.lifecycle.age < 25) {
            this.lifecycle.partnershipDesire = Math.min(1, this.lifecycle.partnershipDesire + 0.001);
        } else if (this.lifecycle.age > 50) {
            this.lifecycle.partnershipDesire = Math.max(0, this.lifecycle.partnershipDesire - 0.001);
        }
        
        return false; // NPC is still alive
    }
    
    // Handle natural death and knowledge transfer
    processNaturalDeath(mapGenerator) {
        // Transfer knowledge to community before death
        this.transferKnowledgeBeforeDeath(mapGenerator);
        
        // Record legacy impact
        this.recordLegacyImpact(mapGenerator);
        
        // Handle family relationships
        this.handleFamilyBereavement(mapGenerator);
        
        // Log the death
        mapGenerator.logEvent(
            `💀 ${this.name} has passed away at age ${Math.round(this.lifecycle.age)}. Their knowledge and legacy live on.`,
            'death',
            this
        );
        
        // Remove from world
        const npcIndex = mapGenerator.npcs.indexOf(this);
        if (npcIndex > -1) {
            mapGenerator.npcs.splice(npcIndex, 1);
        }
    }
    
    // Transfer accumulated knowledge to other NPCs before death
    async transferKnowledgeBeforeDeath(mapGenerator) {
        // Find suitable knowledge recipients (family first, then close relationships)
        const recipients = this.findKnowledgeRecipients(mapGenerator);
        
        if (recipients.length === 0) return;
        
        // Transfer different types of knowledge
        await this.transferTechnicalKnowledge(recipients, mapGenerator);
        await this.transferCulturalKnowledge(recipients, mapGenerator);
        await this.transferSocialWisdom(recipients, mapGenerator);
        
        mapGenerator.logEvent(
            `📚 ${this.name} shared their life's knowledge with ${recipients.length} community members`,
            'knowledge',
            this
        );
    }
    
    // Find the best recipients for knowledge transfer
    findKnowledgeRecipients(mapGenerator) {
        const candidates = mapGenerator.npcs.filter(npc => npc !== this && npc.health > 50);
        
        // Sort by priority: family first, then close relationships, then younger learners
        return candidates.sort((a, b) => {
            // Family gets highest priority
            const aIsFamily = this.family.children.includes(a.name) || 
                            this.family.partner === a.name ||
                            this.family.parents.includes(a.name);
            const bIsFamily = this.family.children.includes(b.name) || 
                            this.family.partner === b.name ||
                            this.family.parents.includes(b.name);
            
            if (aIsFamily && !bIsFamily) return -1;
            if (!aIsFamily && bIsFamily) return 1;
            
            // Then by relationship strength
            const aRelationship = this.socialSystems.detailedRelationships.get(a.name);
            const bRelationship = this.socialSystems.detailedRelationships.get(b.name);
            
            const aStrength = aRelationship ? aRelationship.trust + aRelationship.respect : 0;
            const bStrength = bRelationship ? bRelationship.trust + bRelationship.respect : 0;
            
            if (Math.abs(aStrength - bStrength) > 20) {
                return bStrength - aStrength;
            }
            
            // Finally by learning potential (younger, more curious)
            const aLearningPotential = (100 - a.lifecycle.age) + a.attributes.curiosity;
            const bLearningPotential = (100 - b.lifecycle.age) + b.attributes.curiosity;
            
            return bLearningPotential - aLearningPotential;
        }).slice(0, 3); // Limit to top 3 recipients
    }
    
    // Transfer technical and procedural knowledge
    async transferTechnicalKnowledge(recipients, mapGenerator) {
        const technicalKnowledge = [];
        
        // Collect valuable technical knowledge
        this.memory.procedural.forEach((skill, technique) => {
            if (skill.successRate > 0.6) { // Only share successful techniques
                technicalKnowledge.push({ technique, skill });
            }
        });
        
        this.innovation.discoveries.forEach(discovery => {
            if (discovery.successful) {
                technicalKnowledge.push({ 
                    technique: discovery.name, 
                    skill: { description: discovery.description, successRate: 0.8 }
                });
            }
        });
        
        // Transfer to recipients
        for (const recipient of recipients) {
            technicalKnowledge.forEach(knowledge => {
                recipient.memory.procedural.set(knowledge.technique, {
                    ...knowledge.skill,
                    learnedFrom: this.name,
                    inheritanceType: 'technical',
                    confidence: knowledge.skill.successRate * 0.7 // Inherited knowledge has lower initial confidence
                });
                
                recipient.memory.cultural.push({
                    type: 'inherited_technique',
                    content: `${this.name} taught me: ${knowledge.technique}`,
                    source: this.name,
                    importance: 'high'
                });
            });
            
            recipient.addThought(`${this.name} shared their technical knowledge with me before passing. I must preserve these techniques.`);
        }
    }
    
    // Transfer cultural knowledge and traditions
    async transferCulturalKnowledge(recipients, mapGenerator) {
        const culturalWisdom = [
            ...this.memory.cultural,
            ...this.socialSystems.culturalContributions
        ];
        
        for (const recipient of recipients) {
            culturalWisdom.forEach(wisdom => {
                recipient.memory.cultural.push({
                    ...wisdom,
                    inheritedFrom: this.name,
                    generationDepth: (wisdom.generationDepth || 0) + 1
                });
            });
            
            // Transfer some social knowledge
            this.socialSystems.detailedRelationships.forEach((relationship, npcName) => {
                if (mapGenerator.npcs.some(npc => npc.name === npcName)) {
                    const existingRelationship = recipient.socialSystems.detailedRelationships.get(npcName);
                    if (!existingRelationship || existingRelationship.trust < relationship.trust) {
                        recipient.memory.semantic.set(`social_wisdom_${npcName}`, {
                            insight: `${this.name} trusted and respected ${npcName}`,
                            reliability: 0.6,
                            source: this.name
                        });
                    }
                }
            });
        }
    }
    
    // Transfer social wisdom and life experience
    async transferSocialWisdom(recipients, mapGenerator) {
        const lifeWisdom = [];
        
        // Collect important life lessons
        this.memory.episodic.forEach(memory => {
            if (memory.significance >= 0.7) {
                lifeWisdom.push({
                    lesson: memory.description,
                    context: memory.context,
                    importance: memory.significance
                });
            }
        });
        
        // Add relationship wisdom
        this.consequences.relationships.forEach((consequence, relationshipName) => {
            lifeWisdom.push({
                lesson: `Relationships with ${relationshipName}: ${consequence.description}`,
                context: 'social',
                importance: 0.8
            });
        });
        
        // Transfer to recipients
        for (const recipient of recipients) {
            lifeWisdom.forEach(wisdom => {
                recipient.memory.semantic.set(`life_wisdom_${Date.now()}_${Math.random()}`, {
                    wisdom: wisdom.lesson,
                    context: wisdom.context,
                    reliability: wisdom.importance,
                    source: this.name,
                    type: 'inherited_wisdom'
                });
            });
            
            recipient.addThought(`${this.name} shared profound life wisdom with me. I will carry their insights forward.`);
        }
    }
    
    // Record the lasting impact this NPC had on the community
    recordLegacyImpact(mapGenerator) {
        const legacy = {
            name: this.name,
            age: this.lifecycle.age,
            deathDate: Date.now(),
            contributions: {
                innovations: this.innovation.discoveries.filter(d => d.successful).length,
                knowledgeTransferred: this.knowledge.inheritance.students.length,
                culturalContributions: this.socialSystems.culturalContributions.length,
                childrenRaised: this.family.children.length,
                communityInfluence: this.consequences.communityInfluence
            },
            remembered_for: this.determineWhatRememberedFor()
        };
        
        // Add to community memory
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this) {
                npc.memory.cultural.push({
                    type: 'community_loss',
                    content: `${this.name} passed away, remembered for ${legacy.remembered_for}`,
                    importance: Math.min(1, this.socialSystems.reputation),
                    communityImpact: legacy.contributions
                });
            }
        });
        
        // Store in world history
        if (!mapGenerator.worldHistory) {
            mapGenerator.worldHistory = { deaths: [], legacies: [] };
        }
        mapGenerator.worldHistory.legacies.push(legacy);
    }
    
    // Determine what this NPC will be remembered for
    determineWhatRememberedFor() {
        const accomplishments = [];
        
        if (this.innovation.discoveries.length > 2) {
            accomplishments.push('innovation and discovery');
        }
        if (this.family.children.length > 1) {
            accomplishments.push('raising the next generation');
        }
        if (this.socialSystems.reputation > 0.8) {
            accomplishments.push('leadership and wisdom');
        }
        if (this.knowledge.inheritance.students.length > 3) {
            accomplishments.push('teaching and mentorship');
        }
        if (this.consequences.communityInfluence > 0.7) {
            accomplishments.push('shaping the community');
        }
        
        return accomplishments.length > 0 ? accomplishments.join(' and ') : 'their contributions to survival';
    }
    
    // Handle family grieving and relationships after death
    handleFamilyBereavement(mapGenerator) {
        // Affect partner
        if (this.family.partner) {
            const partner = mapGenerator.npcs.find(npc => npc.name === this.family.partner);
            if (partner) {
                partner.family.partner = null; // Remove partnership
                partner.family.familyBonds.delete(this.name);
                partner.addThought(`${this.name} has passed away. I feel the profound loss of my life partner.`);
                partner.health = Math.max(20, partner.health - 20); // Grief affects health
                partner.mood = Math.max(10, partner.mood - 30); // Grief affects mood
            }
        }
        
        // Affect children
        this.family.children.forEach(childName => {
            const child = mapGenerator.npcs.find(npc => npc.name === childName);
            if (child) {
                child.family.parents = child.family.parents.filter(p => p !== this.name);
                child.family.familyBonds.delete(this.name);
                child.addThought(`My parent ${this.name} has died. I will honor their memory and teachings.`);
                child.mood = Math.max(20, child.mood - 25);
            }
        });
        
        // Affect close relationships
        this.socialSystems.detailedRelationships.forEach((relationship, npcName) => {
            const friend = mapGenerator.npcs.find(npc => npc.name === npcName);
            if (friend && relationship.trust > 70) {
                friend.addThought(`I'll miss ${this.name}. They were an important part of my life.`);
                friend.mood = Math.max(30, friend.mood - 15);
            }
        });
    }
    
    // === AI-DRIVEN CURRENCY EMERGENCE SYSTEM ===
    
    // Evaluate the need for and potential development of currency systems
    async evaluateCurrencyEmergence(mapGenerator) {
        // Only consider currency when community is large enough for complex trade
        if (mapGenerator.npcs.length < 4) return;
        
        // Don't evaluate too frequently
        if (Date.now() - (this.economics.lastCurrencyConsideration || 0) < 300000) { // 5 minutes
            return;
        }
        
        this.economics.lastCurrencyConsideration = Date.now();
        
        // Analyze current economic situation
        const economicAnalysis = this.analyzeEconomicComplexity(mapGenerator);
        
        // If trade complexity is high enough, consider currency solutions
        if (economicAnalysis.complexityScore > 0.6 && economicAnalysis.tradeProblems.length > 0) {
            await this.considerCurrencySolution(economicAnalysis, mapGenerator);
        }
    }
    
    // Analyze the complexity of current economic system
    analyzeEconomicComplexity(mapGenerator) {
        const analysis = {
            totalTrades: 0,
            uniqueTraders: new Set(),
            itemTypes: new Set(),
            tradeProblems: [],
            complexityScore: 0
        };
        
        // Analyze all NPCs' trade history
        mapGenerator.npcs.forEach(npc => {
            if (npc.economics.tradeHistory.length > 0) {
                analysis.totalTrades += npc.economics.tradeHistory.length;
                analysis.uniqueTraders.add(npc.name);
                
                npc.economics.tradeHistory.forEach(trade => {
                    if (trade.offeredItem) analysis.itemTypes.add(trade.offeredItem);
                    if (trade.receivedItem) analysis.itemTypes.add(trade.receivedItem);
                    
                    // Identify trade problems
                    if (trade.difficulty === 'failed_no_match') {
                        analysis.tradeProblems.push('coincidence_of_wants');
                    }
                    if (trade.difficulty === 'value_mismatch') {
                        analysis.tradeProblems.push('value_measurement');
                    }
                });
            }
        });
        
        // Calculate complexity score
        const traderRatio = analysis.uniqueTraders.size / mapGenerator.npcs.length;
        const itemDiversity = Math.min(1, analysis.itemTypes.size / 10);
        const tradeVolume = Math.min(1, analysis.totalTrades / 20);
        
        analysis.complexityScore = (traderRatio * 0.4 + itemDiversity * 0.3 + tradeVolume * 0.3);
        
        return analysis;
    }
    
    // Consider implementing a currency solution using AI reasoning
    async considerCurrencySolution(economicAnalysis, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackCurrencyConsideration(economicAnalysis, mapGenerator);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, a member of a primitive community facing trade difficulties. You're considering whether some form of common exchange medium might solve trading problems. Think like someone discovering economics organically.`
                },
                {
                    role: "user",
                    content: `Current trade situation in our community:
                    - Community size: ${mapGenerator.npcs.length} people
                    - Active traders: ${economicAnalysis.uniqueTraders.size}
                    - Different items being traded: ${economicAnalysis.itemTypes.size}
                    - Total trades attempted: ${economicAnalysis.totalTrades}
                    
                    Trade problems we're experiencing:
                    ${economicAnalysis.tradeProblems.includes('coincidence_of_wants') ? '- Hard to find people who want what I have AND have what I want' : ''}
                    ${economicAnalysis.tradeProblems.includes('value_measurement') ? '- Difficult to determine fair trade ratios between different items' : ''}
                    
                    Your recent trade experiences:
                    ${this.economics.tradeHistory.slice(-3).map(trade => 
                        `- Tried to trade ${trade.offeredItem} for ${trade.wantedItem}: ${trade.outcome}`
                    ).join('\n')}
                    
                    Your reputation in community: ${Math.round(this.socialSystems.reputation * 100)}/100
                    
                    Would you propose using some common item as an exchange medium? What would you suggest and how would it work? Consider what items are portable, durable, and somewhat scarce. Give your reasoning as someone discovering this idea naturally.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 200);
            
            // Parse AI response for currency proposal
            const currencyProposal = this.parseCurrencyProposal(response);
            
            if (currencyProposal.shouldPropose) {
                this.proposeCurrencyToCommunity(currencyProposal, mapGenerator);
            }
            
        } catch (error) {
            console.log(`[AI] Currency consideration failed for ${this.name}:`, error);
            this.fallbackCurrencyConsideration(economicAnalysis, mapGenerator);
        }
    }
    
    // Parse AI response for currency proposal
    parseCurrencyProposal(response) {
        const proposal = {
            shouldPropose: false,
            currencyItem: null,
            reasoning: response
        };
        
        // Check if AI suggests a currency solution
        const lowerResponse = response.toLowerCase();
        const suggestsCurrency = lowerResponse.includes('common') || 
                               lowerResponse.includes('exchange') ||
                               lowerResponse.includes('medium') ||
                               lowerResponse.includes('standard');
        
        if (suggestsCurrency) {
            proposal.shouldPropose = true;
            
            // Try to identify suggested currency item
            const items = ['wood', 'stone', 'berries', 'water', 'fish', 'iron', 'herbs'];
            for (const item of items) {
                if (lowerResponse.includes(item)) {
                    proposal.currencyItem = item;
                    break;
                }
            }
            
            // Default currency if none specified
            if (!proposal.currencyItem) {
                proposal.currencyItem = 'stone'; // Most durable and available
            }
        }
        
        return proposal;
    }
    
    // Propose currency system to the community
    proposeCurrencyToCommunity(proposal, mapGenerator) {
        const currencyIdea = {
            proposer: this.name,
            currencyItem: proposal.currencyItem,
            reasoning: proposal.reasoning,
            proposalTime: Date.now(),
            supporters: [this.name],
            opponents: [],
            status: 'proposed'
        };
        
        // Add to community's economic concepts
        if (!mapGenerator.communityEconomics) {
            mapGenerator.communityEconomics = {
                currencyProposals: [],
                activeCurrency: null,
                exchangeRates: new Map()
            };
        }
        
        mapGenerator.communityEconomics.currencyProposals.push(currencyIdea);
        
        // Log the proposal
        mapGenerator.logEvent(
            `💰 ${this.name} proposes using ${proposal.currencyItem} as a common exchange medium`,
            'economics',
            this
        );
        
        this.addThought(`I've proposed using ${proposal.currencyItem} as currency. This could solve our trade problems.`);
        
        // Record as major action
        this.recordConsequentialAction('currency_proposal',
            `proposed using ${proposal.currencyItem} as community currency`, 'major', []);
        
        // Start community evaluation process
        this.spreadCurrencyIdea(currencyIdea, mapGenerator);
    }
    
    // Spread currency idea to other community members
    spreadCurrencyIdea(currencyIdea, mapGenerator) {
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this && npc.health > 50) {
                // Add currency concept to their knowledge
                npc.memory.semantic.set(`currency_proposal_${currencyIdea.proposer}`, {
                    concept: `${currencyIdea.proposer} suggests using ${currencyIdea.currencyItem} for trading`,
                    proposer: currencyIdea.proposer,
                    currencyItem: currencyIdea.currencyItem,
                    reasoning: currencyIdea.reasoning,
                    reliability: this.socialSystems.reputation,
                    hearAbout: Date.now()
                });
                
                npc.addThought(`${this.name} has an interesting idea about using ${currencyIdea.currencyItem} for trading.`);
            }
        });
    }
    
    // Evaluate community currency proposals
    async evaluateCurrencyProposal(mapGenerator) {
        if (!mapGenerator.communityEconomics || 
            mapGenerator.communityEconomics.currencyProposals.length === 0) {
            return;
        }
        
        // Find proposals this NPC hasn't evaluated yet
        const unevaluatedProposals = mapGenerator.communityEconomics.currencyProposals.filter(proposal => 
            proposal.status === 'proposed' &&
            proposal.proposer !== this.name &&
            !proposal.supporters.includes(this.name) &&
            !proposal.opponents.includes(this.name)
        );
        
        for (const proposal of unevaluatedProposals) {
            await this.evaluateSpecificCurrencyProposal(proposal, mapGenerator);
        }
    }
    
    // Evaluate a specific currency proposal using AI
    async evaluateSpecificCurrencyProposal(proposal, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackProposalEvaluation(proposal);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name} in a primitive community. ${proposal.proposer} has suggested using ${proposal.currencyItem} as a common exchange medium. Consider the practical implications.`
                },
                {
                    role: "user",
                    content: `Currency proposal evaluation:
                    
                    ${proposal.proposer}'s suggestion: Use ${proposal.currencyItem} for trading
                    Their reasoning: "${proposal.reasoning}"
                    
                    Your situation:
                    - Your trade experience: ${this.economics.tradeHistory.length} trades made
                    - Your trade problems: ${this.getTradeProblems()}
                    - Your opinion of ${proposal.proposer}: ${this.getOpinionOf(proposal.proposer)}
                    - Your ${proposal.currencyItem} availability: ${this.getItemAvailability(proposal.currencyItem)}
                    
                    Community context:
                    - Community size: ${mapGenerator.npcs.length} people
                    - Current supporters: ${proposal.supporters.length}
                    - How common is ${proposal.currencyItem}: ${this.assessItemCommonness(proposal.currencyItem, mapGenerator)}
                    
                    Do you support this currency idea? Consider: Is ${proposal.currencyItem} practical? Do you trust ${proposal.proposer}? Would this help your trading? Give your decision and reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 150);
            
            // Parse support decision
            const supportsProposal = response.toLowerCase().includes('support') ||
                                   response.toLowerCase().includes('agree') ||
                                   response.toLowerCase().includes('good idea') ||
                                   response.toLowerCase().includes('yes');
            
            if (supportsProposal) {
                proposal.supporters.push(this.name);
                this.addThought(`I support ${proposal.proposer}'s currency idea. ${response.split('.')[0]}.`);
            } else {
                proposal.opponents.push(this.name);
                this.addThought(`I don't support using ${proposal.currencyItem} as currency. ${response.split('.')[0]}.`);
            }
            
            // Check if proposal should be adopted
            this.checkCurrencyAdoption(proposal, mapGenerator);
            
        } catch (error) {
            console.log(`[AI] Currency proposal evaluation failed for ${this.name}:`, error);
            this.fallbackProposalEvaluation(proposal);
        }
    }
    
    // Check if currency proposal should be adopted by community
    checkCurrencyAdoption(proposal, mapGenerator) {
        const totalVoters = proposal.supporters.length + proposal.opponents.length;
        const communitySize = mapGenerator.npcs.length;
        
        // Need majority support and significant participation
        if (totalVoters >= Math.max(3, communitySize * 0.6)) {
            const supportRatio = proposal.supporters.length / totalVoters;
            
            if (supportRatio > 0.6) {
                // Adopt the currency
                proposal.status = 'adopted';
                mapGenerator.communityEconomics.activeCurrency = proposal.currencyItem;
                
                mapGenerator.logEvent(
                    `🏦 Community adopts ${proposal.currencyItem} as currency! (${proposal.supporters.length}/${totalVoters} support)`,
                    'economics',
                    this
                );
                
                // Initialize exchange rates
                this.initializeCurrencySystem(proposal, mapGenerator);
                
            } else {
                // Reject the proposal
                proposal.status = 'rejected';
                mapGenerator.logEvent(
                    `❌ Community rejects ${proposal.currencyItem} currency proposal (${proposal.supporters.length}/${totalVoters} support)`,
                    'economics',
                    this
                );
            }
        }
    }
    
    // Initialize the currency system with basic exchange rates
    initializeCurrencySystem(proposal, mapGenerator) {
        // Set initial exchange rates based on item scarcity and utility
        const exchangeRates = new Map();
        const currencyItem = proposal.currencyItem;
        
        // Common items to currency ratios
        exchangeRates.set('wood', currencyItem === 'wood' ? 1 : 2);
        exchangeRates.set('stone', currencyItem === 'stone' ? 1 : 2);
        exchangeRates.set('berries', currencyItem === 'berries' ? 1 : 3);
        exchangeRates.set('water', currencyItem === 'water' ? 1 : 4);
        exchangeRates.set('herbs', currencyItem === 'herbs' ? 1 : 3);
        exchangeRates.set('fish', currencyItem === 'fish' ? 1 : 5);
        exchangeRates.set('iron', currencyItem === 'iron' ? 1 : 8);
        
        mapGenerator.communityEconomics.exchangeRates = exchangeRates;
        
        // Teach currency concept to all NPCs
        mapGenerator.npcs.forEach(npc => {
            npc.memory.semantic.set('community_currency', {
                currencyItem: currencyItem,
                adoptionDate: Date.now(),
                exchangeRates: Object.fromEntries(exchangeRates),
                concept: 'agreed-upon medium of exchange for trading'
            });
            
            npc.economics.usesCurrency = true;
            npc.economics.currencyItem = currencyItem;
        });
    }
    
    // Helper methods for currency evaluation
    getTradeProblems() {
        const problems = [];
        this.economics.tradeHistory.forEach(trade => {
            if (trade.difficulty === 'failed_no_match') {
                problems.push('finding mutual wants');
            }
            if (trade.difficulty === 'value_mismatch') {
                problems.push('determining fair values');
            }
        });
        return problems.length > 0 ? problems.join(', ') : 'none recently';
    }
    
    getOpinionOf(npcName) {
        const relationship = this.socialSystems.detailedRelationships.get(npcName);
        if (!relationship) return 'neutral (no strong relationship)';
        
        const trust = relationship.trust;
        if (trust > 80) return 'high trust';
        if (trust > 60) return 'moderate trust';
        if (trust > 40) return 'some trust';
        return 'low trust';
    }
    
    getItemAvailability(itemType) {
        const count = this.inventory.filter(item => item.type === itemType).reduce(
            (sum, item) => sum + (item.quantity || 1), 0
        );
        
        if (count === 0) return 'none';
        if (count < 3) return 'few';
        if (count < 6) return 'some';
        return 'many';
    }
    
    assessItemCommonness(itemType, mapGenerator) {
        const totalCount = mapGenerator.npcs.reduce((sum, npc) => {
            return sum + npc.inventory.filter(item => item.type === itemType)
                .reduce((itemSum, item) => itemSum + (item.quantity || 1), 0);
        }, 0);
        
        const avgPerPerson = totalCount / mapGenerator.npcs.length;
        
        if (avgPerPerson < 1) return 'rare';
        if (avgPerPerson < 2) return 'uncommon';
        if (avgPerPerson < 4) return 'common';
        return 'abundant';
    }
    
    // Fallback currency consideration without AI
    fallbackCurrencyConsideration(economicAnalysis, mapGenerator) {
        if (economicAnalysis.complexityScore > 0.7 && 
            this.socialSystems.reputation > 0.6 &&
            this.economics.tradeHistory.length > 3) {
            
            // Propose stone as currency (most durable and available)
            this.proposeCurrencyToCommunity({
                currencyItem: 'stone',
                reasoning: 'Stone is durable and we all can find it'
            }, mapGenerator);
        }
    }
    
    // Fallback proposal evaluation without AI
    fallbackProposalEvaluation(proposal) {
        const trust = this.getOpinionOf(proposal.proposer);
        const hasTradeProblems = this.economics.tradeHistory.some(t => 
            t.difficulty === 'failed_no_match' || t.difficulty === 'value_mismatch'
        );
        
        if (trust.includes('high') && hasTradeProblems) {
            proposal.supporters.push(this.name);
        } else if (Math.random() > 0.5) {
            proposal.supporters.push(this.name);
        } else {
            proposal.opponents.push(this.name);
        }
    }
    
    // === ORGANIC ECONOMIC SPECIALIZATION AND INTERDEPENDENCE ===
    
    // Evaluate and develop economic specialization based on comparative advantage
    async evaluateEconomicSpecialization(mapGenerator) {
        // Don't evaluate too frequently
        if (Date.now() - (this.specialization.lastSpecializationEvaluation || 0) < 240000) { // 4 minutes
            return;
        }
        
        this.specialization.lastSpecializationEvaluation = Date.now();
        
        // Analyze current skill proficiencies and community needs
        const specializationAnalysis = this.analyzeSpecializationPotential(mapGenerator);
        
        // Consider focusing on most promising specialization
        if (specializationAnalysis.shouldSpecialize) {
            await this.considerSpecializationFocus(specializationAnalysis, mapGenerator);
        }
        
        // Evaluate interdependence opportunities
        await this.evaluateInterdependenceOpportunities(mapGenerator);
    }
    
    // Analyze potential for specialization based on skills and community context
    analyzeSpecializationPotential(mapGenerator) {
        const analysis = {
            topSkills: [],
            communityNeeds: new Map(),
            competitionLevel: new Map(),
            shouldSpecialize: false,
            recommendedFocus: null
        };
        
        // Identify this NPC's top skills
        this.specialization.skillSuccess.forEach((successData, skill) => {
            if (successData.attempts > 3 && successData.rate > 0.6) { // Minimum experience and success
                analysis.topSkills.push({
                    skill: skill,
                    rate: successData.rate,
                    attempts: successData.attempts,
                    experience: successData.attempts * successData.rate
                });
            }
        });
        
        // Sort by experience and success rate
        analysis.topSkills.sort((a, b) => b.experience - a.experience);
        
        // Analyze community needs and competition
        const skillDemand = this.assessCommunitySkillDemand(mapGenerator);
        const skillSupply = this.assessCommunitySkillSupply(mapGenerator);
        
        analysis.topSkills.forEach(skillData => {
            const demand = skillDemand.get(skillData.skill) || 0;
            const supply = skillSupply.get(skillData.skill) || 0;
            const competition = supply / Math.max(1, demand);
            
            analysis.competitionLevel.set(skillData.skill, competition);
            analysis.communityNeeds.set(skillData.skill, demand - supply);
        });
        
        // Determine if specialization is beneficial
        if (analysis.topSkills.length > 0) {
            const bestSkill = analysis.topSkills[0];
            const needGap = analysis.communityNeeds.get(bestSkill.skill) || 0;
            const competition = analysis.competitionLevel.get(bestSkill.skill) || 1;
            
            // Specialize if there's demand and low competition
            if (needGap > 0 && competition < 1.5 && bestSkill.rate > 0.7) {
                analysis.shouldSpecialize = true;
                analysis.recommendedFocus = bestSkill.skill;
            }
        }
        
        return analysis;
    }
    
    // Assess community demand for different skills
    assessCommunitySkillDemand(mapGenerator) {
        const demand = new Map();
        
        mapGenerator.npcs.forEach(npc => {
            if (npc === this) return;
            
            // Analyze their needs and failed attempts
            npc.specialization.skillSuccess.forEach((successData, skill) => {
                if (successData.rate < 0.4 && successData.attempts > 2) {
                    // They struggle with this skill, creates demand
                    demand.set(skill, (demand.get(skill) || 0) + (1 - successData.rate));
                }
            });
            
            // High-need situations create skill demand
            const urgentNeed = npc.getMostUrgentNeed();
            if (urgentNeed.urgency > 70) {
                const relatedSkills = this.getSkillsForNeed(urgentNeed.need);
                relatedSkills.forEach(skill => {
                    demand.set(skill, (demand.get(skill) || 0) + 0.5);
                });
            }
        });
        
        return demand;
    }
    
    // Assess community supply of different skills
    assessCommunitySkillSupply(mapGenerator) {
        const supply = new Map();
        
        mapGenerator.npcs.forEach(npc => {
            if (npc === this) return;
            
            npc.specialization.skillSuccess.forEach((successData, skill) => {
                if (successData.rate > 0.6 && successData.attempts > 3) {
                    // They're good at this skill, contributes to supply
                    supply.set(skill, (supply.get(skill) || 0) + successData.rate);
                }
            });
        });
        
        return supply;
    }
    
    // Get skills that can address specific needs
    getSkillsForNeed(needType) {
        const skillMap = {
            'hunger': ['gathering', 'hunting', 'crafting', 'farming'],
            'thirst': ['gathering', 'exploring', 'building'],
            'shelter': ['building', 'crafting', 'exploring'],
            'warmth': ['building', 'crafting', 'gathering'],
            'safety': ['building', 'crafting', 'socializing']
        };
        
        return skillMap[needType] || [];
    }
    
    // Consider focusing on a particular specialization using AI
    async considerSpecializationFocus(analysis, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackSpecializationDecision(analysis);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, considering whether to focus more on developing a particular skill that seems to be in demand in your community. Think about the practical benefits and trade-offs of specialization.`
                },
                {
                    role: "user",
                    content: `Specialization opportunity analysis:
                    
                    Your top skills:
                    ${analysis.topSkills.slice(0, 3).map(skill => 
                        `- ${skill.skill}: ${Math.round(skill.rate * 100)}% success rate (${skill.attempts} attempts)`
                    ).join('\n')}
                    
                    Community situation:
                    - Recommended focus: ${analysis.recommendedFocus}
                    - Community need for ${analysis.recommendedFocus}: ${Math.round((analysis.communityNeeds.get(analysis.recommendedFocus) || 0) * 10) / 10}
                    - Competition level: ${Math.round((analysis.competitionLevel.get(analysis.recommendedFocus) || 0) * 10) / 10}x
                    
                    Your current status:
                    - Health: ${Math.round(this.health)}/100
                    - Resources: ${this.inventory.length} items
                    - Experience points: ${this.experiencePoints}
                    - Community reputation: ${Math.round(this.socialSystems.reputation * 100)}/100
                    
                    Would you benefit from focusing more on ${analysis.recommendedFocus}? Consider: Could this make you valuable to the community? Would people seek your help? Could you trade your skills? Give your decision and reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 150);
            
            const shouldSpecialize = response.toLowerCase().includes('focus') ||
                                   response.toLowerCase().includes('specialize') ||
                                   response.toLowerCase().includes('valuable') ||
                                   response.toLowerCase().includes('yes');
            
            if (shouldSpecialize) {
                this.adoptSpecialization(analysis.recommendedFocus, response, mapGenerator);
            }
            
        } catch (error) {
            console.log(`[AI] Specialization consideration failed for ${this.name}:`, error);
            this.fallbackSpecializationDecision(analysis);
        }
    }
    
    // Adopt a specialization focus
    adoptSpecialization(specialization, reasoning, mapGenerator) {
        // Set primary specialization
        this.specialization.primaryFocus = specialization;
        this.specialization.focusAdoptionDate = Date.now();
        this.specialization.focusReasoning = reasoning;
        
        // Increase learning rate for specialized skill
        if (!this.specialization.learningBonus) {
            this.specialization.learningBonus = new Map();
        }
        this.specialization.learningBonus.set(specialization, 1.5); // 50% faster learning
        
        // Update community role
        const roleMapping = {
            'gathering': 'Resource Gatherer',
            'crafting': 'Toolmaker',
            'building': 'Builder',
            'exploring': 'Scout',
            'socializing': 'Mediator',
            'experimenting': 'Innovator',
            'hunting': 'Hunter',
            'farming': 'Farmer'
        };
        
        this.emergentRole = roleMapping[specialization] || `${specialization} Specialist`;
        
        // Log specialization adoption
        mapGenerator.logEvent(
            `🎯 ${this.name} focuses on ${specialization}, becoming the community's ${this.emergentRole}`,
            'economics',
            this
        );
        
        this.addThought(`I'm focusing on ${specialization}. This could make me valuable to the community.`);
        
        // Record as major action
        this.recordConsequentialAction('specialization_adoption',
            `specialized in ${specialization}`, 'major', []);
        
        // Announce specialization to community
        this.announceSpecializationToCommunity(mapGenerator);
    }
    
    // Announce specialization to the community
    announceSpecializationToCommunity(mapGenerator) {
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this && npc.health > 50) {
                // Add specialization knowledge to their memory
                npc.memory.semantic.set(`specialist_${this.name}`, {
                    specialist: this.name,
                    specialization: this.specialization.primaryFocus,
                    role: this.emergentRole,
                    announcedDate: Date.now(),
                    reliability: this.socialSystems.reputation
                });
                
                npc.addThought(`${this.name} has become our ${this.emergentRole}. I should remember this for future needs.`);
            }
        });
    }
    
    // Evaluate opportunities for economic interdependence
    async evaluateInterdependenceOpportunities(mapGenerator) {
        // Look for specialists who could help with our weaknesses
        const weaknesses = this.identifySkillWeaknesses();
        const availableSpecialists = this.findCommunitySpecialists(mapGenerator);
        
        for (const weakness of weaknesses) {
            const specialists = availableSpecialists.filter(s => s.specialization === weakness.skill);
            
            if (specialists.length > 0) {
                await this.considerInterdependentRelationship(weakness, specialists[0], mapGenerator);
            }
        }
    }
    
    // Identify areas where this NPC struggles
    identifySkillWeaknesses() {
        const weaknesses = [];
        
        this.specialization.skillSuccess.forEach((successData, skill) => {
            if (successData.attempts > 2 && successData.rate < 0.4) {
                weaknesses.push({
                    skill: skill,
                    rate: successData.rate,
                    attempts: successData.attempts,
                    severity: (1 - successData.rate) * successData.attempts
                });
            }
        });
        
        // Sort by severity (how much we struggle with it)
        return weaknesses.sort((a, b) => b.severity - a.severity);
    }
    
    // Find community members with specializations
    findCommunitySpecialists(mapGenerator) {
        const specialists = [];
        
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this && npc.specialization.primaryFocus) {
                specialists.push({
                    name: npc.name,
                    npc: npc,
                    specialization: npc.specialization.primaryFocus,
                    role: npc.emergentRole,
                    reputation: npc.socialSystems.reputation
                });
            }
        });
        
        return specialists;
    }
    
    // Consider forming an interdependent relationship with a specialist
    async considerInterdependentRelationship(weakness, specialist, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackInterdependenceConsideration(weakness, specialist);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. You struggle with ${weakness.skill} but ${specialist.name} specializes in it. Consider whether you should establish a regular working relationship.`
                },
                {
                    role: "user",
                    content: `Interdependence opportunity:
                    
                    Your struggle: ${weakness.skill} (${Math.round(weakness.rate * 100)}% success rate)
                    Available specialist: ${specialist.name} (${specialist.role})
                    
                    Your situation:
                    - Your specialization: ${this.specialization.primaryFocus || 'none yet'}
                    - Your role: ${this.emergentRole}
                    - Your relationship with ${specialist.name}: ${this.getOpinionOf(specialist.name)}
                    - Your reputation: ${Math.round(this.socialSystems.reputation * 100)}/100
                    
                    Trade possibilities:
                    - You could offer: ${this.getWhatYouCanOffer()}
                    - They might want: ${this.getWhatTheyMightWant(specialist.npc)}
                    
                    Would you benefit from regularly working with ${specialist.name} for ${weakness.skill} tasks? Consider forming a ongoing partnership where you exchange services. Give your decision and reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 150);
            
            const wantsPartnership = response.toLowerCase().includes('partnership') ||
                                   response.toLowerCase().includes('work with') ||
                                   response.toLowerCase().includes('collaborate') ||
                                   response.toLowerCase().includes('yes');
            
            if (wantsPartnership) {
                this.proposeInterdependentPartnership(weakness, specialist, response, mapGenerator);
            }
            
        } catch (error) {
            console.log(`[AI] Interdependence consideration failed for ${this.name}:`, error);
            this.fallbackInterdependenceConsideration(weakness, specialist);
        }
    }
    
    // Get what this NPC can offer in trade
    getWhatYouCanOffer() {
        const offerings = [];
        
        if (this.specialization.primaryFocus) {
            offerings.push(`${this.specialization.primaryFocus} services`);
        }
        
        if (this.inventory.length > 3) {
            offerings.push('resources and materials');
        }
        
        if (this.socialSystems.reputation > 0.7) {
            offerings.push('social connections');
        }
        
        return offerings.length > 0 ? offerings.join(', ') : 'my time and effort';
    }
    
    // Determine what another NPC might want
    getWhatTheyMightWant(otherNPC) {
        const urgentNeed = otherNPC.getMostUrgentNeed();
        const wants = [];
        
        if (urgentNeed.urgency > 60) {
            wants.push(`help with ${urgentNeed.need}`);
        }
        
        if (otherNPC.inventory.length < 3) {
            wants.push('resources');
        }
        
        if (this.specialization.primaryFocus && 
            otherNPC.specialization.skillSuccess.get(this.specialization.primaryFocus)?.rate < 0.5) {
            wants.push(`${this.specialization.primaryFocus} assistance`);
        }
        
        return wants.length > 0 ? wants.join(', ') : 'mutual cooperation';
    }
    
    // Propose an interdependent partnership
    proposeInterdependentPartnership(weakness, specialist, reasoning, mapGenerator) {
        const partnership = {
            proposer: this.name,
            specialist: specialist.name,
            proposerNeed: weakness.skill,
            specialistSkill: specialist.specialization,
            reasoning: reasoning,
            proposalDate: Date.now(),
            status: 'proposed'
        };
        
        // Add to community economic relationships
        if (!mapGenerator.economicPartnerships) {
            mapGenerator.economicPartnerships = [];
        }
        mapGenerator.economicPartnerships.push(partnership);
        
        // Notify the specialist
        specialist.npc.memory.semantic.set(`partnership_proposal_${this.name}`, {
            proposer: this.name,
            proposerNeed: weakness.skill,
            mySpecialty: specialist.specialization,
            reasoning: reasoning,
            proposalDate: Date.now()
        });
        
        specialist.npc.addThought(`${this.name} wants to form a working partnership around ${weakness.skill}. Interesting idea.`);
        
        // Log the proposal
        mapGenerator.logEvent(
            `🤝 ${this.name} proposes economic partnership with ${specialist.name} (${weakness.skill} ↔ ${specialist.specialization})`,
            'economics',
            this
        );
        
        this.addThought(`I've proposed a working partnership with ${specialist.name}. This could solve my ${weakness.skill} problems.`);
    }
    
    // Fallback methods without AI
    fallbackSpecializationDecision(analysis) {
        if (analysis.shouldSpecialize && 
            this.socialSystems.reputation > 0.5 &&
            Math.random() > 0.6) {
            
            this.adoptSpecialization(analysis.recommendedFocus, 
                'Focusing on what I do best', mapGenerator);
        }
    }
    
    fallbackInterdependenceConsideration(weakness, specialist) {
        const trust = this.getOpinionOf(specialist.name);
        const desperation = weakness.severity;
        
        if (trust.includes('trust') && desperation > 2) {
            this.proposeInterdependentPartnership(weakness, specialist, 
                'Need help with this skill', mapGenerator);
        }
    }
    
    // === EMERGENT GOVERNMENT AND LEADERSHIP SELECTION ===
    
    // Evaluate need for governance and leadership structures
    async evaluateGovernanceNeeds(mapGenerator) {
        // Only consider governance when community is large enough
        if (mapGenerator.npcs.length < 3) return;
        
        // Don't evaluate too frequently
        if (Date.now() - (this.governance.lastGovernanceEvaluation || 0) < 360000) { // 6 minutes
            return;
        }
        
        this.governance.lastGovernanceEvaluation = Date.now();
        
        // Analyze current community challenges
        const governanceAnalysis = this.analyzeCommunityGovernanceNeeds(mapGenerator);
        
        // Consider proposing governance solutions
        if (governanceAnalysis.needsGovernance) {
            await this.considerGovernanceProposal(governanceAnalysis, mapGenerator);
        }
        
        // Evaluate existing leadership
        await this.evaluateCurrentLeadership(mapGenerator);
    }
    
    // Analyze community challenges that require governance
    analyzeCommunityGovernanceNeeds(mapGenerator) {
        const analysis = {
            conflicts: 0,
            resourceDisputes: 0,
            coordinationProblems: 0,
            leadershipGaps: 0,
            needsGovernance: false,
            urgentIssues: []
        };
        
        // Count interpersonal conflicts
        mapGenerator.npcs.forEach(npc => {
            npc.socialSystems.detailedRelationships.forEach((relationship, otherName) => {
                if (relationship.trust < 30 || relationship.respect < 30) {
                    analysis.conflicts++;
                }
            });
            
            // Check for resource disputes
            if (npc.economics.debtRelations.size > 0) {
                analysis.resourceDisputes += npc.economics.debtRelations.size;
            }
            
            // Look for coordination problems
            if (npc.consequences.communityInfluence < 0.2 && npc.socialSystems.reputation > 0.6) {
                analysis.coordinationProblems++;
            }
        });
        
        // Assess current leadership
        const currentLeaders = this.identifyCurrentLeaders(mapGenerator);
        if (currentLeaders.length === 0 && mapGenerator.npcs.length > 4) {
            analysis.leadershipGaps = 1;
            analysis.urgentIssues.push('no_leadership');
        }
        
        // Determine if governance is needed
        const totalProblems = analysis.conflicts + analysis.resourceDisputes + 
                            analysis.coordinationProblems + analysis.leadershipGaps;
        
        if (totalProblems >= mapGenerator.npcs.length * 0.3) { // Problems affecting 30% of community
            analysis.needsGovernance = true;
            
            if (analysis.conflicts > 2) analysis.urgentIssues.push('conflict_resolution');
            if (analysis.resourceDisputes > 1) analysis.urgentIssues.push('resource_management');
            if (analysis.coordinationProblems > 1) analysis.urgentIssues.push('coordination');
        }
        
        return analysis;
    }
    
    // Identify current informal leaders in the community
    identifyCurrentLeaders(mapGenerator) {
        const leaders = [];
        
        mapGenerator.npcs.forEach(npc => {
            if (npc.socialSystems.leadership.followers.length > 0 ||
                npc.socialSystems.leadership.influence > 0.5 ||
                npc.consequences.communityInfluence > 0.6) {
                
                leaders.push({
                    name: npc.name,
                    npc: npc,
                    followers: npc.socialSystems.leadership.followers.length,
                    influence: npc.socialSystems.leadership.influence,
                    communityImpact: npc.consequences.communityInfluence,
                    leadershipScore: this.calculateLeadershipScore(npc)
                });
            }
        });
        
        return leaders.sort((a, b) => b.leadershipScore - a.leadershipScore);
    }
    
    // Calculate leadership potential score
    calculateLeadershipScore(npc) {
        const charisma = npc.socialSystems.leadership.charisma / 100;
        const competence = npc.socialSystems.leadership.competence / 100;
        const reputation = npc.socialSystems.reputation;
        const communityImpact = npc.consequences.communityInfluence;
        const experience = Math.min(1, npc.experiencePoints / 100);
        
        return (charisma * 0.25 + competence * 0.3 + reputation * 0.25 + 
                communityImpact * 0.15 + experience * 0.05);
    }
    
    // Consider proposing governance structures using AI
    async considerGovernanceProposal(analysis, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackGovernanceProposal(analysis, mapGenerator);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, observing problems in your community that might require organized leadership or rules. Think about practical solutions for maintaining order and cooperation.`
                },
                {
                    role: "user",
                    content: `Community governance analysis:
                    
                    Current problems:
                    - Interpersonal conflicts: ${analysis.conflicts}
                    - Resource disputes: ${analysis.resourceDisputes} 
                    - Coordination problems: ${analysis.coordinationProblems}
                    - Leadership gaps: ${analysis.leadershipGaps}
                    
                    Urgent issues: ${analysis.urgentIssues.join(', ') || 'none'}
                    
                    Community context:
                    - Size: ${mapGenerator.npcs.length} people
                    - Your reputation: ${Math.round(this.socialSystems.reputation * 100)}/100
                    - Your leadership experience: ${this.socialSystems.leadership.competence}/100
                    - Current leaders: ${this.identifyCurrentLeaders(mapGenerator).length}
                    
                    Your situation:
                    - Your charisma: ${this.socialSystems.leadership.charisma}/100
                    - Your followers: ${this.socialSystems.leadership.followers.length}
                    - Your community influence: ${Math.round(this.consequences.communityInfluence * 100)}/100
                    
                    Should the community establish some form of organized leadership or rules? What kind of governance would help? Consider: Should there be a leader? How should decisions be made? What rules might help? Give your proposal and reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 200);
            
            // Parse governance proposal
            const governanceProposal = this.parseGovernanceProposal(response, analysis);
            
            if (governanceProposal.shouldPropose) {
                this.proposeGovernanceSystem(governanceProposal, mapGenerator);
            }
            
        } catch (error) {
            console.log(`[AI] Governance proposal failed for ${this.name}:`, error);
            this.fallbackGovernanceProposal(analysis, mapGenerator);
        }
    }
    
    // Parse AI response for governance proposal
    parseGovernanceProposal(response, analysis) {
        const proposal = {
            shouldPropose: false,
            governanceType: 'council',
            reasoning: response,
            focusAreas: []
        };
        
        const lowerResponse = response.toLowerCase();
        
        // Check if AI suggests governance
        const suggestsGovernance = lowerResponse.includes('leader') ||
                                 lowerResponse.includes('rules') ||
                                 lowerResponse.includes('organize') ||
                                 lowerResponse.includes('structure') ||
                                 lowerResponse.includes('council') ||
                                 lowerResponse.includes('governance');
        
        if (suggestsGovernance) {
            proposal.shouldPropose = true;
            
            // Determine governance type
            if (lowerResponse.includes('single leader') || lowerResponse.includes('chief')) {
                proposal.governanceType = 'chieftain';
            } else if (lowerResponse.includes('council') || lowerResponse.includes('group')) {
                proposal.governanceType = 'council';
            } else if (lowerResponse.includes('democratic') || lowerResponse.includes('vote')) {
                proposal.governanceType = 'democratic';
            }
            
            // Identify focus areas based on urgent issues
            if (analysis.urgentIssues.includes('conflict_resolution')) {
                proposal.focusAreas.push('conflict_resolution');
            }
            if (analysis.urgentIssues.includes('resource_management')) {
                proposal.focusAreas.push('resource_allocation');
            }
            if (analysis.urgentIssues.includes('coordination')) {
                proposal.focusAreas.push('community_coordination');
            }
        }
        
        return proposal;
    }
    
    // Propose a governance system to the community
    proposeGovernanceSystem(proposal, mapGenerator) {
        const governanceProposal = {
            proposer: this.name,
            governanceType: proposal.governanceType,
            focusAreas: proposal.focusAreas,
            reasoning: proposal.reasoning,
            proposalDate: Date.now(),
            supporters: [this.name],
            opponents: [],
            status: 'proposed'
        };
        
        // Add to community governance proposals
        if (!mapGenerator.governanceSystem) {
            mapGenerator.governanceSystem = {
                proposals: [],
                activeGovernance: null,
                leaders: [],
                rules: []
            };
        }
        
        mapGenerator.governanceSystem.proposals.push(governanceProposal);
        
        // Log the proposal
        mapGenerator.logEvent(
            `🏛️ ${this.name} proposes ${proposal.governanceType} governance focusing on ${proposal.focusAreas.join(', ')}`,
            'governance',
            this
        );
        
        this.addThought(`I've proposed ${proposal.governanceType} governance. Our community needs better organization.`);
        
        // Record as major action
        this.recordConsequentialAction('governance_proposal',
            `proposed ${proposal.governanceType} governance system`, 'major', []);
        
        // Spread governance idea to community
        this.spreadGovernanceIdea(governanceProposal, mapGenerator);
    }
    
    // Spread governance idea to community members
    spreadGovernanceIdea(proposal, mapGenerator) {
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this && npc.health > 50) {
                // Add governance concept to their knowledge
                npc.memory.semantic.set(`governance_proposal_${proposal.proposer}`, {
                    proposer: proposal.proposer,
                    governanceType: proposal.governanceType,
                    focusAreas: proposal.focusAreas,
                    reasoning: proposal.reasoning,
                    reliability: this.socialSystems.reputation,
                    heardAbout: Date.now()
                });
                
                npc.addThought(`${this.name} suggests we need ${proposal.governanceType} governance. Worth considering.`);
            }
        });
    }
    
    // Evaluate governance proposals from others
    async evaluateGovernanceProposal(mapGenerator) {
        if (!mapGenerator.governanceSystem || 
            mapGenerator.governanceSystem.proposals.length === 0) {
            return;
        }
        
        // Find unevaluated proposals
        const unevaluatedProposals = mapGenerator.governanceSystem.proposals.filter(proposal =>
            proposal.status === 'proposed' &&
            proposal.proposer !== this.name &&
            !proposal.supporters.includes(this.name) &&
            !proposal.opponents.includes(this.name)
        );
        
        for (const proposal of unevaluatedProposals) {
            await this.evaluateSpecificGovernanceProposal(proposal, mapGenerator);
        }
    }
    
    // Evaluate specific governance proposal using AI
    async evaluateSpecificGovernanceProposal(proposal, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackGovernanceEvaluation(proposal);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. ${proposal.proposer} has suggested establishing ${proposal.governanceType} governance. Consider whether this would benefit you and the community.`
                },
                {
                    role: "user",
                    content: `Governance proposal evaluation:
                    
                    ${proposal.proposer}'s proposal: ${proposal.governanceType} governance
                    Focus areas: ${proposal.focusAreas.join(', ')}
                    Their reasoning: "${proposal.reasoning}"
                    
                    Your situation:
                    - Your relationship with ${proposal.proposer}: ${this.getOpinionOf(proposal.proposer)}
                    - Your leadership potential: ${Math.round(this.calculateLeadershipScore(this) * 100)}/100
                    - Your current influence: ${Math.round(this.consequences.communityInfluence * 100)}/100
                    - Your reputation: ${Math.round(this.socialSystems.reputation * 100)}/100
                    
                    Community context:
                    - Current problems you've observed: ${this.getObservedCommunityProblems(mapGenerator)}
                    - Current supporters: ${proposal.supporters.length}
                    - Community size: ${mapGenerator.npcs.length}
                    
                    Do you support this governance proposal? Consider: Would this system help the community? Would it affect your status? Do you trust ${proposal.proposer} to implement it fairly? Give your decision and reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 150);
            
            const supportsProposal = response.toLowerCase().includes('support') ||
                                   response.toLowerCase().includes('agree') ||
                                   response.toLowerCase().includes('good idea') ||
                                   response.toLowerCase().includes('yes');
            
            if (supportsProposal) {
                proposal.supporters.push(this.name);
                this.addThought(`I support ${proposal.proposer}'s governance proposal. ${response.split('.')[0]}.`);
            } else {
                proposal.opponents.push(this.name);
                this.addThought(`I oppose ${proposal.proposer}'s governance proposal. ${response.split('.')[0]}.`);
            }
            
            // Check if proposal should be adopted
            this.checkGovernanceAdoption(proposal, mapGenerator);
            
        } catch (error) {
            console.log(`[AI] Governance evaluation failed for ${this.name}:`, error);
            this.fallbackGovernanceEvaluation(proposal);
        }
    }
    
    // Get observed community problems for evaluation context
    getObservedCommunityProblems(mapGenerator) {
        const problems = [];
        
        // Check for conflicts in relationships
        let conflictCount = 0;
        this.socialSystems.detailedRelationships.forEach(relationship => {
            if (relationship.trust < 40) conflictCount++;
        });
        if (conflictCount > 0) problems.push(`${conflictCount} relationship conflicts`);
        
        // Check for resource disputes
        if (this.economics.debtRelations.size > 0) {
            problems.push('resource disputes');
        }
        
        // Check for coordination issues
        if (mapGenerator.npcs.some(npc => npc.consequences.communityInfluence < 0.2)) {
            problems.push('coordination issues');
        }
        
        return problems.length > 0 ? problems.join(', ') : 'none major';
    }
    
    // Check if governance proposal should be adopted
    checkGovernanceAdoption(proposal, mapGenerator) {
        const totalVoters = proposal.supporters.length + proposal.opponents.length;
        const communitySize = mapGenerator.npcs.length;
        
        // Need majority support and significant participation
        if (totalVoters >= Math.max(3, communitySize * 0.6)) {
            const supportRatio = proposal.supporters.length / totalVoters;
            
            if (supportRatio > 0.6) {
                // Adopt the governance system
                proposal.status = 'adopted';
                this.implementGovernanceSystem(proposal, mapGenerator);
                
            } else {
                // Reject the proposal
                proposal.status = 'rejected';
                mapGenerator.logEvent(
                    `❌ Community rejects ${proposal.governanceType} governance proposal (${proposal.supporters.length}/${totalVoters} support)`,
                    'governance',
                    this
                );
            }
        }
    }
    
    // Implement adopted governance system
    implementGovernanceSystem(proposal, mapGenerator) {
        mapGenerator.governanceSystem.activeGovernance = {
            type: proposal.governanceType,
            focusAreas: proposal.focusAreas,
            establishedDate: Date.now(),
            establishedBy: proposal.proposer,
            supporters: proposal.supporters
        };
        
        mapGenerator.logEvent(
            `🏛️ Community adopts ${proposal.governanceType} governance! (${proposal.supporters.length} supporters)`,
            'governance',
            this
        );
        
        // Initiate leadership selection if governance type requires it
        if (proposal.governanceType === 'chieftain') {
            this.initiateLeadershipSelection(mapGenerator, 'single');
        } else if (proposal.governanceType === 'council') {
            this.initiateLeadershipSelection(mapGenerator, 'council');
        }
        
        // Teach governance concept to all NPCs
        mapGenerator.npcs.forEach(npc => {
            npc.memory.semantic.set('community_governance', {
                governanceType: proposal.governanceType,
                focusAreas: proposal.focusAreas,
                establishedDate: Date.now(),
                concept: 'organized system for community decisions and coordination'
            });
        });
    }
    
    // Initiate leadership selection process
    initiateLeadershipSelection(mapGenerator, selectionType) {
        const leadershipSelection = {
            type: selectionType,
            initiated: Date.now(),
            candidates: [],
            votes: new Map(),
            status: 'nomination'
        };
        
        // Identify potential candidates
        const potentialLeaders = this.identifyCurrentLeaders(mapGenerator);
        
        // Add high-reputation NPCs as potential candidates
        mapGenerator.npcs.forEach(npc => {
            const leadershipScore = this.calculateLeadershipScore(npc);
            if (leadershipScore > 0.4 && !potentialLeaders.some(l => l.name === npc.name)) {
                potentialLeaders.push({
                    name: npc.name,
                    npc: npc,
                    leadershipScore: leadershipScore
                });
            }
        });
        
        leadershipSelection.candidates = potentialLeaders.slice(0, 5); // Top 5 candidates
        
        mapGenerator.governanceSystem.leadershipSelection = leadershipSelection;
        
        mapGenerator.logEvent(
            `🗳️ Leadership selection begins: ${leadershipSelection.candidates.map(c => c.name).join(', ')} nominated`,
            'governance',
            this
        );
        
        // Start voting process
        setTimeout(() => {
            this.conductLeadershipVoting(mapGenerator);
        }, 1000); // Brief delay for realism
    }
    
    // Conduct leadership voting
    async conductLeadershipVoting(mapGenerator) {
        const selection = mapGenerator.governanceSystem.leadershipSelection;
        if (!selection || selection.status !== 'nomination') return;
        
        selection.status = 'voting';
        
        // Each NPC votes for their preferred candidate
        for (const npc of mapGenerator.npcs) {
            if (npc.health > 30) { // Only healthy NPCs can vote
                const vote = await this.selectLeadershipCandidate(npc, selection.candidates, mapGenerator);
                selection.votes.set(npc.name, vote);
            }
        }
        
        // Count votes and select leader(s)
        this.finalizeLeadershipSelection(selection, mapGenerator);
    }
    
    // NPCs select their preferred leadership candidate
    async selectLeadershipCandidate(voter, candidates, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackLeadershipVote(voter, candidates);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${voter.name}, voting for community leadership. Consider who would best serve the community's needs and represent your interests.`
                },
                {
                    role: "user",
                    content: `Leadership candidates:
                    ${candidates.map(c => 
                        `- ${c.name}: Leadership score ${Math.round(c.leadershipScore * 100)}/100, ` +
                        `Your relationship: ${voter.getOpinionOf(c.name)}`
                    ).join('\n')}
                    
                    Your situation:
                    - Your reputation: ${Math.round(voter.socialSystems.reputation * 100)}/100
                    - Your most urgent need: ${voter.getMostUrgentNeed().need}
                    - Your community role: ${voter.emergentRole}
                    
                    Community context:
                    - Size: ${mapGenerator.npcs.length} people
                    - Current challenges: governance, coordination, cooperation
                    
                    Who would you vote for as leader? Consider their competence, trustworthiness, and ability to help the community. Choose one candidate name.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.7, 100);
            
            // Find mentioned candidate
            for (const candidate of candidates) {
                if (response.toLowerCase().includes(candidate.name.toLowerCase())) {
                    return candidate.name;
                }
            }
            
            // Fallback to highest reputation candidate
            return candidates[0]?.name || null;
            
        } catch (error) {
            console.log(`[AI] Leadership voting failed for ${voter.name}:`, error);
            return this.fallbackLeadershipVote(voter, candidates);
        }
    }
    
    // Finalize leadership selection based on votes
    finalizeLeadershipSelection(selection, mapGenerator) {
        const voteCounts = new Map();
        
        // Count votes
        selection.votes.forEach(vote => {
            if (vote) {
                voteCounts.set(vote, (voteCounts.get(vote) || 0) + 1);
            }
        });
        
        // Sort by vote count
        const results = Array.from(voteCounts.entries())
            .sort((a, b) => b[1] - a[1]);
        
        if (results.length > 0) {
            if (selection.type === 'single') {
                // Select single leader
                const winner = results[0][0];
                this.installLeader(winner, mapGenerator, results);
                
            } else if (selection.type === 'council') {
                // Select top 3 as council
                const councilMembers = results.slice(0, 3).map(r => r[0]);
                this.installCouncil(councilMembers, mapGenerator, results);
            }
        }
        
        selection.status = 'completed';
    }
    
    // Install single leader
    installLeader(leaderName, mapGenerator, voteResults) {
        const leader = mapGenerator.npcs.find(npc => npc.name === leaderName);
        if (!leader) return;
        
        mapGenerator.governanceSystem.leaders = [{
            name: leaderName,
            role: 'Chief',
            installedDate: Date.now(),
            votes: voteResults.find(r => r[0] === leaderName)?.[1] || 0
        }];
        
        // Update leader's status
        leader.socialSystems.leadership.competence = Math.min(100, leader.socialSystems.leadership.competence + 20);
        leader.socialSystems.leadership.influence = Math.min(1, leader.socialSystems.leadership.influence + 0.3);
        leader.emergentRole = 'Community Chief';
        
        mapGenerator.logEvent(
            `👑 ${leaderName} becomes Community Chief with ${voteResults.find(r => r[0] === leaderName)?.[1]} votes`,
            'governance',
            leader
        );
        
        leader.addThought(`I've been chosen as Community Chief. This is a great responsibility.`);
    }
    
    // Install council
    installCouncil(councilMembers, mapGenerator, voteResults) {
        mapGenerator.governanceSystem.leaders = councilMembers.map(memberName => ({
            name: memberName,
            role: 'Council Member',
            installedDate: Date.now(),
            votes: voteResults.find(r => r[0] === memberName)?.[1] || 0
        }));
        
        // Update council members' status
        councilMembers.forEach(memberName => {
            const member = mapGenerator.npcs.find(npc => npc.name === memberName);
            if (member) {
                member.socialSystems.leadership.competence = Math.min(100, member.socialSystems.leadership.competence + 15);
                member.socialSystems.leadership.influence = Math.min(1, member.socialSystems.leadership.influence + 0.2);
                member.emergentRole = 'Council Member';
                member.addThought(`I've been elected to the Council. We must work together for the community.`);
            }
        });
        
        mapGenerator.logEvent(
            `🏛️ Council formed: ${councilMembers.join(', ')} elected as community leaders`,
            'governance',
            this
        );
    }
    
    // Evaluate current leadership performance
    async evaluateCurrentLeadership(mapGenerator) {
        if (!mapGenerator.governanceSystem?.leaders || 
            mapGenerator.governanceSystem.leaders.length === 0) {
            return;
        }
        
        // Only evaluate if leadership has been in place for a while
        const leadershipAge = Date.now() - mapGenerator.governanceSystem.leaders[0].installedDate;
        if (leadershipAge < 300000) return; // 5 minutes minimum
        
        // Assess leadership performance
        const performance = this.assessLeadershipPerformance(mapGenerator);
        
        // Consider calling for new leadership if performance is poor
        if (performance.overallScore < 0.4 && Math.random() < 0.1) {
            await this.considerLeadershipChallenge(performance, mapGenerator);
        }
    }
    
    // Assess how well current leaders are performing
    assessLeadershipPerformance(mapGenerator) {
        const performance = {
            conflictResolution: 0,
            communityCoordination: 0,
            resourceManagement: 0,
            overallScore: 0
        };
        
        // Evaluate based on community improvements since leadership establishment
        const leadershipStartDate = mapGenerator.governanceSystem.leaders[0].installedDate;
        
        // Check if conflicts have decreased
        let currentConflicts = 0;
        mapGenerator.npcs.forEach(npc => {
            npc.socialSystems.detailedRelationships.forEach(relationship => {
                if (relationship.trust < 30) currentConflicts++;
            });
        });
        
        // Simple scoring based on community state
        performance.conflictResolution = Math.max(0, 1 - (currentConflicts / mapGenerator.npcs.length));
        performance.communityCoordination = mapGenerator.npcs.filter(npc => 
            npc.consequences.communityInfluence > 0.3).length / mapGenerator.npcs.length;
        performance.resourceManagement = mapGenerator.npcs.filter(npc => 
            npc.inventory.length > 2).length / mapGenerator.npcs.length;
        
        performance.overallScore = (performance.conflictResolution + 
                                  performance.communityCoordination + 
                                  performance.resourceManagement) / 3;
        
        return performance;
    }
    
    // Fallback methods without AI
    fallbackGovernanceProposal(analysis, mapGenerator) {
        if (analysis.needsGovernance && 
            this.socialSystems.reputation > 0.6 && 
            this.socialSystems.leadership.charisma > 60) {
            
            this.proposeGovernanceSystem({
                governanceType: 'council',
                focusAreas: ['coordination'],
                reasoning: 'We need better organization'
            }, mapGenerator);
        }
    }
    
    fallbackGovernanceEvaluation(proposal) {
        const trust = this.getOpinionOf(proposal.proposer);
        const leadershipAmbition = this.socialSystems.leadership.charisma > 70;
        
        if (trust.includes('trust') && !leadershipAmbition) {
            proposal.supporters.push(this.name);
        } else {
            proposal.opponents.push(this.name);
        }
    }
    
    fallbackLeadershipVote(voter, candidates) {
        // Vote for candidate with best relationship
        let bestCandidate = null;
        let bestRelationship = 0;
        
        candidates.forEach(candidate => {
            const relationship = voter.socialSystems.detailedRelationships.get(candidate.name);
            const relationshipScore = relationship ? relationship.trust + relationship.respect : 0;
            
            if (relationshipScore > bestRelationship) {
                bestRelationship = relationshipScore;
                bestCandidate = candidate.name;
            }
        });
        
        return bestCandidate || candidates[0]?.name;
    }
    
    // === ENHANCED ENVIRONMENTAL RESPONSIVENESS ===
    
    // Evaluate environmental conditions and adapt strategy using AI
    async evaluateEnvironmentalAdaptation(mapGenerator) {
        const now = Date.now();
        
        // Throttle evaluation to once every 2 minutes per NPC
        if (now - this.environmentalAdaptation.lastEnvironmentalEvaluation < 120000) return;
        this.environmentalAdaptation.lastEnvironmentalEvaluation = now;
        
        // Analyze current environmental conditions
        const environmentalAnalysis = this.analyzeEnvironmentalConditions(mapGenerator);
        
        // Use AI to determine adaptive strategy if available
        if (window.AIService) {
            try {
                await this.aiDrivenEnvironmentalAdaptation(environmentalAnalysis, mapGenerator);
            } catch (error) {
                console.log(`[ENVIRONMENT] AI adaptation failed for ${this.name}:`, error);
                this.fallbackEnvironmentalAdaptation(environmentalAnalysis, mapGenerator);
            }
        } else {
            this.fallbackEnvironmentalAdaptation(environmentalAnalysis, mapGenerator);
        }
    }
    
    // Analyze current environmental conditions
    analyzeEnvironmentalConditions(mapGenerator) {
        const currentSeason = mapGenerator.environmentalPressures.currentSeason;
        const scarcities = [];
        const abundances = [];
        
        // Check resource availability
        mapGenerator.environmentalPressures.abundance.forEach((abundance, resourceType) => {
            if (abundance.scarcityLevel > 0.6) {
                scarcities.push({ resource: resourceType, level: abundance.scarcityLevel, trend: abundance.trend });
            } else if (abundance.scarcityLevel < 0.2) {
                abundances.push({ resource: resourceType, level: abundance.scarcityLevel, trend: abundance.trend });
            }
        });
        
        // Check recent environmental events
        const recentEvents = mapGenerator.environmentalPressures.scarcityEvents || [];
        const lastEvent = recentEvents.length > 0 ? recentEvents[recentEvents.length - 1] : null;
        
        // Check population pressure
        const populationPressure = mapGenerator.environmentalPressures.populationPressure;
        
        return {
            currentSeason,
            scarcities,
            abundances,
            lastEvent,
            populationPressure,
            shouldAdapt: scarcities.length > 0 || populationPressure > 1.2 || 
                        (lastEvent && Date.now() - lastEvent.timestamp < 300000) // Recent event
        };
    }
    
    // AI-driven environmental adaptation strategies
    async aiDrivenEnvironmentalAdaptation(analysis, mapGenerator) {
        if (!analysis.shouldAdapt) return;
        
        const messages = [{
            role: "system",
            content: `You are ${this.name}, a member of a primitive community facing environmental challenges. You have these attributes:
            - Intelligence: ${this.attributes.intelligence}/100 (affects planning and problem-solving)
            - Perception: ${this.attributes.perception}/100 (affects environmental awareness)
            - Creativity: ${this.attributes.creativity}/100 (affects innovative solutions)
            - Social: ${this.attributes.social}/100 (affects ability to organize group responses)
            
            Your survival instincts and community spirit drive you to find solutions to environmental pressures.`
        }, {
            role: "user", 
            content: `Environmental situation analysis:
            Current season: ${analysis.currentSeason}
            
            Resource scarcities: ${analysis.scarcities.map(s => 
                `${s.resource} (${Math.round(s.level * 100)}% scarce, ${s.trend})`
            ).join(', ') || 'None'}
            
            Resource abundances: ${analysis.abundances.map(a => 
                `${a.resource} (abundant, ${a.trend})`  
            ).join(', ') || 'None'}
            
            Population pressure: ${Math.round(analysis.populationPressure * 100)}%
            ${analysis.lastEvent ? `Recent event: ${analysis.lastEvent.type}` : ''}
            
            Community size: ${mapGenerator.npcs.length} people
            
            What adaptation strategy should you propose or implement? Consider:
            - Resource conservation and management
            - Seasonal preparation and storage
            - Community cooperation and coordination
            - Innovation and problem-solving
            - Migration or settlement changes
            
            Propose a specific, actionable adaptation strategy in 1-2 sentences.`
        }];
        
        const response = await window.AIService.makeRequest(messages, 0.8, 150);
        this.implementEnvironmentalAdaptation(response, analysis, mapGenerator);
    }
    
    // Implement environmental adaptation strategy
    implementEnvironmentalAdaptation(strategy, analysis, mapGenerator) {
        // Parse strategy type from AI response
        const strategyType = this.parseAdaptationStrategy(strategy);
        
        // Record adaptation in memory
        this.memory.episodic.push({
            type: 'environmental_adaptation',
            description: `Adapted to environmental pressures: ${strategy}`,
            timestamp: Date.now(),
            significance: 0.8,
            context: 'survival_strategy',
            season: analysis.currentSeason,
            trigger: analysis.scarcities.length > 0 ? 'scarcity' : 'population_pressure'
        });
        
        // Add to consequences for community impact tracking
        this.consequences.environmentalContributions.push({
            type: 'adaptation_strategy',
            strategy: strategyType,
            reasoning: strategy,
            season: analysis.currentSeason,
            impact: 'community_resilience'
        });
        
        // Implement strategy effects
        switch (strategyType) {
            case 'conservation':
                this.implementConservationStrategy(analysis, mapGenerator);
                break;
            case 'storage':
                this.implementStorageStrategy(analysis, mapGenerator);
                break;
            case 'cooperation':
                this.implementCooperationStrategy(analysis, mapGenerator);
                break;
            case 'innovation':
                this.implementInnovationStrategy(analysis, mapGenerator);
                break;
            case 'migration':
                this.implementMigrationStrategy(analysis, mapGenerator);
                break;
            default:
                this.implementGeneralAdaptation(analysis, mapGenerator);
        }
        
        // Communicate strategy to community
        this.addThought(`I'm implementing an environmental adaptation strategy: ${strategy.substring(0, 100)}...`);
        
        mapGenerator.logEvent(
            `${this.name} implements environmental adaptation: ${strategyType}`,
            'environmental'
        );
    }
    
    // Parse adaptation strategy type from AI response
    parseAdaptationStrategy(response) {
        const lowerResponse = response.toLowerCase();
        
        if (lowerResponse.includes('conserv') || lowerResponse.includes('ration') || lowerResponse.includes('reduce')) {
            return 'conservation';
        } else if (lowerResponse.includes('stor') || lowerResponse.includes('save') || lowerResponse.includes('stockpile')) {
            return 'storage';
        } else if (lowerResponse.includes('cooperat') || lowerResponse.includes('work together') || lowerResponse.includes('organize')) {
            return 'cooperation';
        } else if (lowerResponse.includes('innovat') || lowerResponse.includes('creat') || lowerResponse.includes('invent')) {
            return 'innovation';
        } else if (lowerResponse.includes('move') || lowerResponse.includes('migrat') || lowerResponse.includes('relocat')) {
            return 'migration';
        } else {
            return 'general';
        }
    }
    
    // Implement conservation strategy
    implementConservationStrategy(analysis, mapGenerator) {
        // Reduce resource consumption temporarily
        this.environmentalAdaptation.conservationMode = true;
        this.environmentalAdaptation.conservationUntil = Date.now() + 600000; // 10 minutes
        
        // Improve resource efficiency
        analysis.scarcities.forEach(scarcity => {
            const currentEfficiency = this.resourceManagement.efficiency.get(scarcity.resource) || 1.0;
            this.resourceManagement.efficiency.set(scarcity.resource, Math.min(2.0, currentEfficiency + 0.2));
        });
    }
    
    // Implement storage strategy  
    implementStorageStrategy(analysis, mapGenerator) {
        // Increase storage capacity and behavior
        this.environmentalAdaptation.storageBonus = true;
        this.environmentalAdaptation.storageBonusUntil = Date.now() + 1200000; // 20 minutes
        
        // Focus on collecting abundant resources for storage
        analysis.abundances.forEach(abundance => {
            this.resourceManagement.wantedItems.push(abundance.resource);
        });
    }
    
    // Implement cooperation strategy
    implementCooperationStrategy(analysis, mapGenerator) {
        // Increase willingness to share and trade
        this.environmentalAdaptation.cooperationBonus = true;
        this.environmentalAdaptation.cooperationBonusUntil = Date.now() + 900000; // 15 minutes
        
        // Enhance social bonds during crisis
        this.socialSystems.detailedRelationships.forEach(relationship => {
            relationship.trust = Math.min(100, relationship.trust + 5);
        });
    }
    
    // Implement innovation strategy
    implementInnovationStrategy(analysis, mapGenerator) {
        // Boost creativity and experimentation
        this.environmentalAdaptation.innovationBonus = true;
        this.environmentalAdaptation.innovationBonusUntil = Date.now() + 1800000; // 30 minutes
        
        // Increase experimentation rate
        this.attributes.creativity = Math.min(100, this.attributes.creativity + 10);
    }
    
    // Implement migration strategy
    implementMigrationStrategy(analysis, mapGenerator) {
        // Consider relocation if environmental pressure is severe
        if (analysis.populationPressure > 1.5) {
            this.environmentalAdaptation.consideringMigration = true;
            this.environmentalAdaptation.migrationEvaluationUntil = Date.now() + 300000; // 5 minutes
            
            // Explore different areas of the map
            this.environmentalAdaptation.explorationBonus = true;
        }
    }
    
    // Implement general adaptation
    implementGeneralAdaptation(analysis, mapGenerator) {
        // Boost general survival awareness
        this.environmentalAdaptation.generalAdaptation = true;
        this.environmentalAdaptation.generalAdaptationUntil = Date.now() + 600000; // 10 minutes
        
        // Increase environmental monitoring
        this.environmentalAdaptation.lastEnvironmentalEvaluation -= 60000; // Evaluate more frequently
    }
    
    // Fallback environmental adaptation without AI
    fallbackEnvironmentalAdaptation(analysis, mapGenerator) {
        if (!analysis.shouldAdapt) return;
        
        // Simple rule-based adaptations
        if (analysis.scarcities.length > 0) {
            // Conservation mode for scarce resources
            this.implementConservationStrategy(analysis, mapGenerator);
            
            // Focus on abundant resources if available
            if (analysis.abundances.length > 0) {
                this.implementStorageStrategy(analysis, mapGenerator);
            }
        }
        
        if (analysis.populationPressure > 1.5) {
            // Cooperation during high population pressure
            this.implementCooperationStrategy(analysis, mapGenerator);
        }
        
        this.addThought(`I need to adapt to these challenging environmental conditions.`);
    }

    // === ORGANIC CULTURAL DEVELOPMENT (RITUALS, BELIEFS) ===
    
    // Evaluate opportunities for cultural development and ritual creation
    async evaluateCulturalDevelopment(mapGenerator) {
        // Don't evaluate too frequently
        if (Date.now() - (this.socialSystems.lastCulturalEvaluation || 0) < 420000) { // 7 minutes
            return;
        }
        
        this.socialSystems.lastCulturalEvaluation = Date.now();
        
        // Analyze shared experiences and cultural opportunities
        const culturalAnalysis = this.analyzeCulturalOpportunities(mapGenerator);
        
        // Consider creating new cultural practices
        if (culturalAnalysis.shouldCreateCulture) {
            await this.considerCulturalCreation(culturalAnalysis, mapGenerator);
        }
        
        // Evaluate existing cultural practices
        await this.evaluateExistingCultures(mapGenerator);
    }
    
    // Analyze opportunities for cultural development
    analyzeCulturalOpportunities(mapGenerator) {
        const analysis = {
            sharedExperiences: [],
            communalEvents: [],
            culturalGaps: [],
            shouldCreateCulture: false,
            suggestedType: null
        };
        
        // Identify significant shared experiences
        const significantEvents = this.identifySharedSignificantEvents(mapGenerator);
        analysis.sharedExperiences = significantEvents;
        
        // Look for patterns that could become traditions
        const communalPatterns = this.identifyCommunalPatterns(mapGenerator);
        analysis.communalEvents = communalPatterns;
        
        // Identify cultural gaps (areas lacking rituals/traditions)
        const culturalNeeds = this.identifyCulturalNeeds(mapGenerator);
        analysis.culturalGaps = culturalNeeds;
        
        // Determine if new culture should be created
        if (significantEvents.length > 0 || 
            communalPatterns.length > 0 || 
            culturalNeeds.length > 0) {
            
            analysis.shouldCreateCulture = true;
            
            // Suggest type based on most prominent factor
            if (significantEvents.length > 0) {
                analysis.suggestedType = 'commemorative';
            } else if (communalPatterns.length > 0) {
                analysis.suggestedType = 'celebratory';
            } else {
                analysis.suggestedType = 'functional';
            }
        }
        
        return analysis;
    }
    
    // Identify significant events that could become commemorated
    identifySharedSignificantEvents(mapGenerator) {
        const sharedEvents = [];
        
        // Look for major community events in memory
        this.memory.episodic.forEach(memory => {
            if (memory.significance > 0.7 && memory.communityImpact) {
                // Check if others remember this event too
                const othersRemember = mapGenerator.npcs.filter(npc => 
                    npc !== this && 
                    npc.memory.episodic.some(m => 
                        Math.abs(m.timestamp - memory.timestamp) < 60000 && // Within 1 minute
                        m.significance > 0.5
                    )
                ).length;
                
                if (othersRemember >= Math.max(2, mapGenerator.npcs.length * 0.4)) {
                    sharedEvents.push({
                        type: 'significant_event',
                        description: memory.description,
                        timestamp: memory.timestamp,
                        significance: memory.significance,
                        rememberedBy: othersRemember + 1
                    });
                }
            }
        });
        
        return sharedEvents;
    }
    
    // Identify communal patterns that could become traditions
    identifyCommunalPatterns(mapGenerator) {
        const patterns = [];
        
        // Look for recurring group activities
        const groupActivities = new Map();
        
        mapGenerator.npcs.forEach(npc => {
            npc.socialSystems.recentInteractions.forEach(interaction => {
                if (interaction.type === 'group_activity') {
                    const key = interaction.activity;
                    groupActivities.set(key, (groupActivities.get(key) || 0) + 1);
                }
            });
        });
        
        // Identify frequently repeated activities
        groupActivities.forEach((count, activity) => {
            if (count >= mapGenerator.npcs.length * 2) { // Each NPC on average twice
                patterns.push({
                    type: 'recurring_activity',
                    activity: activity,
                    frequency: count,
                    participants: count
                });
            }
        });
        
        // Look for seasonal or time-based patterns
        const currentSeason = this.environment.currentSeason || 'normal';
        if (currentSeason !== 'normal' && mapGenerator.npcs.length > 3) {
            patterns.push({
                type: 'seasonal_pattern',
                season: currentSeason,
                community: mapGenerator.npcs.length
            });
        }
        
        return patterns;
    }
    
    // Identify areas where cultural practices might be beneficial
    identifyCulturalNeeds(mapGenerator) {
        const needs = [];
        
        // Check for social cohesion needs
        let averageTrust = 0;
        let relationshipCount = 0;
        
        mapGenerator.npcs.forEach(npc => {
            npc.socialSystems.detailedRelationships.forEach(relationship => {
                averageTrust += relationship.trust;
                relationshipCount++;
            });
        });
        
        if (relationshipCount > 0) {
            averageTrust /= relationshipCount;
            if (averageTrust < 60) {
                needs.push({
                    type: 'social_cohesion',
                    description: 'Community trust is low',
                    urgency: 1 - (averageTrust / 100)
                });
            }
        }
        
        // Check for grief/loss support needs
        if (mapGenerator.worldHistory?.legacies?.length > 0) {
            const recentDeaths = mapGenerator.worldHistory.legacies.filter(legacy => 
                Date.now() - legacy.deathDate < 600000 // Within 10 minutes
            );
            
            if (recentDeaths.length > 0) {
                needs.push({
                    type: 'grief_support',
                    description: 'Community has experienced loss',
                    recentDeaths: recentDeaths.length
                });
            }
        }
        
        // Check for celebration needs (major achievements)
        const recentAchievements = mapGenerator.npcs.filter(npc => 
            npc.consequences.innovations.length > 0 ||
            npc.specialization.primaryFocus ||
            npc.socialSystems.leadership.influence > 0.5
        ).length;
        
        if (recentAchievements >= mapGenerator.npcs.length * 0.3) {
            needs.push({
                type: 'achievement_celebration',
                description: 'Community has notable achievements to celebrate',
                achievers: recentAchievements
            });
        }
        
        return needs;
    }
    
    // Consider creating new cultural practices using AI
    async considerCulturalCreation(analysis, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackCulturalCreation(analysis, mapGenerator);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, considering whether your community should develop new traditions, rituals, or cultural practices. Think about what would strengthen community bonds and provide meaning.`
                },
                {
                    role: "user",
                    content: `Cultural development opportunity:
                    
                    Shared significant experiences:
                    ${analysis.sharedExperiences.map(exp => 
                        `- ${exp.description} (remembered by ${exp.rememberedBy} people)`
                    ).join('\n') || '- None recently'}
                    
                    Recurring community patterns:
                    ${analysis.communalEvents.map(pattern => 
                        `- ${pattern.activity || pattern.season}: ${pattern.frequency || 'seasonal'} occurrences`
                    ).join('\n') || '- None identified'}
                    
                    Community needs:
                    ${analysis.culturalGaps.map(need => 
                        `- ${need.description} (${need.type})`
                    ).join('\n') || '- Community seems well-bonded'}
                    
                    Your situation:
                    - Your reputation: ${Math.round(this.socialSystems.reputation * 100)}/100
                    - Your social influence: ${Math.round(this.consequences.communityInfluence * 100)}/100
                    - Community size: ${mapGenerator.npcs.length} people
                    - Your cultural contributions: ${this.socialSystems.culturalContributions.length}
                    
                    Should the community develop a new tradition, ritual, or cultural practice? What would you suggest? Consider: Would this bring people together? Help with community needs? Honor important events? Give your proposal and reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 200);
            
            // Parse cultural proposal
            const culturalProposal = this.parseCulturalProposal(response, analysis);
            
            if (culturalProposal.shouldPropose) {
                this.proposeCulturalPractice(culturalProposal, mapGenerator);
            }
            
        } catch (error) {
            console.log(`[AI] Cultural creation failed for ${this.name}:`, error);
            this.fallbackCulturalCreation(analysis, mapGenerator);
        }
    }
    
    // Parse AI response for cultural proposal
    parseCulturalProposal(response, analysis) {
        const proposal = {
            shouldPropose: false,
            practiceType: 'ritual',
            name: '',
            purpose: '',
            reasoning: response
        };
        
        const lowerResponse = response.toLowerCase();
        
        // Check if AI suggests a cultural practice
        const suggestsCulture = lowerResponse.includes('tradition') ||
                              lowerResponse.includes('ritual') ||
                              lowerResponse.includes('ceremony') ||
                              lowerResponse.includes('celebration') ||
                              lowerResponse.includes('practice') ||
                              lowerResponse.includes('custom');
        
        if (suggestsCulture) {
            proposal.shouldPropose = true;
            
            // Determine practice type
            if (lowerResponse.includes('celebration') || lowerResponse.includes('festival')) {
                proposal.practiceType = 'celebration';
            } else if (lowerResponse.includes('ceremony') || lowerResponse.includes('ritual')) {
                proposal.practiceType = 'ceremony';
            } else if (lowerResponse.includes('tradition') || lowerResponse.includes('custom')) {
                proposal.practiceType = 'tradition';
            } else if (lowerResponse.includes('memorial') || lowerResponse.includes('remember')) {
                proposal.practiceType = 'memorial';
            }
            
            // Extract practice name (simple pattern matching)
            const namePatterns = [
                /(?:call it|name it|called?) (?:the )?([^.!?]+)/i,
                /(?:tradition|ritual|ceremony) (?:of )?([^.!?]+)/i,
                /([^.!?]+) (?:tradition|ritual|ceremony)/i
            ];
            
            for (const pattern of namePatterns) {
                const match = response.match(pattern);
                if (match) {
                    proposal.name = match[1].trim();
                    break;
                }
            }
            
            // Default name if none found
            if (!proposal.name) {
                proposal.name = `${proposal.practiceType} of unity`;
            }
            
            // Determine purpose based on analysis
            if (analysis.culturalGaps.some(gap => gap.type === 'social_cohesion')) {
                proposal.purpose = 'strengthen community bonds';
            } else if (analysis.culturalGaps.some(gap => gap.type === 'grief_support')) {
                proposal.purpose = 'honor those who have passed';
            } else if (analysis.sharedExperiences.length > 0) {
                proposal.purpose = 'commemorate significant events';
            } else {
                proposal.purpose = 'celebrate community achievements';
            }
        }
        
        return proposal;
    }
    
    // Propose new cultural practice to community
    proposeCulturalPractice(proposal, mapGenerator) {
        const culturalPractice = {
            proposer: this.name,
            name: proposal.name,
            type: proposal.practiceType,
            purpose: proposal.purpose,
            reasoning: proposal.reasoning,
            proposalDate: Date.now(),
            participants: [this.name],
            supporters: [this.name],
            opponents: [],
            status: 'proposed',
            practiceDetails: this.developPracticeDetails(proposal)
        };
        
        // Add to community cultural practices
        if (!mapGenerator.culturalPractices) {
            mapGenerator.culturalPractices = [];
        }
        
        mapGenerator.culturalPractices.push(culturalPractice);
        
        // Log the proposal
        mapGenerator.logEvent(
            `🎭 ${this.name} proposes ${proposal.name}, a ${proposal.practiceType} to ${proposal.purpose}`,
            'culture',
            this
        );
        
        this.addThought(`I've proposed ${proposal.name}. This could bring our community together.`);
        
        // Record as cultural contribution
        this.socialSystems.culturalContributions.push({
            type: 'cultural_proposal',
            name: proposal.name,
            date: Date.now(),
            impact: 'proposed'
        });
        
        // Record as consequential action
        this.recordConsequentialAction('cultural_creation',
            `proposed ${proposal.name} cultural practice`, 'major', []);
        
        // Spread cultural idea to community
        this.spreadCulturalIdea(culturalPractice, mapGenerator);
    }
    
    // Develop specific details for the cultural practice
    developPracticeDetails(proposal) {
        const details = {
            frequency: 'as_needed',
            location: 'community_area',
            activities: [],
            symbolism: '',
            participation: 'voluntary'
        };
        
        // Set details based on practice type
        switch (proposal.practiceType) {
            case 'celebration':
                details.frequency = 'seasonal';
                details.activities = ['gathering', 'sharing_stories', 'communal_meal'];
                details.symbolism = 'renewal and community strength';
                break;
                
            case 'ceremony':
                details.frequency = 'milestone_based';
                details.activities = ['ritual_gathering', 'symbolic_actions', 'group_participation'];
                details.symbolism = 'transition and community bonding';
                break;
                
            case 'memorial':
                details.frequency = 'when_needed';
                details.activities = ['remembrance_gathering', 'sharing_memories', 'honoring_legacy'];
                details.symbolism = 'continuity and respect for ancestors';
                break;
                
            case 'tradition':
                details.frequency = 'regular';
                details.activities = ['community_gathering', 'shared_activity', 'knowledge_sharing'];
                details.symbolism = 'unity and shared identity';
                break;
        }
        
        return details;
    }
    
    // Spread cultural idea to community members
    spreadCulturalIdea(practice, mapGenerator) {
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this && npc.health > 50) {
                // Add cultural practice to their knowledge
                npc.memory.semantic.set(`cultural_practice_${practice.name}`, {
                    proposer: practice.proposer,
                    name: practice.name,
                    type: practice.type,
                    purpose: practice.purpose,
                    reasoning: practice.reasoning,
                    reliability: this.socialSystems.reputation,
                    heardAbout: Date.now()
                });
                
                npc.addThought(`${this.name} suggests we adopt ${practice.name}. It could be meaningful for our community.`);
            }
        });
    }
    
    // Evaluate existing cultural practices and proposals
    async evaluateExistingCultures(mapGenerator) {
        if (!mapGenerator.culturalPractices || mapGenerator.culturalPractices.length === 0) {
            return;
        }
        
        // Find unevaluated cultural proposals
        const unevaluatedPractices = mapGenerator.culturalPractices.filter(practice =>
            practice.status === 'proposed' &&
            practice.proposer !== this.name &&
            !practice.supporters.includes(this.name) &&
            !practice.opponents.includes(this.name)
        );
        
        for (const practice of unevaluatedPractices) {
            await this.evaluateSpecificCulturalPractice(practice, mapGenerator);
        }
        
        // Participate in established cultural practices
        const activePractices = mapGenerator.culturalPractices.filter(practice => 
            practice.status === 'active'
        );
        
        for (const practice of activePractices) {
            if (Math.random() < 0.3) { // 30% chance to participate
                this.participateInCulturalPractice(practice, mapGenerator);
            }
        }
    }
    
    // Evaluate specific cultural practice using AI
    async evaluateSpecificCulturalPractice(practice, mapGenerator) {
        if (!window.AIService) {
            return this.fallbackCulturalEvaluation(practice);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. ${practice.proposer} has suggested ${practice.name}, a ${practice.type} to ${practice.purpose}. Consider whether this cultural practice would benefit you and the community.`
                },
                {
                    role: "user",
                    content: `Cultural practice evaluation:
                    
                    Proposed practice: ${practice.name}
                    Type: ${practice.type}
                    Purpose: ${practice.purpose}
                    Proposer's reasoning: "${practice.reasoning}"
                    
                    Your situation:
                    - Your relationship with ${practice.proposer}: ${this.getOpinionOf(practice.proposer)}
                    - Your cultural contributions: ${this.socialSystems.culturalContributions.length}
                    - Your social connections: ${this.socialSystems.detailedRelationships.size}
                    - Your reputation: ${Math.round(this.socialSystems.reputation * 100)}/100
                    
                    Community context:
                    - Community size: ${mapGenerator.npcs.length}
                    - Current supporters: ${practice.supporters.length}
                    - Community cohesion: ${this.assessCommunityCohesion(mapGenerator)}
                    
                    Would you support and participate in ${practice.name}? Consider: Would this practice help the community? Does it match your values? Would you enjoy participating? Give your decision and reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 150);
            
            const supportsPractice = response.toLowerCase().includes('support') ||
                                   response.toLowerCase().includes('participate') ||
                                   response.toLowerCase().includes('good idea') ||
                                   response.toLowerCase().includes('yes');
            
            if (supportsPractice) {
                practice.supporters.push(this.name);
                this.addThought(`I support ${practice.name}. ${response.split('.')[0]}.`);
            } else {
                practice.opponents.push(this.name);
                this.addThought(`I don't support ${practice.name}. ${response.split('.')[0]}.`);
            }
            
            // Check if practice should be adopted
            this.checkCulturalAdoption(practice, mapGenerator);
            
        } catch (error) {
            console.log(`[AI] Cultural evaluation failed for ${this.name}:`, error);
            this.fallbackCulturalEvaluation(practice);
        }
    }
    
    // Assess community cohesion for cultural evaluation
    assessCommunityCohesion(mapGenerator) {
        let totalTrust = 0;
        let relationshipCount = 0;
        
        mapGenerator.npcs.forEach(npc => {
            npc.socialSystems.detailedRelationships.forEach(relationship => {
                totalTrust += relationship.trust;
                relationshipCount++;
            });
        });
        
        if (relationshipCount === 0) return 'unknown';
        
        const averageTrust = totalTrust / relationshipCount;
        
        if (averageTrust > 80) return 'very strong';
        if (averageTrust > 60) return 'strong';
        if (averageTrust > 40) return 'moderate';
        if (averageTrust > 20) return 'weak';
        return 'very weak';
    }
    
    // Check if cultural practice should be adopted
    checkCulturalAdoption(practice, mapGenerator) {
        const totalVoters = practice.supporters.length + practice.opponents.length;
        const communitySize = mapGenerator.npcs.length;
        
        // Need majority support and reasonable participation
        if (totalVoters >= Math.max(2, communitySize * 0.5)) {
            const supportRatio = practice.supporters.length / totalVoters;
            
            if (supportRatio > 0.6) {
                // Adopt the cultural practice
                practice.status = 'active';
                practice.adoptedDate = Date.now();
                
                mapGenerator.logEvent(
                    `🎭 Community adopts ${practice.name}! (${practice.supporters.length}/${totalVoters} support)`,
                    'culture',
                    this
                );
                
                // Add to all participants' cultural memory
                this.establishCulturalPractice(practice, mapGenerator);
                
            } else {
                // Reject the practice
                practice.status = 'rejected';
                mapGenerator.logEvent(
                    `❌ Community rejects ${practice.name} (${practice.supporters.length}/${totalVoters} support)`,
                    'culture',
                    this
                );
            }
        }
    }
    
    // Establish cultural practice in community memory
    establishCulturalPractice(practice, mapGenerator) {
        mapGenerator.npcs.forEach(npc => {
            if (practice.supporters.includes(npc.name)) {
                // Add to cultural memory
                npc.memory.cultural.push({
                    type: 'adopted_practice',
                    name: practice.name,
                    practiceType: practice.type,
                    purpose: practice.purpose,
                    adoptedDate: practice.adoptedDate,
                    proposer: practice.proposer,
                    importance: 'community_tradition'
                });
                
                // Add to cultural contributions for proposer
                if (npc.name === practice.proposer) {
                    npc.socialSystems.culturalContributions.push({
                        type: 'established_tradition',
                        name: practice.name,
                        date: practice.adoptedDate,
                        impact: 'community_wide'
                    });
                    
                    npc.consequences.culturalContributions.push({
                        type: 'cultural_creation',
                        name: practice.name,
                        impact: 'enhanced community cohesion',
                        adoptedBy: practice.supporters.length
                    });
                }
            }
        });
    }
    
    // Participate in active cultural practice
    participateInCulturalPractice(practice, mapGenerator) {
        // Add participation to memory
        this.memory.episodic.push({
            type: 'cultural_participation',
            description: `Participated in ${practice.name}`,
            timestamp: Date.now(),
            significance: 0.6,
            context: 'community_culture',
            participants: practice.participants.length
        });
        
        // Track participation
        if (!practice.participants.includes(this.name)) {
            practice.participants.push(this.name);
        }
        
        // Strengthen social bonds through shared cultural experience
        practice.participants.forEach(participantName => {
            if (participantName !== this.name) {
                const relationship = this.socialSystems.detailedRelationships.get(participantName);
                if (relationship) {
                    relationship.trust = Math.min(100, relationship.trust + 2);
                    relationship.respect = Math.min(100, relationship.respect + 1);
                    
                    // Add shared cultural experience
                    if (!relationship.sharedExperiences) {
                        relationship.sharedExperiences = [];
                    }
                    relationship.sharedExperiences.push({
                        type: 'cultural_practice',
                        activity: practice.name,
                        date: Date.now()
                    });
                }
            }
        });
        
        this.addThought(`Participating in ${practice.name} makes me feel more connected to the community.`);
        
        // Boost mood from cultural participation
        this.mood = Math.min(100, this.mood + 5);
    }
    
    // Fallback methods without AI
    fallbackCulturalCreation(analysis, mapGenerator) {
        if (analysis.shouldCreateCulture && 
            this.socialSystems.reputation > 0.6 &&
            this.consequences.communityInfluence > 0.4) {
            
            const practiceType = analysis.suggestedType || 'tradition';
            this.proposeCulturalPractice({
                name: `Community ${practiceType}`,
                practiceType: practiceType,
                purpose: 'strengthen bonds',
                reasoning: 'Our community could benefit from shared traditions'
            }, mapGenerator);
        }
    }
    
    fallbackCulturalEvaluation(practice) {
        const trust = this.getOpinionOf(practice.proposer);
        const socialNeed = this.socialSystems.detailedRelationships.size < 2;
        
        if (trust.includes('trust') || socialNeed) {
            practice.supporters.push(this.name);
        } else if (Math.random() > 0.4) {
            practice.supporters.push(this.name);
        } else {
            practice.opponents.push(this.name);
        }
    }
    
    // Develop community roles based on specializations
    developCommunityRole(mapGenerator) {
        if (this.specialization.comparativeAdvantage.length === 0) return;
        
        const bestSkill = this.specialization.comparativeAdvantage[0];
        const skillName = bestSkill.activity;
        
        // Map skills to community roles
        const roleMapping = {
            'gathering': 'Resource Gatherer',
            'crafting': 'Tool Maker',
            'building': 'Constructor',
            'exploring': 'Scout',
            'experimenting': 'Innovator',
            'socializing': 'Coordinator'
        };
        
        const suggestedRole = roleMapping[skillName] || 'Specialist';
        
        // Check if this role is needed in the community
        const existingRoles = mapGenerator.npcs
            .map(npc => npc.socialSystems.communityRoles)
            .flat()
            .filter(role => role.includes(suggestedRole));
        
        // Only take the role if there aren't too many already
        if (existingRoles.length < 2 && !this.socialSystems.communityRoles.includes(suggestedRole)) {
            this.socialSystems.communityRoles.push(suggestedRole);
            this.addThought(`I think I could be the community's ${suggestedRole}.`);
            
            mapGenerator.logEvent(
                `${this.name} takes on the role of ${suggestedRole}`,
                'social',
                this
            );
        }
    }
    
    // === CONVERSATION & DIALOGUE SYSTEMS ===
    
    // Initiate a conversation with another NPC
    async startConversation(targetNPC, topic, mapGenerator) {
        if (!window.AIService) return false;
        
        // Check if already in conversation with this NPC
        if (this.activeConversations.has(targetNPC.name)) {
            return this.continueConversation(targetNPC, topic, mapGenerator);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name} starting a conversation with ${targetNPC.name}. Your personality: Intelligence ${this.attributes.intelligence}/100, Social ${this.attributes.social}/100. Your relationship: ${this.getRelationshipStatus(targetNPC)}.`
                },
                {
                    role: "user",
                    content: `You want to talk to ${targetNPC.name} about: ${topic}
                    
                    Your current situation: ${this.getCurrentSituation()}
                    Their situation: ${targetNPC.getCurrentSituation()}
                    
                    Start the conversation. Be natural and conversational. What do you say? (1-2 sentences)`
                }
            ];
            
            const myStatement = await window.AIService.makeRequest(messages, 0.8, 80);
            
            // Get their response
            const theirResponse = await targetNPC.respondToConversation(this, myStatement, topic);
            
            // Record the conversation
            this.recordConversationExchange(targetNPC, myStatement, theirResponse, topic);
            
            // Start active conversation
            this.activeConversations.set(targetNPC.name, {
                startTime: Date.now(),
                topic: topic,
                exchanges: [{ speaker: this.name, message: myStatement }, { speaker: targetNPC.name, message: theirResponse }],
                lastExchange: Date.now()
            });
            
            targetNPC.activeConversations.set(this.name, {
                startTime: Date.now(),
                topic: topic,
                exchanges: [{ speaker: this.name, message: myStatement }, { speaker: targetNPC.name, message: theirResponse }],
                lastExchange: Date.now()
            });
            
            // Log interesting conversations
            if (Math.random() < 0.4) {
                mapGenerator.logEvent(
                    `${this.name} to ${targetNPC.name}: "${myStatement}" - ${targetNPC.name}: "${theirResponse}"`,
                    'social',
                    this
                );
            }
            
            return true;
        } catch (error) {
            console.log(`[CONVERSATION] Failed between ${this.name} and ${targetNPC.name}:`, error);
            return false;
        }
    }
    
    // Respond to someone starting a conversation with you
    async respondToConversation(initiator, theirMessage, topic) {
        if (!window.AIService) {
            return "I hear you.";
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. ${initiator.name} just said: "${theirMessage}" to you about ${topic}. Your relationship: ${this.getRelationshipStatus(initiator)}.`
                },
                {
                    role: "user",
                    content: `How do you respond? Consider:
                    - Your personality (Intelligence: ${this.attributes.intelligence}/100, Social: ${this.attributes.social}/100)
                    - Your current needs and situation: ${this.getCurrentSituation()}
                    - Your opinion of ${initiator.name}
                    
                    Give a natural, conversational response (1-2 sentences).`
                }
            ];
            
            return await window.AIService.makeRequest(messages, 0.8, 80);
        } catch (error) {
            return "That's interesting.";
        }
    }
    
    // Continue an ongoing conversation
    async continueConversation(targetNPC, newTopic, mapGenerator) {
        const conversation = this.activeConversations.get(targetNPC.name);
        if (!conversation) return false;
        
        // Check if conversation is still recent (within 5 minutes)
        if (Date.now() - conversation.lastExchange > 300000) {
            this.endConversation(targetNPC);
            return this.startConversation(targetNPC, newTopic, mapGenerator);
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You're continuing a conversation with ${targetNPC.name}. Previous topic: ${conversation.topic}. New topic: ${newTopic}.`
                },
                {
                    role: "user",
                    content: `Previous conversation: ${conversation.exchanges.slice(-2).map(e => `${e.speaker}: "${e.message}"`).join(' | ')}
                    
                    Now you want to discuss: ${newTopic}
                    
                    What do you say to transition or continue the conversation?`
                }
            ];
            
            const myStatement = await window.AIService.makeRequest(messages, 0.8, 80);
            const theirResponse = await targetNPC.respondToConversation(this, myStatement, newTopic);
            
            // Add to existing conversation
            conversation.exchanges.push(
                { speaker: this.name, message: myStatement },
                { speaker: targetNPC.name, message: theirResponse }
            );
            conversation.lastExchange = Date.now();
            conversation.topic = newTopic;
            
            // Update their conversation record too
            const theirConversation = targetNPC.activeConversations.get(this.name);
            if (theirConversation) {
                theirConversation.exchanges = conversation.exchanges;
                theirConversation.lastExchange = Date.now();
                theirConversation.topic = newTopic;
            }
            
            return true;
        } catch (error) {
            return false;
        }
    }
    
    // End a conversation
    endConversation(targetNPC) {
        const conversation = this.activeConversations.get(targetNPC.name);
        if (conversation) {
            // Archive the conversation
            this.conversationHistory.push({
                partner: targetNPC.name,
                startTime: conversation.startTime,
                endTime: Date.now(),
                topic: conversation.topic,
                exchanges: conversation.exchanges,
                duration: Date.now() - conversation.startTime
            });
            
            // Remove active conversation
            this.activeConversations.delete(targetNPC.name);
            targetNPC.activeConversations.delete(this.name);
        }
    }
    
    // Record conversation for relationship building
    recordConversationExchange(partner, myMessage, theirMessage, topic) {
        // Update relationship based on conversation quality
        this.updateRelationshipFromConversation(partner, topic);
        
        // Record in social knowledge
        if (!this.knowledge.social.has(partner.name)) {
            this.knowledge.social.set(partner.name, {
                conversationTopics: [],
                personalityTraits: [],
                interests: [],
                lastInteraction: Date.now()
            });
        }
        
        const socialInfo = this.knowledge.social.get(partner.name);
        if (!socialInfo.conversationTopics.includes(topic)) {
            socialInfo.conversationTopics.push(topic);
        }
        socialInfo.lastInteraction = Date.now();
    }
    
    // Get current situation summary for conversations
    getCurrentSituation() {
        const urgentNeed = this.getMostUrgentNeed();
        const action = this.currentAction || 'idle';
        const healthStatus = this.health < 30 ? 'poor health' : this.health < 70 ? 'okay health' : 'good health';
        
        return `Currently ${action}, ${healthStatus}, most urgent need: ${urgentNeed.need} (${Math.round(urgentNeed.urgency)}% urgent)`;
    }
    
    // Update relationship based on conversation quality
    updateRelationshipFromConversation(partner, topic) {
        const relationship = this.socialSystems.detailedRelationships.get(partner.name);
        if (relationship) {
            // Positive conversation increases trust and respect
            relationship.trust += Math.random() * 2;
            relationship.respect += Math.random() * 1.5;
            relationship.cooperation += 0.5;
            
            // Cap at 100
            relationship.trust = Math.min(100, relationship.trust);
            relationship.respect = Math.min(100, relationship.respect);
            relationship.cooperation = Math.min(100, relationship.cooperation);
        }
    }
    
    // === GROUP DECISION-MAKING & VOTING SYSTEMS ===
    
    // Initiate a group discussion on a topic
    async initiateGroupDiscussion(topic, mapGenerator) {
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 4 && 
            Math.abs(npc.y - this.y) <= 4
        );
        
        if (nearbyNPCs.length < 1) return false;
        
        // Create group meeting
        const meeting = {
            id: `meeting_${Date.now()}`,
            initiator: this.name,
            topic: topic,
            participants: [this, ...nearbyNPCs],
            startTime: Date.now(),
            discussions: [],
            proposals: [],
            votes: [],
            status: 'discussing'
        };
        
        // Add to all participants' meeting history
        meeting.participants.forEach(npc => {
            npc.groupMeetings.push(meeting);
        });
        
        console.log(`[GROUP DISCUSSION] ${this.name} initiated discussion about "${topic}" with ${nearbyNPCs.length + 1} participants`);
        
        // Start the discussion
        await this.conductGroupDiscussion(meeting, mapGenerator);
        
        return meeting;
    }
    
    // Conduct the actual group discussion
    async conductGroupDiscussion(meeting, mapGenerator) {
        const maxRounds = 3; // Limit discussion rounds
        
        for (let round = 0; round < maxRounds; round++) {
            console.log(`[GROUP DISCUSSION] Round ${round + 1} of discussion about "${meeting.topic}"`);
            
            // Each participant contributes to the discussion
            for (const participant of meeting.participants) {
                const statement = await participant.contributeToDiscussion(meeting, mapGenerator);
                if (statement) {
                    meeting.discussions.push({
                        speaker: participant.name,
                        statement: statement,
                        round: round + 1,
                        timestamp: Date.now()
                    });
                }
            }
            
            // Check if anyone wants to make a proposal
            for (const participant of meeting.participants) {
                if (Math.random() < 0.3) { // 30% chance to make a proposal each round
                    const proposal = await participant.makeGroupProposal(meeting, mapGenerator);
                    if (proposal) {
                        meeting.proposals.push(proposal);
                    }
                }
            }
        }
        
        // If there are proposals, conduct voting
        if (meeting.proposals.length > 0) {
            await this.conductGroupVote(meeting, mapGenerator);
        }
        
        meeting.status = 'completed';
        meeting.endTime = Date.now();
        
        // Log significant group decisions
        mapGenerator.logEvent(
            `Group discussion on "${meeting.topic}" concluded with ${meeting.proposals.length} proposals and ${meeting.votes.length} votes`,
            'governance',
            this
        );
    }
    
    // Contribute to a group discussion
    async contributeToDiscussion(meeting, mapGenerator) {
        if (!window.AIService) return null;
        
        try {
            const recentDiscussion = meeting.discussions.slice(-3).map(d => `${d.speaker}: "${d.statement}"`).join(' | ');
            
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name} in a group discussion about "${meeting.topic}". Participants: ${meeting.participants.map(p => p.name).join(', ')}.`
                },
                {
                    role: "user",
                    content: `Recent discussion: ${recentDiscussion || 'Starting discussion'}
                    
                    Your views on ${meeting.topic}: ${this.getViewsOnTopic(meeting.topic)}
                    Your personality: Intelligence ${this.attributes.intelligence}/100, Social ${this.attributes.social}/100
                    
                    What do you contribute to this discussion? Be thoughtful and consider others' perspectives. (1-2 sentences)`
                }
            ];
            
            const statement = await window.AIService.makeRequest(messages, 0.8, 100);
            this.addThought(`I said in the group discussion: "${statement}"`);
            
            return statement;
        } catch (error) {
            return null;
        }
    }
    
    // Make a proposal during group discussion
    async makeGroupProposal(meeting, mapGenerator) {
        if (!window.AIService) return null;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. Based on the group discussion about "${meeting.topic}", you want to propose a specific action or solution.`
                },
                {
                    role: "user",
                    content: `Discussion so far: ${meeting.discussions.map(d => `${d.speaker}: "${d.statement}"`).join(' | ')}
                    
                    What concrete proposal do you make to address ${meeting.topic}? Be specific and actionable. (1 sentence)`
                }
            ];
            
            const proposalText = await window.AIService.makeRequest(messages, 0.7, 80);
            
            const proposal = {
                id: `proposal_${Date.now()}_${this.name}`,
                proposer: this.name,
                text: proposalText,
                topic: meeting.topic,
                timestamp: Date.now(),
                supports: 0,
                opposes: 0,
                abstains: 0
            };
            
            this.governance.proposalsMade.push(proposal);
            
            console.log(`[PROPOSAL] ${this.name} proposes: "${proposalText}"`);
            
            return proposal;
        } catch (error) {
            return null;
        }
    }
    
    // Conduct voting on proposals
    async conductGroupVote(meeting, mapGenerator) {
        console.log(`[VOTING] Starting votes on ${meeting.proposals.length} proposals`);
        
        for (const proposal of meeting.proposals) {
            console.log(`[VOTING] Voting on: "${proposal.text}" by ${proposal.proposer}`);
            
            // Each participant votes
            for (const participant of meeting.participants) {
                const vote = await participant.voteOnProposal(proposal, meeting);
                
                if (vote) {
                    meeting.votes.push(vote);
                    
                    // Tally votes
                    if (vote.choice === 'support') proposal.supports++;
                    else if (vote.choice === 'oppose') proposal.opposes++;
                    else proposal.abstains++;
                    
                    // Record in participant's voting history
                    participant.socialSystems.votingHistory.push(vote);
                    participant.socialSystems.groupDecisionParticipation.push({
                        meetingId: meeting.id,
                        role: 'voter',
                        proposal: proposal.text,
                        vote: vote.choice,
                        timestamp: Date.now()
                    });
                }
            }
            
            // Log results
            const passed = proposal.supports > proposal.opposes;
            mapGenerator.logEvent(
                `Vote on "${proposal.text}": ${proposal.supports} support, ${proposal.opposes} oppose, ${proposal.abstains} abstain - ${passed ? 'PASSED' : 'FAILED'}`,
                'governance'
            );
            
            // If proposal passes, implement it
            if (passed) {
                await this.implementGroupDecision(proposal, meeting, mapGenerator);
            }
        }
    }
    
    // Vote on a proposal
    async voteOnProposal(proposal, meeting) {
        if (!window.AIService) {
            // Simple fallback voting
            const choices = ['support', 'oppose', 'abstain'];
            return {
                voter: this.name,
                proposalId: proposal.id,
                choice: choices[Math.floor(Math.random() * choices.length)],
                reasoning: 'Simple vote',
                timestamp: Date.now()
            };
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name} voting on a proposal. Consider your values, interests, and relationship with the proposer.`
                },
                {
                    role: "user",
                    content: `Proposal by ${proposal.proposer}: "${proposal.text}"
                    
                    Your relationship with ${proposal.proposer}: ${this.getRelationshipStatus(meeting.participants.find(p => p.name === proposal.proposer)) || 'neutral'}
                    Your views on ${meeting.topic}: ${this.getViewsOnTopic(meeting.topic)}
                    
                    How do you vote? Choose: SUPPORT, OPPOSE, or ABSTAIN
                    Give your choice and brief reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.7, 60);
            
            let choice = 'abstain';
            if (response.toLowerCase().includes('support')) choice = 'support';
            else if (response.toLowerCase().includes('oppose')) choice = 'oppose';
            
            const vote = {
                voter: this.name,
                proposalId: proposal.id,
                choice: choice,
                reasoning: response,
                timestamp: Date.now()
            };
            
            console.log(`[VOTE] ${this.name} votes ${choice.toUpperCase()} on "${proposal.text}"`);
            
            return vote;
        } catch (error) {
            return null;
        }
    }
    
    // Get views on a topic (for discussion contributions)
    getViewsOnTopic(topic) {
        // Check if we have stored political views on this topic
        if (this.socialSystems.politicalViews.has(topic)) {
            return this.socialSystems.politicalViews.get(topic);
        }
        
        // Generate basic views based on personality
        let view = 'neutral';
        if (this.attributes.intelligence > 70) view += ', analytical approach';
        if (this.attributes.social > 70) view += ', values cooperation';
        if (this.attributes.creativity > 70) view += ', open to new ideas';
        
        return view;
    }
    
    // Implement a decision that passed voting
    async implementGroupDecision(proposal, meeting, mapGenerator) {
        console.log(`[IMPLEMENTATION] Implementing passed proposal: "${proposal.text}"`);
        
        // Basic implementation - could be expanded based on proposal type
        meeting.participants.forEach(participant => {
            participant.addThought(`We decided as a group: ${proposal.text}`);
            
            // Record participation in successful group decision
            participant.socialSystems.groupDecisionParticipation.push({
                meetingId: meeting.id,
                role: 'implementer',
                proposal: proposal.text,
                outcome: 'implemented',
                timestamp: Date.now()
            });
        });
        
        // Log the implementation
        mapGenerator.logEvent(
            `Group implements decision: "${proposal.text}"`,
            'governance'
        );
    }
    
    // === ACTION IMPLEMENTATIONS FOR CONVERSATIONS ===
    
    // Action to initiate a conversation
    async initiateConversation(mapGenerator) {
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && Math.abs(npc.x - this.x) <= 2 && Math.abs(npc.y - this.y) <= 2
        );
        
        if (nearbyNPCs.length === 0) {
            this.currentAction = 'idle';
            this.triggerDecision('no_nearby_npcs');
            return;
        }
        
        const targetNPC = nearbyNPCs[Math.floor(Math.random() * nearbyNPCs.length)];
        
        // Choose conversation topic based on current situation
        const topics = [
            'survival strategies',
            'resource locations',
            'tool making',
            'cooperation opportunities',
            'recent experiences',
            'community organization'
        ];
        
        // Add personal topics based on current needs
        if (this.needs.hunger < 50) topics.push('finding food');
        if (this.needs.shelter < 50) topics.push('building shelter');
        if (this.economics.tradeHistory.length > 0) topics.push('trading experiences');
        
        const topic = topics[Math.floor(Math.random() * topics.length)];
        
        const success = await this.startConversation(targetNPC, topic, mapGenerator);
        
        if (success) {
            this.addThought(`I had a good conversation with ${targetNPC.name} about ${topic}.`);
        }
        
        this.currentAction = 'idle';
        this.triggerDecision('finished conversation');
    }
    
    // Action to initiate group discussion
    async initiateGroupDiscussionAction(mapGenerator) {
        // Choose topics that might warrant group discussion
        const possibleTopics = [
            'resource sharing',
            'community defense',
            'leadership organization',
            'work coordination',  
            'dispute resolution',
            'exploration planning',
            'technology development'
        ];
        
        // Add contextual topics
        if (mapGenerator.npcs.some(npc => npc.economics.tradeHistory.length >= 3)) {
            possibleTopics.push('trade standards');
            possibleTopics.push('currency system');
        }
        
        if (mapGenerator.npcs.some(npc => npc.specialization.comparativeAdvantage.length > 0)) {
            possibleTopics.push('work specialization');
        }
        
        const topic = possibleTopics[Math.floor(Math.random() * possibleTopics.length)];
        
        console.log(`[GROUP ACTION] ${this.name} initiating group discussion about "${topic}"`);
        
        const meeting = await this.initiateGroupDiscussion(topic, mapGenerator);
        
        if (meeting) {
            this.addThought(`I organized a group discussion about ${topic}. We made some important decisions together.`);
        }
        
        this.currentAction = 'idle';
        this.triggerDecision('finished group discussion');
    }
    
    // === FACTION FORMATION & POLITICAL SYSTEMS ===
    
    // Evaluate opportunities for faction formation
    evaluateFactionFormation(mapGenerator) {
        // Check if we already belong to a faction
        const existingFaction = this.socialSystems.groupMemberships.find(group => group.type === 'faction');
        if (existingFaction) {
            // Already in a faction, maybe recruit others or engage in faction activities
            this.engageInFactionActivity(mapGenerator);
            return;
        }
        
        // Look for potential faction members (NPCs with similar views)
        const potentialAllies = this.findIdeologicalAllies(mapGenerator);
        
        if (potentialAllies.length >= 2) {
            // Enough people with similar views to form a faction
            this.attemptFactionFormation(potentialAllies, mapGenerator);
        }
    }
    
    // Find NPCs with similar political/ideological views
    findIdeologicalAllies(mapGenerator) {
        const allies = [];
        const myViews = this.socialSystems.politicalViews;
        
        mapGenerator.npcs.forEach(otherNPC => {
            if (otherNPC === this) return;
            
            // Check ideological compatibility
            let compatibility = 0;
            let totalComparisons = 0;
            
            myViews.forEach((myStance, topic) => {
                if (otherNPC.socialSystems.politicalViews.has(topic)) {
                    const theirStance = otherNPC.socialSystems.politicalViews.get(topic);
                    
                    // Simple stance similarity (could be more sophisticated)
                    if (myStance === theirStance) {
                        compatibility += 1;
                    } else if (this.stancesAreCompatible(myStance, theirStance)) {
                        compatibility += 0.5;
                    }
                    totalComparisons += 1;
                }
            });
            
            // Also consider relationship quality
            const relationship = this.getRelationshipStatus(otherNPC);
            if (relationship === 'trusted friend' || relationship === 'friendly') {
                compatibility += 0.3;
                totalComparisons += 0.3;
            }
            
            // Must have at least 70% compatibility to be an ally
            if (totalComparisons > 0 && (compatibility / totalComparisons) >= 0.7) {
                allies.push({
                    npc: otherNPC,
                    compatibility: compatibility / totalComparisons,
                    sharedViews: this.getSharedViews(otherNPC)
                });
            }
        });
        
        return allies.sort((a, b) => b.compatibility - a.compatibility);
    }
    
    // Check if two political stances are compatible
    stancesAreCompatible(stance1, stance2) {
        const compatiblePairs = [
            ['cooperative', 'collaborative'],
            ['individualistic', 'competitive'],
            ['traditional', 'conservative'],
            ['progressive', 'innovative']
        ];
        
        return compatiblePairs.some(pair => 
            (pair.includes(stance1) && pair.includes(stance2))
        );
    }
    
    // Get shared political views with another NPC
    getSharedViews(otherNPC) {
        const shared = [];
        
        this.socialSystems.politicalViews.forEach((myStance, topic) => {
            if (otherNPC.socialSystems.politicalViews.has(topic)) {
                const theirStance = otherNPC.socialSystems.politicalViews.get(topic);
                if (myStance === theirStance || this.stancesAreCompatible(myStance, theirStance)) {
                    shared.push({ topic, stance: myStance });
                }
            }
        });
        
        return shared;
    }
    
    // Attempt to form a new faction
    async attemptFactionFormation(potentialAllies, mapGenerator) {
        if (!window.AIService) return;
        
        try {
            // Determine faction focus based on shared views
            const commonIssues = this.identifyCommonIssues(potentialAllies);
            const factionFocus = commonIssues[0] || 'general cooperation';
            
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name} considering forming a political faction with like-minded individuals.`
                },
                {
                    role: "user",
                    content: `You've identified ${potentialAllies.length} potential allies: ${potentialAllies.map(a => a.npc.name).join(', ')}
                    
                    Common interests: ${commonIssues.join(', ') || 'cooperation'}
                    Your leadership charisma: ${this.socialSystems.leadership.charisma}/100
                    
                    What would you call this faction and what would be its main purpose? Be creative and fitting for the situation. Format: "Name: [faction name] - Purpose: [main goal]"`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 100);
            
            const nameMatch = response.match(/Name:\s*([^-]+)/i);
            const purposeMatch = response.match(/Purpose:\s*(.+)/i);
            
            const factionName = nameMatch ? nameMatch[1].trim() : `${this.name}'s Coalition`;
            const factionPurpose = purposeMatch ? purposeMatch[1].trim() : 'Mutual cooperation and advancement';
            
            // Create the faction
            const faction = {
                id: `faction_${Date.now()}`,
                name: factionName,
                purpose: factionPurpose,
                founder: this.name,
                members: [this],
                formed: Date.now(),
                type: 'faction',
                influence: 0,
                resources: [],
                achievements: []
            };
            
            // Add self to faction
            this.socialSystems.groupMemberships.push(faction);
            
            // Invite potential allies
            let joinedCount = 0;
            for (const ally of potentialAllies) {
                const joined = await this.inviteToFaction(ally.npc, faction, mapGenerator);
                if (joined) {
                    joinedCount++;
                    faction.members.push(ally.npc);
                    ally.npc.socialSystems.groupMemberships.push(faction);
                }
            }
            
            if (joinedCount > 0) {
                console.log(`[FACTION] ${this.name} formed faction "${factionName}" with ${joinedCount} members`);
                
                mapGenerator.logEvent(
                    `${this.name} forms the "${factionName}" faction with ${joinedCount} members. Purpose: ${factionPurpose}`,
                    'governance',
                    this
                );
                
                this.addThought(`I founded the "${factionName}" faction! We're united in our cause: ${factionPurpose}`);
                
                // Store faction in map for global tracking
                if (!mapGenerator.globalFactions) {
                    mapGenerator.globalFactions = [];
                }
                mapGenerator.globalFactions.push(faction);
            }
            
        } catch (error) {
            console.log(`[FACTION] Failed to form faction for ${this.name}:`, error);
        }
    }
    
    // Invite another NPC to join a faction
    async inviteToFaction(targetNPC, faction, mapGenerator) {
        if (!window.AIService) {
            return Math.random() > 0.4; // Simple fallback
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${targetNPC.name}. ${this.name} is inviting you to join their faction "${faction.name}".`
                },
                {
                    role: "user",
                    content: `Faction purpose: ${faction.purpose}
                    Your relationship with ${this.name}: ${targetNPC.getRelationshipStatus(this)}
                    
                    Do you want to join this faction? Consider:
                    - Do you agree with their purpose?
                    - Do you trust ${this.name}?
                    - What are the benefits/risks?
                    
                    Reply "YES" or "NO" with brief reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.7, 60);
            const accept = response.toLowerCase().includes('yes');
            
            if (accept) {
                targetNPC.addThought(`I joined the "${faction.name}" faction. ${response}`);
                console.log(`[FACTION] ${targetNPC.name} joined "${faction.name}"`);
            }
            
            return accept;
        } catch (error) {
            return false;
        }
    }
    
    // Identify common issues among potential allies
    identifyCommonIssues(potentialAllies) {
        const issueCount = new Map();
        
        // Count shared views
        potentialAllies.forEach(ally => {
            ally.sharedViews.forEach(view => {
                issueCount.set(view.topic, (issueCount.get(view.topic) || 0) + 1);
            });
        });
        
        // Return most common issues
        return Array.from(issueCount.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([topic, count]) => topic)
            .slice(0, 3);
    }
    
    // Dispute Resolution and Conflict Mediation
    async evaluateDisputes(mapGenerator) {
        if (this.attributes.social < 60 || this.socialSystems.reputation < 0.6) {
            return; // Not socially capable or trusted enough to mediate
        }
        
        // Look for NPCs in conflict
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 5 && 
            Math.abs(npc.y - this.y) <= 5 &&
            npc.health > 0
        );
        
        // Find pairs with negative relationships that might be in dispute
        for (let i = 0; i < nearbyNPCs.length; i++) {
            for (let j = i + 1; j < nearbyNPCs.length; j++) {
                const npc1 = nearbyNPCs[i];
                const npc2 = nearbyNPCs[j];
                
                if (this.detectConflict(npc1, npc2)) {
                    await this.mediateDispute(npc1, npc2, mapGenerator);
                    return; // Only mediate one conflict at a time
                }
            }
        }
        
        // Check for community rule violations
        if (Math.random() < 0.3) {
            this.checkForRuleViolations(mapGenerator);
        }
    }
    
    // Detect if two NPCs are in conflict
    detectConflict(npc1, npc2) {
        const relationship1 = npc1.detailedRelationships.get(npc2) || { trust: 0, respect: 0, cooperation: 0 };
        const relationship2 = npc2.detailedRelationships.get(npc1) || { trust: 0, respect: 0, cooperation: 0 };
        
        // Look for signs of conflict
        const hasNegativeRelationship = relationship1.trust < -0.3 || relationship2.trust < -0.3;
        const hasRecentNegativeInteraction = 
            (npc1.socialSystems.recentInteractions.some(interaction => 
                interaction.with === npc2.name && interaction.outcome === 'negative'
            )) ||
            (npc2.socialSystems.recentInteractions.some(interaction => 
                interaction.with === npc1.name && interaction.outcome === 'negative'
            ));
        
        return hasNegativeRelationship || hasRecentNegativeInteraction;
    }
    
    // Mediate a dispute between two NPCs
    async mediateDispute(npc1, npc2, mapGenerator) {
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, a respected member of the community attempting to mediate a dispute between ${npc1.name} and ${npc2.name}. Your social skill is ${this.attributes.social}/100.`
                },
                {
                    role: "user",
                    content: `You notice tension between ${npc1.name} and ${npc2.name}. Their relationship status suggests conflict.
                    
                    As a mediator, what approach do you take? Consider:
                    - Understanding both perspectives
                    - Finding common ground
                    - Proposing fair solutions
                    - Establishing future cooperation
                    
                    Describe your mediation approach and proposed resolution in 1-2 sentences.`
                }
            ];
            
            const mediationResponse = await window.AIService.makeRequest(messages, 0.7, 100);
            
            // Apply mediation results
            const success = Math.random() < (this.attributes.social / 150 + this.socialSystems.reputation / 2);
            
            if (success) {
                // Improve relationships between conflicting NPCs
                this.improveRelationship(npc1, npc2, 0.3);
                this.improveRelationship(npc2, npc1, 0.3);
                
                // Boost mediator's reputation
                this.socialSystems.reputation = Math.min(1.0, this.socialSystems.reputation + 0.1);
                
                this.addThought(`I successfully mediated between ${npc1.name} and ${npc2.name}. ${mediationResponse}`);
                
                mapGenerator.logEvent(
                    `${this.name} successfully mediates dispute between ${npc1.name} and ${npc2.name}`,
                    'governance',
                    this
                );
                
                // Record mediation success
                if (!this.socialSystems.mediationHistory) {
                    this.socialSystems.mediationHistory = [];
                }
                this.socialSystems.mediationHistory.push({
                    participants: [npc1.name, npc2.name],
                    outcome: 'success',
                    approach: mediationResponse,
                    time: Date.now()
                });
                
            } else {
                this.addThought(`My attempt to mediate between ${npc1.name} and ${npc2.name} didn't work well.`);
                
                mapGenerator.logEvent(
                    `${this.name} attempts to mediate dispute but resolution fails`,
                    'governance',
                    this
                );
            }
            
        } catch (error) {
            console.log(`[MEDIATION] Failed to mediate dispute for ${this.name}:`, error);
        }
    }
    
    // Improve relationship between two NPCs (helper method)
    improveRelationship(npc1, npc2, amount) {
        if (!npc1.detailedRelationships.has(npc2)) {
            npc1.detailedRelationships.set(npc2, { trust: 0, respect: 0, cooperation: 0 });
        }
        
        const relationship = npc1.detailedRelationships.get(npc2);
        relationship.trust = Math.min(1.0, relationship.trust + amount);
        relationship.cooperation = Math.min(1.0, relationship.cooperation + amount);
        
        // Add positive interaction record
        npc1.socialSystems.recentInteractions.push({
            with: npc2.name,
            type: 'mediation_resolution',
            outcome: 'positive',
            time: Date.now()
        });
        
        // Update reputation for successful mediation
        npc1.updateReputation('mediation', true, 'large', npc2);
        
        // Record consequential action for conflict resolution
        npc1.recordConsequentialAction('conflict resolution', 
            `mediated dispute between ${npc1.name} and ${npc2.name}`, 'large', [npc2]);
    }
    
    // Check for rule violations and enforce community standards
    async checkForRuleViolations(mapGenerator) {
        if (!this.socialSystems.knownRules) {
            this.socialSystems.knownRules = [];
        }
        
        // Establish basic community rules if none exist
        if (this.socialSystems.knownRules.length === 0) {
            await this.establishCommunityRules(mapGenerator);
        }
        
        // Look for violations among nearby NPCs
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 4 && 
            Math.abs(npc.y - this.y) <= 4 &&
            npc.health > 0
        );
        
        for (const npc of nearbyNPCs) {
            if (this.detectRuleViolation(npc, mapGenerator)) {
                await this.addressRuleViolation(npc, mapGenerator);
                break; // Handle one violation at a time
            }
        }
    }
    
    // Establish basic community rules through AI reasoning
    async establishCommunityRules(mapGenerator) {
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, observing the community and thinking about what basic rules would help everyone get along and survive better.`
                },
                {
                    role: "user",
                    content: `Based on common conflicts and survival needs, what 3 basic community rules would you establish?
                    
                    Consider rules about:
                    - Resource sharing and theft
                    - Violence and aggression
                    - Cooperation and helping others
                    
                    List 3 simple, practical rules that would benefit the community.`
                }
            ];
            
            const rulesResponse = await window.AIService.makeRequest(messages, 0.6, 120);
            
            // Parse and store rules
            const rules = this.parseRulesFromResponse(rulesResponse);
            this.socialSystems.knownRules = rules;
            
            this.addThought(`I've been thinking about community rules: ${rulesResponse}`);
            
            mapGenerator.logEvent(
                `${this.name} establishes community rules: ${rules.join(', ')}`,
                'governance',
                this
            );
            
            // Share rules with nearby NPCs
            const nearbyNPCs = mapGenerator.npcs.filter(npc => 
                npc !== this && 
                Math.abs(npc.x - this.x) <= 3 && 
                Math.abs(npc.y - this.y) <= 3 &&
                npc.health > 0
            );
            
            nearbyNPCs.forEach(npc => {
                if (!npc.socialSystems.knownRules) {
                    npc.socialSystems.knownRules = [];
                }
                npc.socialSystems.knownRules = [...rules];
                npc.addThought(`${this.name} shared community rules with me.`);
            });
            
        } catch (error) {
            console.log(`[RULES] Failed to establish rules for ${this.name}:`, error);
        }
    }
    
    // Parse rules from AI response
    parseRulesFromResponse(response) {
        const rules = [];
        const lines = response.split('\n');
        
        for (const line of lines) {
            if (line.match(/^\d+\./) || line.includes('-')) {
                const rule = line.replace(/^\d+\.\s*/, '').replace(/^-\s*/, '').trim();
                if (rule.length > 10) {
                    rules.push(rule);
                }
            }
        }
        
        // Fallback rules if parsing fails
        if (rules.length === 0) {
            return [
                "Share resources fairly with those in need",
                "Resolve conflicts through discussion, not violence", 
                "Help community members in emergencies"
            ];
        }
        
        return rules.slice(0, 3);
    }
    
    // Detect if an NPC is violating community rules
    detectRuleViolation(npc, mapGenerator) {
        // Check for resource hoarding while others are desperate
        const desperateNPCs = mapGenerator.npcs.filter(n => 
            n !== npc && n.health > 0 && (n.needs.hunger < 20 || n.needs.thirst < 20)
        );
        
        if (desperateNPCs.length > 0) {
            const hasAbundantResources = npc.inventory.length > 5 || 
                npc.inventory.some(item => item.quantity && item.quantity > 3);
                
            if (hasAbundantResources) {
                return 'resource_hoarding';
            }
        }
        
        // Check for recent aggressive behavior
        const recentAggression = npc.socialSystems.recentInteractions.some(interaction => 
            interaction.type === 'conflict' && interaction.outcome === 'aggression' &&
            Date.now() - interaction.time < 300000 // Last 5 minutes
        );
        
        if (recentAggression) {
            return 'aggression';
        }
        
        return null;
    }
    
    // Address a rule violation
    async addressRuleViolation(violator, mapGenerator) {
        if (!window.AIService) return;
        
        const violationType = this.detectRuleViolation(violator, mapGenerator);
        if (!violationType) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, a respected community member addressing a rule violation by ${violator.name}.`
                },
                {
                    role: "user",
                    content: `${violator.name} appears to be violating community standards through ${violationType}.
                    
                    How do you address this? Consider:
                    - Speaking to them directly
                    - Explaining the impact on the community
                    - Suggesting better behavior
                    - Applying social pressure if needed
                    
                    Describe your approach in 1-2 sentences.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.7, 80);
            
            // Apply social consequences
            const effectiveness = Math.random() < (this.socialSystems.reputation + 0.3);
            
            if (effectiveness) {
                // Violator receives social pressure and may change behavior
                violator.socialSystems.reputation = Math.max(0, violator.socialSystems.reputation - 0.2);
                violator.addThought(`${this.name} confronted me about my behavior. Maybe I should reconsider.`);
                
                this.addThought(`I addressed ${violator.name}'s rule violation. ${response}`);
                
                mapGenerator.logEvent(
                    `${this.name} successfully addresses ${violator.name}'s rule violation (${violationType})`,
                    'governance',
                    this
                );
            } else {
                this.addThought(`${violator.name} didn't respond well to my intervention.`);
                
                mapGenerator.logEvent(
                    `${this.name} attempts to address rule violation but ${violator.name} resists`,
                    'governance',
                    this
                );
            }
            
        } catch (error) {
            console.log(`[ENFORCEMENT] Failed to address violation for ${this.name}:`, error);
        }
    }
    
    // Engage in faction activities (for existing faction members)
    engageInFactionActivity(mapGenerator) {
        const faction = this.socialSystems.groupMemberships.find(group => group.type === 'faction');
        if (!faction) return;
        
        // Simple faction activities
        const activities = [
            'recruit new members',
            'coordinate faction goals',
            'strengthen member bonds',
            'advance faction influence'
        ];
        
        const activity = activities[Math.floor(Math.random() * activities.length)];
        this.addThought(`As a member of ${faction.name}, I'm working to ${activity}.`);
        
        // Increase faction influence slightly
        faction.influence += 0.1;
    }
    
    // === PROPERTY AND TERRITORY SYSTEMS ===
    
    // Evaluate territory establishment and property concepts
    async evaluateTerritory(mapGenerator) {
        if (this.attributes.intelligence < 50 || this.socialSystems.reputation < 0.4) {
            return; // Not intelligent or respected enough to establish territory
        }
        
        // Check if we already have territory claims
        if (!this.socialSystems.territoryClaims) {
            this.socialSystems.territoryClaims = [];
        }
        
        // Look for valuable or strategic locations to claim
        const potentialClaims = this.identifyClaimableAreas(mapGenerator);
        
        if (potentialClaims.length > 0 && this.socialSystems.territoryClaims.length < 2) {
            await this.establishTerritoryClaim(potentialClaims[0], mapGenerator);
        }
        
        // Evaluate property ownership concepts
        if (Math.random() < 0.4) {
            this.developPropertyConcepts(mapGenerator);
        }
        
        // Check for territory disputes
        if (Math.random() < 0.3) {
            this.checkTerritoryDisputes(mapGenerator);
        }
    }
    
    // Identify areas suitable for territory claims
    identifyClaimableAreas(mapGenerator) {
        const claims = [];
        const searchRadius = 8;
        
        // Look around current position for valuable areas
        for (let dx = -searchRadius; dx <= searchRadius; dx++) {
            for (let dy = -searchRadius; dy <= searchRadius; dy++) {
                const x = Math.max(0, Math.min(99, this.x + dx));
                const y = Math.max(0, Math.min(99, this.y + dy));
                
                // Check if this area is already claimed by someone else
                const existingClaim = this.findExistingClaim(x, y, mapGenerator);
                if (existingClaim) continue;
                
                const value = this.assessLocationValue(x, y, mapGenerator);
                if (value > 15) { // Threshold for claiming
                    claims.push({ x, y, value, type: this.determineClaimType(x, y, mapGenerator) });
                }
            }
        }
        
        return claims.sort((a, b) => b.value - a.value).slice(0, 3);
    }
    
    // Assess the strategic/economic value of a location
    assessLocationValue(x, y, mapGenerator) {
        let value = 0;
        
        // Check terrain type
        const terrain = mapGenerator.map[y][x];
        switch(terrain) {
            case 'water': value += 8; break; // Water access is valuable
            case 'forest': value += 6; break; // Resources and materials
            case 'grass': value += 4; break; // Good for building
            case 'beach': value += 3; break; // Moderate value
            case 'mountain': value += 2; break; // Defensive but hard to use
        }
        
        // Check for nearby resources
        const resource = mapGenerator.resources[y][x];
        if (resource && resource.quantity > 0) {
            switch(resource.type) {
                case 'berries': 
                case 'herbs': value += 5; break;
                case 'wood': 
                case 'stone': value += 7; break;
                case 'iron': value += 10; break;
                case 'water': value += 8; break;
            }
        }
        
        // Bonus for areas near existing structures
        const nearbyStructures = this.countNearbyStructures(x, y, mapGenerator, 3);
        value += nearbyStructures * 3;
        
        // Penalty for distance from current location
        const distance = Math.abs(x - this.x) + Math.abs(y - this.y);
        value -= distance * 0.5;
        
        return Math.max(0, value);
    }
    
    // Count structures near a location
    countNearbyStructures(x, y, mapGenerator, radius) {
        let count = 0;
        for (let dx = -radius; dx <= radius; dx++) {
            for (let dy = -radius; dy <= radius; dy++) {
                const checkX = x + dx;
                const checkY = y + dy;
                if (checkX >= 0 && checkX < 100 && checkY >= 0 && checkY < 100) {
                    // Check for structures (currently using buildings array)
                    const hasStructure = mapGenerator.buildings.some(building => 
                        building.x === checkX && building.y === checkY
                    );
                    if (hasStructure) {
                        count++;
                    }
                }
            }
        }
        return count;
    }
    
    // Determine what type of claim this would be
    determineClaimType(x, y, mapGenerator) {
        const resource = mapGenerator.resources[y][x];
        const terrain = mapGenerator.map[y][x];
        
        if (resource && resource.quantity > 2) {
            return 'resource_area';
        } else if (terrain === 'water') {
            return 'water_rights';
        } else if (terrain === 'grass' || terrain === 'beach') {
            return 'settlement_area';
        } else {
            return 'general_territory';
        }
    }
    
    // Check if location is already claimed by another NPC
    findExistingClaim(x, y, mapGenerator) {
        for (const npc of mapGenerator.npcs) {
            if (npc === this || !npc.socialSystems.territoryClaims) continue;
            
            for (const claim of npc.socialSystems.territoryClaims) {
                const distance = Math.abs(claim.x - x) + Math.abs(claim.y - y);
                if (distance <= claim.radius) {
                    return { owner: npc, claim };
                }
            }
        }
        return null;
    }
    
    // Establish a territory claim
    async establishTerritoryClaim(location, mapGenerator) {
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, considering claiming territory at location (${location.x}, ${location.y}). Your intelligence is ${this.attributes.intelligence}/100.`
                },
                {
                    role: "user",
                    content: `This location has value due to its ${location.type} potential. 
                    
                    How do you establish your claim? Consider:
                    - Physical markers or boundaries
                    - Announcing your claim to others
                    - What you plan to use this area for
                    - How you'll defend your rights
                    
                    Describe your territory claim approach in 1-2 sentences.`
                }
            ];
            
            const claimResponse = await window.AIService.makeRequest(messages, 0.7, 100);
            
            // Create the territory claim
            const claim = {
                x: location.x,
                y: location.y,
                radius: Math.min(4, Math.floor(this.socialSystems.reputation * 6) + 2),
                type: location.type,
                established: Date.now(),
                justification: claimResponse,
                value: location.value,
                contested: false
            };
            
            this.socialSystems.territoryClaims.push(claim);
            
            this.addThought(`I'm claiming territory at (${location.x}, ${location.y}). ${claimResponse}`);
            
            mapGenerator.logEvent(
                `${this.name} establishes ${location.type} claim at (${location.x}, ${location.y})`,
                'governance',
                this
            );
            
            // Notify nearby NPCs of the claim
            const nearbyNPCs = mapGenerator.npcs.filter(npc => 
                npc !== this && 
                Math.abs(npc.x - this.x) <= 6 && 
                Math.abs(npc.y - this.y) <= 6 &&
                npc.health > 0
            );
            
            nearbyNPCs.forEach(npc => {
                npc.addThought(`${this.name} has claimed territory nearby. I should consider my response.`);
                
                // Some NPCs might challenge the claim
                if (Math.random() < 0.2 && npc.attributes.social > 50) {
                    npc.addThought(`I disagree with ${this.name}'s territory claim.`);
                    claim.contested = true;
                }
            });
            
            // Record consequential action for territorial claim
            const impact = claim.contested ? 'medium' : 'large';
            this.recordConsequentialAction('territorial claim', 
                `established ${location.type} territory at (${location.x}, ${location.y})`, 
                impact, nearbyNPCs);
            
        } catch (error) {
            console.log(`[TERRITORY] Failed to establish claim for ${this.name}:`, error);
        }
    }
    
    // Develop concepts of property ownership
    async developPropertyConcepts(mapGenerator) {
        if (!this.socialSystems.propertyBeliefs) {
            this.socialSystems.propertyBeliefs = {
                personalItems: 'strong', // How strongly they believe in personal item ownership
                resources: 'moderate',   // Natural resource ownership
                structures: 'strong',    // Built structure ownership
                territory: 'developing', // Territory/land ownership
                inheritance: 'none'      // Passing ownership to others
            };
        }
        
        // Develop property concepts based on experience and intelligence
        if (this.inventory.length > 3 && Math.random() < 0.3) {
            await this.contemplatePersonalProperty(mapGenerator);
        }
        
        if (this.socialSystems.territoryClaims.length > 0 && Math.random() < 0.4) {
            await this.contemplateResourceOwnership(mapGenerator);
        }
    }
    
    // Contemplate personal property rights
    async contemplatePersonalProperty(mapGenerator) {
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, thinking about ownership of your personal items and what belongs to whom.`
                },
                {
                    role: "user",
                    content: `You have these items: ${this.inventory.map(item => item.type).join(', ')}
                    
                    Should these items belong only to you? Consider:
                    - Items you found vs. items you made
                    - Sharing with community vs. personal ownership
                    - What happens if you die or leave
                    
                    Express your thoughts on personal property in 1-2 sentences.`
                }
            ];
            
            const propertyThought = await window.AIService.makeRequest(messages, 0.6, 80);
            
            this.addThought(`About property: ${propertyThought}`);
            
            // Update property beliefs based on reasoning
            if (propertyThought.toLowerCase().includes('mine') || propertyThought.toLowerCase().includes('belong to me')) {
                this.socialSystems.propertyBeliefs.personalItems = 'strong';
            } else if (propertyThought.toLowerCase().includes('share') || propertyThought.toLowerCase().includes('community')) {
                this.socialSystems.propertyBeliefs.personalItems = 'weak';
            }
            
            mapGenerator.logEvent(
                `${this.name} develops property concepts: "${propertyThought}"`,
                'economic',
                this
            );
            
        } catch (error) {
            console.log(`[PROPERTY] Failed to contemplate property for ${this.name}:`, error);
        }
    }
    
    // Contemplate resource ownership
    async contemplateResourceOwnership(mapGenerator) {
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system", 
                    content: `You are ${this.name}, thinking about who should own natural resources and land.`
                },
                {
                    role: "user",
                    content: `You have territory claims and see others gathering resources. 
                    
                    Who should own resources like berries, wood, or water? Consider:
                    - First-come-first-served vs. community sharing
                    - Rewards for labor vs. natural abundance
                    - Territory rights vs. everyone's needs
                    
                    Share your philosophy on resource ownership in 1-2 sentences.`
                }
            ];
            
            const resourceThought = await window.AIService.makeRequest(messages, 0.6, 80);
            
            this.addThought(`About resources: ${resourceThought}`);
            
            // Update resource ownership beliefs
            if (resourceThought.toLowerCase().includes('mine') || resourceThought.toLowerCase().includes('territory')) {
                this.socialSystems.propertyBeliefs.resources = 'strong';
            } else if (resourceThought.toLowerCase().includes('community') || resourceThought.toLowerCase().includes('share')) {
                this.socialSystems.propertyBeliefs.resources = 'weak';
            }
            
        } catch (error) {
            console.log(`[RESOURCE_PROPERTY] Failed to contemplate resources for ${this.name}:`, error);
        }
    }
    
    // Check for disputes over territory claims
    checkTerritoryDisputes(mapGenerator) {
        if (!this.socialSystems.territoryClaims) return;
        
        for (const claim of this.socialSystems.territoryClaims) {
            if (!claim.contested) continue;
            
            // Find NPCs who might be disputing the claim
            const disputants = mapGenerator.npcs.filter(npc => {
                if (npc === this || npc.health <= 0) return false;
                
                const distance = Math.abs(npc.x - claim.x) + Math.abs(npc.y - claim.y);
                return distance <= claim.radius + 2; // Within dispute range
            });
            
            if (disputants.length > 0) {
                this.resolveTerritoryDispute(claim, disputants[0], mapGenerator);
                break; // Only handle one dispute at a time
            }
        }
    }
    
    // Resolve territory disputes
    async resolveTerritoryDispute(claim, disputant, mapGenerator) {
        if (!window.AIService) return;
        
        try {
            // Simple resolution based on social standing and claim strength
            const myStrength = this.socialSystems.reputation + (this.attributes.social / 100);
            const theirStrength = disputant.socialSystems.reputation + (disputant.attributes.social / 100);
            
            const resolution = Math.random() < (myStrength / (myStrength + theirStrength));
            
            if (resolution) {
                // I win the dispute
                claim.contested = false;
                this.socialSystems.reputation = Math.min(1.0, this.socialSystems.reputation + 0.05);
                
                this.addThought(`I successfully defended my territory claim against ${disputant.name}.`);
                disputant.addThought(`${this.name} maintained their territory claim. I'll respect it for now.`);
                
                mapGenerator.logEvent(
                    `${this.name} successfully defends territory claim against ${disputant.name}`,
                    'governance',
                    this
                );
            } else {
                // I lose the dispute
                this.socialSystems.territoryClaims = this.socialSystems.territoryClaims.filter(c => c !== claim);
                disputant.socialSystems.reputation = Math.min(1.0, disputant.socialSystems.reputation + 0.05);
                
                this.addThought(`${disputant.name} successfully challenged my territory claim. I'll withdraw it.`);
                disputant.addThought(`I successfully challenged ${this.name}'s territory claim.`);
                
                mapGenerator.logEvent(
                    `${disputant.name} successfully challenges ${this.name}'s territory claim`,
                    'governance',
                    disputant
                );
            }
            
        } catch (error) {
            console.log(`[TERRITORY_DISPUTE] Failed to resolve dispute for ${this.name}:`, error);
        }
    }
    
    // === CREDIT, DEBT & ADVANCED ECONOMIC SYSTEMS ===
    
    // Evaluate advanced economic opportunities and concepts
    async evaluateAdvancedEconomics(mapGenerator) {
        if (this.attributes.intelligence < 60 || this.specialization.comparativeAdvantage.length === 0) {
            return; // Not intelligent enough or lacks economic foundation
        }
        
        // Initialize credit/debt systems if needed
        if (!this.economicSystems.creditRelationships) {
            this.economicSystems.creditRelationships = new Map();
            this.economicSystems.debtObligations = new Map();
            this.economicSystems.creditWorthiness = 0.5; // Start neutral
        }
        
        // Evaluate different advanced economic concepts
        const economicActions = [
            'evaluateCredit',
            'considerDebt', 
            'developCurrency',
            'establishMarket',
            'createContracts'
        ];
        
        const action = economicActions[Math.floor(Math.random() * economicActions.length)];
        
        switch(action) {
            case 'evaluateCredit':
                if (Math.random() < 0.4) await this.evaluateCreditOpportunities(mapGenerator);
                break;
            case 'considerDebt':
                if (Math.random() < 0.3) await this.considerDebtArrangements(mapGenerator);
                break;
            case 'developCurrency':
                if (Math.random() < 0.2) await this.developCurrencyConcepts(mapGenerator);
                break;
            case 'establishMarket':
                if (Math.random() < 0.3) await this.establishTradingPost(mapGenerator);
                break;
            case 'createContracts':
                if (Math.random() < 0.25) await this.createTradeContracts(mapGenerator);
                break;
        }
    }
    
    // Evaluate credit opportunities with other NPCs
    async evaluateCreditOpportunities(mapGenerator) {
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 6 && 
            Math.abs(npc.y - this.y) <= 6 &&
            npc.health > 0
        );
        
        for (const npc of nearbyNPCs) {
            // Assess their creditworthiness
            const creditScore = this.assessCreditWorthiness(npc);
            
            // Consider offering credit if they're trustworthy and we have surplus
            if (creditScore > 0.6 && this.hasSurplusGoods() && Math.random() < 0.3) {
                await this.offerCredit(npc, mapGenerator);
                break; // Only one credit arrangement per evaluation
            }
        }
    }
    
    // Assess another NPC's creditworthiness
    assessCreditWorthiness(npc) {
        let score = 0.5; // Base score
        
        // Relationship factors
        const relationship = this.detailedRelationships.get(npc) || { trust: 0, respect: 0, cooperation: 0 };
        score += relationship.trust * 0.3;
        score += relationship.cooperation * 0.2;
        
        // Reputation factors
        score += npc.socialSystems.reputation * 0.2;
        
        // Economic history
        if (this.economicSystems.tradeHistory) {
            const tradeCount = this.economicSystems.tradeHistory.filter(t => t.partner === npc.name).length;
            score += Math.min(0.2, tradeCount * 0.05); // More trades = more trust
        }
        
        // Wealth/resources (can they pay back?)
        const resourceValue = npc.inventory.reduce((total, item) => {
            return total + this.assessItemValue(item) * (item.quantity || 1);
        }, 0);
        score += Math.min(0.15, resourceValue / 100);
        
        return Math.max(0, Math.min(1, score));
    }
    
    // Check if we have surplus goods to lend
    hasSurplusGoods() {
        const totalValue = this.inventory.reduce((total, item) => {
            return total + this.assessItemValue(item) * (item.quantity || 1);
        }, 0);
        
        // Consider it surplus if we have high-value items and our needs are met
        return totalValue > 80 && this.needs.hunger > 60 && this.needs.thirst > 60;
    }
    
    // Offer credit to another NPC
    async offerCredit(npc, mapGenerator) {
        if (!window.AIService) return;
        
        try {
            // Find items we can lend
            const lendableItems = this.inventory.filter(item => {
                const value = this.assessItemValue(item);
                return value < 30 && (item.quantity || 1) > 1; // Don't lend critical items
            });
            
            if (lendableItems.length === 0) return;
            
            const itemToLend = lendableItems[0];
            
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, considering offering credit to ${npc.name}. You have surplus resources and they seem trustworthy.`
                },
                {
                    role: "user",
                    content: `You're thinking about lending ${itemToLend.type} to ${npc.name}.
                    
                    What terms would you propose? Consider:
                    - What do you want in return?
                    - When should they pay you back?
                    - What happens if they can't repay?
                    - How does this benefit both of you?
                    
                    Describe your credit offer in 1-2 sentences.`
                }
            ];
            
            const creditOffer = await window.AIService.makeRequest(messages, 0.7, 100);
            
            // Make the credit offer
            const accepted = await this.negotiateCredit(npc, itemToLend, creditOffer, mapGenerator);
            
            if (accepted) {
                // Remove item from inventory and record debt
                const lentQuantity = Math.min(2, itemToLend.quantity || 1);
                
                if (itemToLend.quantity) {
                    itemToLend.quantity -= lentQuantity;
                    if (itemToLend.quantity <= 0) {
                        this.inventory = this.inventory.filter(item => item !== itemToLend);
                    }
                } else {
                    this.inventory = this.inventory.filter(item => item !== itemToLend);
                }
                
                // Record credit relationship
                this.economicSystems.creditRelationships.set(npc, {
                    itemLent: itemToLend.type,
                    quantity: lentQuantity,
                    terms: creditOffer,
                    dateCreated: Date.now(),
                    repaymentDue: Date.now() + 600000, // 10 minutes
                    status: 'active'
                });
                
                // Record debt for the borrower
                if (!npc.economicSystems.debtObligations) {
                    npc.economicSystems.debtObligations = new Map();
                }
                npc.economicSystems.debtObligations.set(this, {
                    itemOwed: itemToLend.type,
                    quantity: lentQuantity,
                    terms: creditOffer,
                    repaymentDue: Date.now() + 600000
                });
                
                // Add borrowed item to their inventory
                const existingItem = npc.inventory.find(item => item.type === itemToLend.type);
                if (existingItem) {
                    existingItem.quantity = (existingItem.quantity || 1) + lentQuantity;
                } else {
                    npc.inventory.push({
                        type: itemToLend.type,
                        quantity: lentQuantity,
                        borrowed: true
                    });
                }
                
                this.addThought(`I lent ${lentQuantity} ${itemToLend.type} to ${npc.name}. ${creditOffer}`);
                npc.addThought(`${this.name} lent me ${lentQuantity} ${itemToLend.type}. I need to repay them.`);
                
                mapGenerator.logEvent(
                    `${this.name} extends credit to ${npc.name}: ${lentQuantity} ${itemToLend.type}`,
                    'economic',
                    this
                );
                
                // Improve relationships
                this.updateRelationship(npc, 'cooperation', 0.1);
                npc.updateRelationship(this, 'trust', 0.1);
            }
            
        } catch (error) {
            console.log(`[CREDIT] Failed to offer credit for ${this.name}:`, error);
        }
    }
    
    // Negotiate credit terms with another NPC
    async negotiateCredit(npc, item, terms, mapGenerator) {
        if (!window.AIService) return Math.random() > 0.5;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${npc.name}. ${this.name} is offering to lend you ${item.type} with these terms: ${terms}`
                },
                {
                    role: "user",
                    content: `Do you accept this credit arrangement? Consider:
                    - Do you need the ${item.type}?
                    - Can you meet the repayment terms?
                    - Do you trust ${this.name}?
                    - Are the terms fair?
                    
                    Reply "YES" or "NO" with brief reasoning.`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.7, 60);
            return response.toLowerCase().includes('yes');
            
        } catch (error) {
            return Math.random() > 0.4;
        }
    }
    
    // Consider taking on debt for needed resources
    async considerDebtArrangements(mapGenerator) {
        // Only consider debt if we have urgent needs and low resources
        const urgentNeed = this.getMostUrgentNeed();
        if (urgentNeed.urgency < 70 || this.inventory.length > 4) return;
        
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            Math.abs(npc.x - this.x) <= 5 && 
            Math.abs(npc.y - this.y) <= 5 &&
            npc.health > 0 &&
            npc.inventory.length > 3 // They have resources to lend
        );
        
        if (nearbyNPCs.length === 0) return;
        
        const potentialLender = nearbyNPCs[0];
        await this.requestCredit(potentialLender, urgentNeed, mapGenerator);
    }
    
    // Request credit from another NPC
    async requestCredit(lender, need, mapGenerator) {
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, in need of resources. You're considering asking ${lender.name} for help.`
                },
                {
                    role: "user",
                    content: `You urgently need help with ${need.need} (urgency: ${need.urgency}/100).
                    ${lender.name} has resources that could help.
                    
                    How do you approach them for a loan? Consider:
                    - What you can offer in return
                    - When you can repay them
                    - Why they should trust you
                    - Making it mutually beneficial
                    
                    Describe your request in 1-2 sentences.`
                }
            ];
            
            const request = await window.AIService.makeRequest(messages, 0.8, 100);
            
            // Simple approval based on relationship and lender's surplus
            const relationship = lender.detailedRelationships.get(this) || { trust: 0, respect: 0, cooperation: 0 };
            const approval = Math.random() < (relationship.trust + 0.3) && lender.hasSurplusGoods();
            
            if (approval) {
                this.addThought(`I asked ${lender.name} for help: ${request}`);
                lender.addThought(`${this.name} requested credit from me. I'll consider helping them.`);
                
                mapGenerator.logEvent(
                    `${this.name} requests credit from ${lender.name} due to ${need.need}`,
                    'economic',
                    this
                );
            }
            
        } catch (error) {
            console.log(`[DEBT] Failed to request credit for ${this.name}:`, error);
        }
    }
    
    // Develop concepts of currency and exchange mediums
    async developCurrencyConcepts(mapGenerator) {
        if (this.economicSystems.tradeHistory.length < 5) return; // Need trade experience first
        
        if (!this.economicSystems.currencyIdeas) {
            this.economicSystems.currencyIdeas = [];
        }
        
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, an experienced trader thinking about easier ways to exchange goods.`
                },
                {
                    role: "user",
                    content: `You've completed ${this.economicSystems.tradeHistory.length} trades and seen the difficulties of bartering.
                    
                    What could serve as a common medium of exchange? Consider:
                    - Items everyone values
                    - Things that are durable and portable
                    - Resources that are somewhat scarce
                    - Objects that could represent value
                    
                    Propose a currency concept in 1-2 sentences.`
                }
            ];
            
            const currencyIdea = await window.AIService.makeRequest(messages, 0.8, 80);
            
            this.economicSystems.currencyIdeas.push({
                concept: currencyIdea,
                proposed: Date.now(),
                support: 1 // Self-support
            });
            
            this.addThought(`Currency idea: ${currencyIdea}`);
            
            mapGenerator.logEvent(
                `${this.name} proposes currency concept: "${currencyIdea}"`,
                'economic',
                this
            );
            
            // Share idea with nearby NPCs
            const nearbyNPCs = mapGenerator.npcs.filter(npc => 
                npc !== this && 
                Math.abs(npc.x - this.x) <= 4 && 
                Math.abs(npc.y - this.y) <= 4 &&
                npc.health > 0
            );
            
            nearbyNPCs.forEach(npc => {
                if (Math.random() < 0.4) {
                    if (!npc.economicSystems.currencyIdeas) {
                        npc.economicSystems.currencyIdeas = [];
                    }
                    
                    // Some NPCs might adopt the idea
                    if (Math.random() < 0.3) {
                        npc.economicSystems.currencyIdeas.push({
                            concept: currencyIdea,
                            proposedBy: this.name,
                            support: 1
                        });
                        npc.addThought(`${this.name}'s currency idea makes sense to me.`);
                    }
                }
            });
            
        } catch (error) {
            console.log(`[CURRENCY] Failed to develop currency for ${this.name}:`, error);
        }
    }
    
    // Establish a trading post or market area
    async establishTradingPost(mapGenerator) {
        if (this.socialSystems.reputation < 0.7 || this.economicSystems.tradeHistory.length < 3) {
            return; // Need reputation and trade experience
        }
        
        // Check if we're in a good location for a trading post
        const locationValue = this.assessLocationValue(this.x, this.y, mapGenerator);
        if (locationValue < 12) return; // Not a strategic location
        
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, an experienced trader considering establishing a trading post at your current location.`
                },
                {
                    role: "user",
                    content: `This location has good access to resources and people pass through regularly.
                    
                    How would you establish a trading post? Consider:
                    - What services you'd provide
                    - How you'd attract traders
                    - What you'd charge for your services
                    - How to make it benefit the community
                    
                    Describe your trading post concept in 1-2 sentences.`
                }
            ];
            
            const tradingPostConcept = await window.AIService.makeRequest(messages, 0.7, 100);
            
            // Create the trading post
            if (!mapGenerator.tradingPosts) {
                mapGenerator.tradingPosts = [];
            }
            
            const tradingPost = {
                owner: this.name,
                x: this.x,
                y: this.y,
                concept: tradingPostConcept,
                established: Date.now(),
                transactions: [],
                reputation: this.socialSystems.reputation
            };
            
            mapGenerator.tradingPosts.push(tradingPost);
            
            // Mark ourselves as a trader
            this.emergentRole = 'Trader/Market Maker';
            this.economicSystems.operatesTradingPost = true;
            
            this.addThought(`I established a trading post here: ${tradingPostConcept}`);
            
            mapGenerator.logEvent(
                `${this.name} establishes trading post at (${this.x}, ${this.y})`,
                'economic',
                this
            );
            
            // Notify community
            const nearbyNPCs = mapGenerator.npcs.filter(npc => 
                npc !== this && 
                Math.abs(npc.x - this.x) <= 8 && 
                Math.abs(npc.y - this.y) <= 8 &&
                npc.health > 0
            );
            
            nearbyNPCs.forEach(npc => {
                npc.addThought(`${this.name} has established a trading post nearby. This could be useful for trade.`);
            });
            
        } catch (error) {
            console.log(`[TRADING_POST] Failed to establish trading post for ${this.name}:`, error);
        }
    }
    
    // Create formal trade contracts
    async createTradeContracts(mapGenerator) {
        if (this.attributes.intelligence < 70 || this.economicSystems.tradeHistory.length < 4) {
            return; // Need intelligence and experience
        }
        
        const potentialPartners = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            npc.health > 0 &&
            npc.economicSystems.tradeHistory.length > 2 &&
            this.economicSystems.tradeHistory.some(trade => trade.partner === npc.name)
        );
        
        if (potentialPartners.length === 0) return;
        
        const partner = potentialPartners[0];
        await this.proposeTradeContract(partner, mapGenerator);
    }
    
    // Propose a formal trade contract
    async proposeTradeContract(partner, mapGenerator) {
        if (!window.AIService) return;
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, proposing a formal trade agreement with ${partner.name}.`
                },
                {
                    role: "user",
                    content: `You've traded with ${partner.name} before and want to formalize the relationship.
                    
                    What kind of ongoing trade contract would you propose? Consider:
                    - Regular exchange of specific goods
                    - Exclusive trading rights
                    - Seasonal or event-based trades
                    - Mutual assistance agreements
                    
                    Propose a trade contract in 1-2 sentences.`
                }
            ];
            
            const contractProposal = await window.AIService.makeRequest(messages, 0.7, 100);
            
            // Simple acceptance based on relationship
            const relationship = partner.detailedRelationships.get(this) || { trust: 0, respect: 0, cooperation: 0 };
            const acceptance = Math.random() < (relationship.trust + relationship.cooperation + 0.2);
            
            if (acceptance) {
                // Create formal contract
                if (!this.economicSystems.tradeContracts) {
                    this.economicSystems.tradeContracts = [];
                }
                if (!partner.economicSystems.tradeContracts) {
                    partner.economicSystems.tradeContracts = [];
                }
                
                const contract = {
                    partner: partner.name,
                    terms: contractProposal,
                    created: Date.now(),
                    status: 'active'
                };
                
                this.economicSystems.tradeContracts.push(contract);
                partner.economicSystems.tradeContracts.push({
                    partner: this.name,
                    terms: contractProposal,
                    created: Date.now(),
                    status: 'active'
                });
                
                this.addThought(`${partner.name} accepted my trade contract: ${contractProposal}`);
                partner.addThought(`I agreed to a trade contract with ${this.name}: ${contractProposal}`);
                
                mapGenerator.logEvent(
                    `${this.name} and ${partner.name} establish trade contract`,
                    'economic',
                    this
                );
                
                // Boost relationships
                this.updateRelationship(partner, 'cooperation', 0.15);
                partner.updateRelationship(this, 'cooperation', 0.15);
            }
            
        } catch (error) {
            console.log(`[CONTRACT] Failed to create trade contract for ${this.name}:`, error);
        }
    }

    // AI-powered decision making using GPT-4o-mini
    async makeAIDecision(mapGenerator, urgentNeed) {
        console.log(`[AI] ${this.name} makeAIDecision called`);
        
        // Build world context for AI
        const worldState = this.buildWorldContext(mapGenerator);
        const availableActions = this.getAvailableActions(mapGenerator);
        
        console.log(`[AI] ${this.name} context:`, { worldState, availableActions });
        console.log(`[AI] ${this.name} available actions:`, availableActions);
        
        // Get AI decision with timeout protection
        const aiService = window.AdvancedAIService || window.AIService;
        console.log(`[AI] ${this.name} calling ${window.AdvancedAIService ? 'AdvancedAIService' : 'AIService'}.makeNPCDecision...`);
        const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error('AI decision timeout')), 8000)
        );
        
        const aiDecision = await Promise.race([
            aiService.makeNPCDecision(this, worldState, availableActions),
            timeoutPromise
        ]);
        
        console.log(`[AI] ${this.name} AI decision:`, aiDecision);
        
        // Add AI reasoning as a thought
        this.addThought(aiDecision.reasoning, true); // true = AI-generated thought
        
        // Execute the chosen action
        await this.executeAIAction(aiDecision.action, mapGenerator);
        
        // Log AI decisions for interesting ones
        if (aiDecision.aiGenerated && Math.random() < 0.1) {
            mapGenerator.logEvent(
                `${this.name}: "${aiDecision.reasoning}"`,
                'social',
                this
            );
        }
    }

    // Build context about the world for AI decision-making
    buildWorldContext(mapGenerator) {
        const nearbyTerrain = [];
        const nearbyResources = [];
        const nearbyNPCs = [];
        
        // Check 5x5 area around NPC
        for (let dx = -2; dx <= 2; dx++) {
            for (let dy = -2; dy <= 2; dy++) {
                const x = this.x + dx;
                const y = this.y + dy;
                
                if (x >= 0 && x < mapGenerator.mapSize && y >= 0 && y < mapGenerator.mapSize) {
                    const terrain = mapGenerator.getTerrain(x, y);
                    if (!nearbyTerrain.includes(terrain)) {
                        nearbyTerrain.push(terrain);
                    }
                    
                    const resource = mapGenerator.resources[y] && mapGenerator.resources[y][x];
                    if (resource && resource.quantity > 0 && !nearbyResources.includes(resource.type)) {
                        nearbyResources.push(resource.type);
                    }
                }
            }
        }
        
        // Find nearby NPCs
        mapGenerator.npcs.forEach(npc => {
            if (npc !== this && Math.abs(npc.x - this.x) <= 3 && Math.abs(npc.y - this.y) <= 3) {
                nearbyNPCs.push(npc.name);
            }
        });
        
        // Add event context - WHY was this AI decision triggered?
        let eventContext = '';
        if (this.eventTracking.decisionReason) {
            eventContext = `\n\nIMPORTANT EVENT: ${this.eventTracking.decisionReason}`;
            
            // Add current plan context
            if (this.eventTracking.currentPlan) {
                eventContext += `\nCurrent plan: ${this.eventTracking.currentPlan} (priority: ${this.eventTracking.planPriority})`;
                eventContext += `\nConsider: Should you continue your current plan or change course?`;
            }
        }
        
        // Get urgent needs for AI context
        const urgentNeed = this.getMostUrgentNeed();
        const criticalNeeds = [];
        Object.entries(this.needs).forEach(([need, value]) => {
            if (value < 30) criticalNeeds.push(`${need}: ${Math.round(value)}%`);
        });
        
        // Check if in progression mode
        const allBasicNeedsMet = Object.values(this.needs).every(value => value > 50);
        const progressionInfo = allBasicNeedsMet ? `

PROGRESSION STATUS:
Experience points: ${Math.round(this.experiencePoints)}
Experiments conducted: ${this.experimentCount}
Inventory items: ${this.getTotalInventoryCount()}
Unique crafted items: ${this.getUniqueCraftedItems()}
Social reputation: ${Math.round(this.socialSystems.reputation * 100)}%
Current focus: ${urgentNeed.need === 'experimentation' ? 'Need to experiment and try new things' :
                urgentNeed.need === 'learning' ? 'Need to learn and gain knowledge' :
                urgentNeed.need === 'stockpiling' ? 'Need to gather and stockpile resources' :
                urgentNeed.need === 'crafting' ? 'Need to craft and create new items' :
                urgentNeed.need === 'social' ? 'Need to socialize and build relationships' :
                'Basic survival'}` : '';
        
        return `SURVIVAL STATUS:
Health: ${Math.round(this.health)}/100
Most urgent need: ${urgentNeed.need} (${Math.round(urgentNeed.urgency)}% urgency)
Critical needs: ${criticalNeeds.join(', ') || 'none'}
Energy: ${Math.round(this.energy)}/100${progressionInfo}

ENVIRONMENT:
Nearby terrain: ${nearbyTerrain.join(', ')}
Resources visible: ${nearbyResources.join(', ') || 'none'}
Other people nearby: ${nearbyNPCs.join(', ') || 'alone'}
Time of day: Day ${mapGenerator.currentDay}${eventContext}`;
    }

    // Get available actions based on current situation
    getAvailableActions(mapGenerator) {
        const actions = ['idle'];
        
        // Consumption actions (highest priority)
        const foodItems = ['berries', 'herbs', 'meat'];
        const drinkItems = ['water'];
        
        if (this.inventory.some(item => foodItems.includes(item.type))) {
            actions.push('consume_food');
        }
        if (this.inventory.some(item => drinkItems.includes(item.type))) {
            actions.push('consume_water');
        }
        
        // Survival actions based on needs (lowered thresholds so NPCs aren't always seeking survival)
        if (this.needs.hunger < 40) actions.push('seek_food');
        if (this.needs.thirst < 40) actions.push('seek_water');
        if (this.needs.shelter < 30) actions.push('seek_shelter');
        if (this.needs.warmth < 30) actions.push('seek_warmth');
        
        // Proactive resource gathering for stockpiling (even when needs are okay)
        // This makes NPCs smarter about having supplies ready
        const hasWater = this.inventory.some(item => item.type === 'water');
        const hasFood = this.inventory.some(item => ['berries', 'herbs', 'meat'].includes(item.type));
        
        // Seek water proactively if inventory is empty or needs are moderate
        if (!hasWater || (this.needs.thirst < 70 && this.inventory.filter(i => i.type === 'water').length < 2)) {
            actions.push('seek_water');
        }
        
        // Seek food proactively if low stock or needs are moderate  
        if (!hasFood || (this.needs.hunger < 70 && this.inventory.filter(i => ['berries', 'herbs', 'meat'].includes(i.type)).length < 2)) {
            actions.push('seek_food');
        }
        
        // Basic exploration (only if not in critical survival situation)
        const criticalSurvival = this.needs.hunger < 20 || this.needs.thirst < 20 || this.health < 30;
        if (!criticalSurvival) {
            actions.push('explore');
        }
        
        // === CREATIVE & SOCIAL ACTIVITIES (when not in survival mode) ===
        const inSurvivalMode = this.needs.hunger < 30 || this.needs.thirst < 30 || this.health < 20;
        
        if (!inSurvivalMode) {
            // Social activities
            const nearbyNPCs = mapGenerator.npcs.filter(npc => 
                npc !== this && npc.health > 0 && 
                Math.abs(npc.x - this.x) <= 4 && Math.abs(npc.y - this.y) <= 4
            );
            if (nearbyNPCs.length > 0) {
                actions.push('socialize', 'trade', 'converse');
            }
            
            // Material gathering activities
            const materialTypes = ['wood', 'stone', 'clay', 'minerals'];
            const hasMaterials = this.inventory.some(item => materialTypes.includes(item.type));
            if (!hasMaterials || this.inventory.filter(item => materialTypes.includes(item.type)).length < 3) {
                actions.push('seek_materials', 'gather_wood', 'gather_stone');
            }
            
            // Creative activities with materials
            if (this.inventory.length >= 2) {
                actions.push('experiment', 'craft_tool');
            }
            if (this.inventory.length >= 3) {
                actions.push('build_structure');
            }
            
            // Intellectual activities
            actions.push('investigate', 'organize_inventory', 'rest');
            
            // Knowledge-based activities
            if (this.knowledge.experiments.size > 0) {
                actions.push('analyze_past_experiments');
            }
            if (this.knowledge.techniques.size > 0) {
                actions.push('practice_techniques');
            }
            if (this.knowledge.failures.size > 0) {
                actions.push('reflect_on_failures');
            }

            // Social activities based on relationships
            if (this.family.partner) {
                actions.push('spend_time_with_partner');
            }
            if (this.family.children.length > 0) {
                actions.push('care_for_children');
            }
            
            // Community activities (if community exists)
            if (mapGenerator.npcs.length >= 3) {
                actions.push('group_discussion', 'share_knowledge');
            }
            
            // PROGRESSION-FOCUSED ACTIONS (when basic needs are met)
            const allBasicNeedsMet = Object.values(this.needs).every(value => value > 50);
            console.log(`[AI] ${this.name} basic needs met: ${allBasicNeedsMet}, needs:`, Object.values(this.needs));
            if (allBasicNeedsMet) {
                console.log(`[AI] ${this.name} adding progression actions...`);
                // Experimentation actions (start immediately when basic needs met)
                actions.push('conduct_experiment', 'try_new_combination', 'test_hypothesis');
                
                // Learning and knowledge actions (start immediately)
                actions.push('study_environment', 'observe_patterns', 'record_observations');
                
                // Advanced stockpiling and resource management
                if (this.getTotalInventoryCount() < 15) {
                    actions.push('gather_surplus_resources', 'build_storage', 'plan_resource_needs');
                }
                
                // Advanced crafting and innovation (start with low requirements)
                if (this.getUniqueCraftedItems() < 5 && this.inventory.length >= 1) {
                    actions.push('invent_new_tool', 'improve_existing_item', 'creative_crafting');
                }
                
                // Social development and leadership (start immediately)
                if (this.socialSystems.reputation < 0.8) {
                    actions.push('mentor_others', 'organize_community', 'lead_project');
                }
            }
            
            // Leadership activities if they're a leader
            if (this.socialSystems.leadership.followers.length > 0) {
                actions.push('organize_community', 'lead_group_activity');
            }
            
            // Economic activities
            if (this.inventory.length > 0) {
                actions.push('evaluate_trade_opportunities');
            }
            if (this.economics.tradeHistory.length > 2) {
                actions.push('analyze_market_trends');
            }
            
            // Specialization activities
            if (this.specialization.comparativeAdvantage.length > 0) {
                actions.push('focus_on_specialty', 'teach_others');
            }
            
            // Agricultural activities (discoverable civilization milestone)
            if (this.hasDiscoveredAgriculture()) {
                actions.push('tend_crops', 'plant_seeds', 'harvest_crops');
            } else if (this.canDiscoverAgriculture()) {
                actions.push('experiment_with_plants');
            }
            
            // Advanced civilization activities (only when basic needs are well satisfied)
            const wellSatisfied = Object.values(this.needs).every(need => need > 70);
            if (wellSatisfied) {
                // Infrastructure development
                if (this.experiencePoints > 30) {
                    actions.push('establish_workshop', 'build_storage_facility', 'create_tool_cache');
                }
                
                // Knowledge advancement
                if (this.knowledge.techniques.size >= 3) {
                    actions.push('innovate_new_technique', 'combine_knowledge');
                }
                
                // Settlement development
                if (this.experiencePoints > 50 && mapGenerator.npcs.length >= 2) {
                    actions.push('plan_settlement_expansion', 'establish_territory');
                }
                
                // Cultural advancement
                if (this.socialSystems.reputation > 0.6) {
                    actions.push('establish_traditions', 'create_cultural_practices');
                }
                
                // Long-term planning
                if (this.daysSurvived > 10) {
                    actions.push('plan_for_future', 'stockpile_resources', 'prepare_for_winter');
                }
                
                // Mentorship and teaching
                if (this.knowledge.techniques.size >= 2 && nearbyNPCs.length > 0) {
                    actions.push('mentor_newcomer', 'establish_apprenticeship');
                }
            }
        }
        
        return actions;
    }
    
    // Check if NPC has discovered agriculture
    hasDiscoveredAgriculture() {
        return this.knowledge.techniques.has('agriculture') || 
               this.knowledge.techniques.has('farming') ||
               this.knowledge.techniques.has('plant cultivation');
    }
    
    // Check if NPC can potentially discover agriculture
    canDiscoverAgriculture() {
        // Need some plant knowledge and experimentation experience
        const hasPlantKnowledge = this.knowledge.resources.has('berries') || 
                                 this.knowledge.resources.has('herbs') ||
                                 Array.from(this.knowledge.resources.keys()).some(r => r.includes('plant'));
        
        const hasExperience = this.knowledge.experiments.size >= 3;
        
        // Community size helps with agricultural development
        const hasCommunity = window.mapGenerator?.npcs?.length >= 3;
        
        return hasPlantKnowledge && hasExperience && hasCommunity;
    }

    // Get human-readable description of action for event context
    getActionDescription(action) {
        const descriptions = {
            'seek_food': 'seeking food to satisfy hunger',
            'seek_water': 'seeking water to satisfy thirst', 
            'seek_shelter': 'seeking shelter for protection',
            'seek_warmth': 'seeking warmth for comfort',
            'seek_materials': 'seeking materials for crafting',
            'gather_wood': 'gathering wood from forests',
            'gather_stone': 'gathering stone from mountains',
            'consume_food': 'eating available food',
            'consume_water': 'drinking available water',
            'explore': 'exploring the area',
            'idle': 'resting and observing',
            'investigate': 'investigating something interesting',
            'socialize': 'socializing with nearby NPCs',
            'trade': 'considering trade opportunities',
            'converse': 'having a conversation',
            'experiment': 'experimenting with materials',
            'craft_tool': 'crafting a new tool',
            'build_structure': 'building something useful',
            'organize_inventory': 'organizing possessions and thinking',
            'rest': 'resting and reflecting',
            'group_discussion': 'participating in group discussion',
            'share_knowledge': 'sharing knowledge with others',
            'evaluate_trade_opportunities': 'evaluating what to trade',
            'experiment_with_plants': 'experimenting with plant cultivation',
            'tend_crops': 'tending to cultivated plants',
            'plant_seeds': 'planting seeds for future harvest',
            'harvest_crops': 'harvesting grown crops'
        };
        return descriptions[action] || `performing ${action}`;
    }

    // Execute the action chosen by AI
    async executeAIAction(action, mapGenerator) {
        console.log(`[DEBUG] ${this.name} executeAIAction called with action: "${action}"`);
        try {
            // Track the current plan for event-driven context
            this.eventTracking.currentPlan = this.getActionDescription(action);
            
            // Clear the decision reason now that we're acting on it
            this.eventTracking.decisionReason = null;
            
            switch (action) {
                case 'seek_food':
                    console.log(`[DEBUG] ${this.name} executing seek_food case`);
                    this.clearIdleTimeout(); // Clear idle timeout when changing action
                    this.currentAction = 'seeking_food';
                    // Direct implementation - find and move toward food
                    const foodLocation = this.findNearestResource('berries', mapGenerator) || 
                                        this.findNearestResource('herbs', mapGenerator);
                    console.log(`[DEBUG] ${this.name} food search result:`, foodLocation);
                    if (foodLocation) {
                        this.targetX = foodLocation.x;
                        this.targetY = foodLocation.y;
                        console.log(`[DEBUG] ${this.name} set food target: (${this.targetX}, ${this.targetY})`);
                        // No hardcoded thoughts - AI already provided reasoning
                    } else {
                        // EMERGENCY: Create food source if none exists
                        console.log(`[EMERGENCY] ${this.name} - No food found! Creating emergency food source.`);
                        const emergencyX = Math.max(1, Math.min(mapGenerator.mapSize-2, this.x + Math.floor(Math.random() * 8) - 4));
                        const emergencyY = Math.max(1, Math.min(mapGenerator.mapSize-2, this.y + Math.floor(Math.random() * 8) - 4));
                        
                        // Create food resource (berries are easier to find)
                        mapGenerator.addResource(emergencyX, emergencyY, 'berries');
                        
                        this.targetX = emergencyX;
                        this.targetY = emergencyY;
                        console.log(`[DEBUG] ${this.name} created emergency berries at (${emergencyX}, ${emergencyY})`);
                    }
                    break;
                case 'seek_water':
                    console.log(`[DEBUG] ${this.name} executing seek_water case`);
                    this.currentAction = 'seeking_water';
                    // Direct implementation - find and move toward water
                    const waterLocation = this.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator);
                    console.log(`[DEBUG] ${this.name} water search result:`, waterLocation);
                    if (waterLocation) {
                        this.targetX = waterLocation.x;
                        this.targetY = waterLocation.y;
                        console.log(`[DEBUG] ${this.name} set water target: (${this.targetX}, ${this.targetY})`);
                        // No hardcoded thoughts - AI already provided reasoning
                    } else {
                        // EMERGENCY: Create water source if none exists
                        console.log(`[EMERGENCY] ${this.name} - No water found! Creating emergency water source.`);
                        const emergencyX = Math.max(1, Math.min(mapGenerator.mapSize-2, this.x + Math.floor(Math.random() * 10) - 5));
                        const emergencyY = Math.max(1, Math.min(mapGenerator.mapSize-2, this.y + Math.floor(Math.random() * 10) - 5));
                        
                        // Create water terrain and resource
                        mapGenerator.map[emergencyY][emergencyX] = mapGenerator.TERRAIN.WATER;
                        mapGenerator.addResource(emergencyX, emergencyY, 'water');
                        
                        this.targetX = emergencyX;
                        this.targetY = emergencyY;
                        console.log(`[DEBUG] ${this.name} created emergency water at (${emergencyX}, ${emergencyY})`);
                    }
                    break;
                case 'seek_shelter':
                    this.clearIdleTimeout(); // Clear idle timeout when changing action
                    this.currentAction = 'seeking_shelter';
                    // Direct implementation - find and move toward shelter
                    const forestLocation = this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
                    const mountainLocation = this.findNearestTerrain(mapGenerator.TERRAIN.MOUNTAIN, mapGenerator);
                    
                    if (forestLocation && (!mountainLocation || 
                        this.getDistance(this.x, this.y, forestLocation.x, forestLocation.y) < 
                        this.getDistance(this.x, this.y, mountainLocation.x, mountainLocation.y))) {
                        this.targetX = forestLocation.x;
                        this.targetY = forestLocation.y;
                        // No hardcoded thoughts - AI already provided reasoning
                    } else if (mountainLocation) {
                        this.targetX = mountainLocation.x;
                        this.targetY = mountainLocation.y;
                        // No hardcoded thoughts - AI already provided reasoning
                    } else {
                        this.clearIdleTimeout(); // Clear idle timeout when changing action
                        this.currentAction = 'exploring';
                        // No hardcoded thoughts - AI already provided reasoning
                    }
                    break;
                case 'seek_warmth':
                    this.clearIdleTimeout(); // Clear idle timeout when changing action
                    this.currentAction = 'seeking_warmth';
                    // Direct implementation - seek shelter and warmth
                    const shelterLocation = this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
                    if (shelterLocation) {
                        this.targetX = shelterLocation.x;
                        this.targetY = shelterLocation.y;
                        this.addThought("I need to find warmth and shelter from the cold.");
                    } else {
                        this.clearIdleTimeout(); // Clear idle timeout when changing action
                        this.currentAction = 'exploring';
                        this.addThought("I'm cold and need to find somewhere warm.");
                    }
                    break;
            case 'consume_food':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'consuming';
                this.consumeFromInventoryAI('food', mapGenerator);
                break;
            case 'consume_water':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'consuming';
                this.consumeFromInventoryAI('water', mapGenerator);
                break;
            case 'experiment':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'experimenting';
                await this.aiPoweredExperiment(mapGenerator);
                break;
            case 'build_structure':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'building';
                await this.aiPoweredBuilding(mapGenerator);
                break;
            case 'craft_tool':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'crafting';
                await this.aiPoweredCrafting(mapGenerator);
                break;
            case 'socialize':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'socializing';
                this.socializeWithNearbyNPCs(mapGenerator);
                break;
            case 'trade':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'trading';
                await this.attemptTrade(mapGenerator);
                break;
            case 'converse':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'conversing';
                await this.initiateConversation(mapGenerator);
                break;
            case 'group_discussion':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'discussing';
                await this.initiateGroupDiscussionAction(mapGenerator);
                break;
            case 'seek_materials':
                console.log(`[DEBUG] ${this.name} executing seek_materials case`);
                this.clearIdleTimeout();
                this.currentAction = 'seeking_materials';
                // Find nearest forest or mountain for materials
                const materialForestLocation = this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
                const materialMountainLocation = this.findNearestTerrain(mapGenerator.TERRAIN.MOUNTAIN, mapGenerator);
                
                if (materialForestLocation && (!materialMountainLocation || 
                    this.getDistance(this.x, this.y, materialForestLocation.x, materialForestLocation.y) < 
                    this.getDistance(this.x, this.y, materialMountainLocation.x, materialMountainLocation.y))) {
                    this.targetX = materialForestLocation.x;
                    this.targetY = materialForestLocation.y;
                    console.log(`[DEBUG] ${this.name} targeting forest for materials at (${this.targetX}, ${this.targetY})`);
                } else if (materialMountainLocation) {
                    this.targetX = materialMountainLocation.x;
                    this.targetY = materialMountainLocation.y;
                    console.log(`[DEBUG] ${this.name} targeting mountain for materials at (${this.targetX}, ${this.targetY})`);
                } else {
                    this.currentAction = 'exploring';
                    console.log(`[DEBUG] ${this.name} no material sources found, exploring instead`);
                }
                break;
            case 'gather_wood':
                console.log(`[DEBUG] ${this.name} executing gather_wood case`);
                this.clearIdleTimeout();
                this.currentAction = 'seeking_materials';
                const woodLocation = this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
                if (woodLocation) {
                    this.targetX = woodLocation.x;
                    this.targetY = woodLocation.y;
                    console.log(`[DEBUG] ${this.name} targeting forest for wood at (${this.targetX}, ${this.targetY})`);
                } else {
                    this.currentAction = 'exploring';
                    console.log(`[DEBUG] ${this.name} no forests found for wood gathering`);
                }
                break;
            case 'gather_stone':
                console.log(`[DEBUG] ${this.name} executing gather_stone case`);
                this.clearIdleTimeout();
                this.currentAction = 'seeking_materials';
                const stoneLocation = this.findNearestTerrain(mapGenerator.TERRAIN.MOUNTAIN, mapGenerator);
                if (stoneLocation) {
                    this.targetX = stoneLocation.x;
                    this.targetY = stoneLocation.y;
                    console.log(`[DEBUG] ${this.name} targeting mountain for stone at (${this.targetX}, ${this.targetY})`);
                } else {
                    this.currentAction = 'exploring';
                    console.log(`[DEBUG] ${this.name} no mountains found for stone gathering`);
                }
                break;
            case 'explore':
                console.log(`[DEBUG] ${this.name} executing explore case`);
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                // Purposeful exploration with specific goals
                const explorationGoal = this.determineExplorationGoal(mapGenerator);
                this.currentAction = `exploring for ${explorationGoal.purpose}`;
                console.log(`[DEBUG] ${this.name} exploration goal: ${explorationGoal.purpose}`);
                
                // Set target based on exploration goal
                if (explorationGoal.target) {
                    this.targetX = explorationGoal.target.x;
                    this.targetY = explorationGoal.target.y;
                    this.explorationGoal = explorationGoal; // Track goal for completion
                    console.log(`[DEBUG] ${this.name} set purposeful exploration target: (${this.targetX}, ${this.targetY})`);
                } else {
                    // Fallback to systematic area mapping
                    this.setSystematicExplorationTarget(mapGenerator);
                }
                break;
            case 'investigate':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'investigating';
                this.investigateArea(mapGenerator);
                break;
            case 'organize_inventory':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'organizing';
                this.organizeAndThink();
                break;
            case 'rest':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'resting';
                this.rest();
                break;
            case 'share_knowledge':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'teaching';
                await this.shareKnowledgeWithCommunity(mapGenerator);
                break;
            case 'evaluate_trade_opportunities':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'evaluating';
                await this.evaluateTradeOpportunities(mapGenerator);
                break;
            case 'experiment_with_plants':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'experimenting';
                await this.experimentWithPlants(mapGenerator);
                break;
            case 'tend_crops':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'farming';
                await this.tendCrops(mapGenerator);
                break;
            case 'plant_seeds':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'planting';
                await this.plantSeeds(mapGenerator);
                break;
            case 'harvest_crops':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'harvesting';
                await this.harvestCrops(mapGenerator);
                break;
            
            // Advanced civilization-building actions
            case 'establish_workshop':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'establishing workshop';
                await this.establishWorkshop(mapGenerator);
                break;
            case 'build_storage_facility':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'building storage';
                await this.buildStorageFacility(mapGenerator);
                break;
            case 'create_tool_cache':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'creating tool cache';
                await this.createToolCache(mapGenerator);
                break;
            case 'innovate_new_technique':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'innovating';
                await this.innovateNewTechnique(mapGenerator);
                break;
            case 'combine_knowledge':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'combining knowledge';
                await this.combineKnowledge(mapGenerator);
                break;
            case 'plan_settlement_expansion':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'planning settlement';
                await this.planSettlementExpansion(mapGenerator);
                break;
            case 'establish_territory':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'establishing territory';
                await this.establishTerritory(mapGenerator);
                break;
            case 'establish_traditions':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'establishing traditions';
                await this.establishTraditions(mapGenerator);
                break;
            case 'create_cultural_practices':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'creating culture';
                await this.createCulturalPractices(mapGenerator);
                break;
            case 'plan_for_future':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'planning future';
                await this.planForFuture(mapGenerator);
                break;
            case 'stockpile_resources':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'stockpiling';
                await this.stockpileResources(mapGenerator);
                break;
            case 'prepare_for_winter':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'preparing for winter';
                await this.prepareForWinter(mapGenerator);
                break;
            case 'mentor_newcomer':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'mentoring';
                await this.mentorNewcomer(mapGenerator);
                break;
            case 'establish_apprenticeship':
                this.clearIdleTimeout(); // Clear idle timeout when changing action
                this.currentAction = 'establishing apprenticeship';
                await this.establishApprenticeship(mapGenerator);
                break;
            
            // PROGRESSION ACTIONS
            case 'conduct_experiment':
            case 'try_new_combination':
            case 'test_hypothesis':
                this.clearIdleTimeout();
                this.currentAction = 'experimenting';
                await this.conductAdvancedExperiment(mapGenerator);
                this.experiencePoints += 10;
                this.experimentCount++;
                break;
                
            case 'study_environment':
            case 'observe_patterns':
            case 'record_observations':
                this.clearIdleTimeout();
                this.currentAction = 'learning';
                await this.studyEnvironment(mapGenerator);
                this.experiencePoints += 5;
                break;
                
            case 'gather_surplus_resources':
            case 'build_storage':
            case 'plan_resource_needs':
                this.clearIdleTimeout();
                this.currentAction = 'stockpiling';
                await this.advancedResourceGathering(mapGenerator);
                this.experiencePoints += 3;
                break;
                
            case 'invent_new_tool':
            case 'improve_existing_item':
            case 'creative_crafting':
                this.clearIdleTimeout();
                this.currentAction = 'innovating';
                await this.advancedCrafting(mapGenerator);
                this.experiencePoints += 15;
                break;
                
            case 'mentor_others':
            case 'organize_community':
            case 'lead_project':
                this.clearIdleTimeout();
                this.currentAction = 'leading';
                await this.socialLeadership(mapGenerator);
                this.experiencePoints += 8;
                break;
            
            case 'idle':
                this.clearIdleTimeout();
                this.currentAction = 'idle';
                // Don't trigger decision for legitimate idle - just rest
                break;
                
                default:
                    this.clearIdleTimeout(); // Clear idle timeout when changing action
                    this.currentAction = 'idle';
                    this.addThought("I'll rest for a moment and observe my surroundings.");
                    this.triggerDecision('unknown_action');
            }
        } catch (error) {
            console.error(`[AI] Error executing action ${action} for ${this.name}:`, error);
            this.clearIdleTimeout(); // Clear idle timeout when changing action
            this.currentAction = 'idle';
            this.triggerDecision('action_error');
        }
    }

    // PROGRESSION ACTION IMPLEMENTATIONS
    async conductAdvancedExperiment(mapGenerator) {
        // Try combining random items from inventory in creative ways
        if (this.inventory.length >= 2) {
            const item1 = this.inventory[Math.floor(Math.random() * this.inventory.length)];
            const item2 = this.inventory[Math.floor(Math.random() * this.inventory.length)];
            
            if (item1 !== item2) {
                this.addThought(`Let me try combining ${item1.type} with ${item2.type} to see what happens...`);
                
                // Add to memory and knowledge
                this.memory.episodic.push({
                    action: 'experimented',
                    items: [item1.type, item2.type],
                    day: mapGenerator.currentDay,
                    result: 'learning'
                });
                
                this.knowledge.experiments.add(`${item1.type}+${item2.type}`);
            }
        }
    }
    
    async studyEnvironment(mapGenerator) {
        this.addThought("Let me carefully observe my surroundings and look for patterns...");
        
        // Study nearby terrain and resources
        const observations = [];
        for (let dx = -3; dx <= 3; dx++) {
            for (let dy = -3; dy <= 3; dy++) {
                const x = this.x + dx;
                const y = this.y + dy;
                if (x >= 0 && x < mapGenerator.mapSize && y >= 0 && y < mapGenerator.mapSize) {
                    const terrain = mapGenerator.map[y][x];
                    const resource = mapGenerator.resources[y] && mapGenerator.resources[y][x];
                    if (resource) {
                        observations.push(`${resource.type} found near ${terrain}`);
                    }
                }
            }
        }
        
        // Add learning to knowledge
        this.knowledge.techniques.add('environmental_observation');
        if (observations.length > 0) {
            this.addThought(`I've noticed: ${observations[0]}`);
        }
    }
    
    async advancedResourceGathering(mapGenerator) {
        this.addThought("I should gather extra resources for future needs...");
        
        // Look for multiple types of resources systematically
        const resourceTypes = ['berries', 'herbs', 'wood', 'stone', 'clay'];
        for (const resourceType of resourceTypes) {
            if (this.inventory.filter(i => i.type === resourceType).length < 3) {
                const location = this.findNearestResource(resourceType, mapGenerator);
                if (location) {
                    this.targetX = location.x;
                    this.targetY = location.y;
                    return; // Focus on one resource at a time
                }
            }
        }
    }
    
    async advancedCrafting(mapGenerator) {
        this.addThought("I feel inspired to create something new and useful...");
        
        // Try to craft something innovative
        if (this.inventory.length >= 2) {
            const materials = this.inventory.slice(0, 2);
            const newItem = {
                type: `crafted_${materials[0].type}_${materials[1].type}`,
                quantity: 1,
                quality: Math.floor(Math.random() * 100) + this.attributes.creativity
            };
            
            // Remove used materials
            this.inventory = this.inventory.filter(item => !materials.includes(item));
            this.inventory.push(newItem);
            
            // Record the creation
            this.memory.episodic.push({
                action: 'crafted',
                item: newItem,
                day: mapGenerator.currentDay
            });
            
            this.addThought(`I've created a ${newItem.type}! This could be useful.`);
        }
    }
    
    async socialLeadership(mapGenerator) {
        this.addThought("I should help organize our community and share my knowledge...");
        
        // Find nearby NPCs to mentor or organize
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && npc.health > 0 && 
            Math.abs(npc.x - this.x) <= 5 && Math.abs(npc.y - this.y) <= 5
        );
        
        if (nearbyNPCs.length > 0) {
            const target = nearbyNPCs[0];
            // Improve social connections
            this.socialSystems.connections.set(target.name, 
                Math.min(100, (this.socialSystems.connections.get(target.name) || 0) + 10)
            );
            
            // Share knowledge
            if (this.knowledge.techniques.size > 0) {
                const technique = Array.from(this.knowledge.techniques)[0];
                target.knowledge.techniques.add(technique);
                this.addThought(`I shared my knowledge of ${technique} with ${target.name}.`);
            }
        }
    }

    // AI-specific action implementations

    investigateArea(mapGenerator) {
        // Look for interesting things nearby and actually gather them
        for (let dx = -2; dx <= 2; dx++) {
            for (let dy = -2; dy <= 2; dy++) {
                const x = this.x + dx;
                const y = this.y + dy;
                if (x >= 0 && x < mapGenerator.mapSize && y >= 0 && y < mapGenerator.mapSize) {
                    const resource = mapGenerator.resources[y] && mapGenerator.resources[y][x];
                    if (resource && resource.quantity > 0) {
                        // Move to the resource and gather it
                        this.moveTowards(x, y, mapGenerator);
                        this.addThought(`Investigating ${resource.type}... let me gather some.`);
                        
                        // Add to knowledge and gather the resource
                        this.learnAboutResource(resource.type);
                        this.inventory.push({ type: resource.type, source: 'investigated' });
                        resource.quantity = Math.max(0, resource.quantity - 1);
                        this.experiencePoints += 5;
                        
                        // Investigation in progress - will complete when movement finishes
                        // Don't set to idle immediately
                        return;
                    }
                }
            }
        }
        // If nothing interesting found, just complete the investigation
        this.addThought("I've investigated this area thoroughly but found nothing new.");
        this.currentAction = 'idle';
        this.triggerDecision('finished_investigating');
    }

    socializeWithNearbyNPCs(mapGenerator) {
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            npc !== this && Math.abs(npc.x - this.x) <= 2 && Math.abs(npc.y - this.y) <= 2
        );
        
        if (nearbyNPCs.length > 0) {
            const targetNPC = nearbyNPCs[0];
            this.moveTowards(targetNPC.x, targetNPC.y, mapGenerator);
            
            // Generate AI-powered social interaction
            if (window.AIService && Math.random() < 0.3) {
                this.generateAISocialInteraction(targetNPC, mapGenerator);
            } else {
                this.addThought(`I should talk to ${targetNPC.name}.`);
            }
        }
    }

    async generateAISocialInteraction(targetNPC, mapGenerator) {
        try {
            const socialThought = await window.AIService.generateThought(
                this,
                `You meet ${targetNPC.name}. Based on your personality, what would you say or think about this encounter?`
            );
            this.addThought(socialThought);
            
            // Occasionally log interesting social interactions
            if (Math.random() < 0.2) {
                mapGenerator.logEvent(
                    `${this.name} approaches ${targetNPC.name}: "${socialThought}"`,
                    'social',
                    this
                );
            }
        } catch (error) {
            this.addThought(`I should get to know ${targetNPC.name} better.`);
        }
    }

    // AI-controlled consumption from inventory
    consumeFromInventoryAI(type, mapGenerator) {
        if (type === 'food') {
            const foodItems = this.inventory.filter(item => 
                item.type === 'berries' || item.type === 'herbs' || item.type === 'meat'
            );
            
            if (foodItems.length > 0) {
                const foodItem = foodItems[0];
                mapGenerator.consumeFromInventory(this, foodItem, 'food');
                console.log(`[AI] ${this.name} consumed ${foodItem.type} from inventory`);
            } else {
                this.addThought("I thought I had food, but I don't see any in my belongings...");
            }
        } else if (type === 'water') {
            const waterItems = this.inventory.filter(item => item.type === 'water');
            
            if (waterItems.length > 0) {
                const waterItem = waterItems[0];
                mapGenerator.consumeFromInventory(this, waterItem, 'water');
                console.log(`[AI] ${this.name} consumed water from inventory`);
            } else {
                this.addThought("I thought I had water, but I can't find any...");
            }
        }
    }

    // AI-powered building system
    async aiPoweredBuilding(mapGenerator) {
        if (this.inventory.length < 3) {
            this.addThought("I don't have enough materials to build anything meaningful...");
            return;
        }

        try {
            const buildingIdea = await window.AIService.generateThought(
                this,
                `You want to build something with your materials: ${this.inventory.map(i => i.type).join(', ')}. What type of structure would be most useful for your survival needs? Consider shelter, warmth, storage, or defense.`
            );
            this.addThought(buildingIdea);

            // Let AI choose materials and building type
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. You're going to build something. Choose which materials to use and what to build.`
                },
                {
                    role: "user",
                    content: `Your materials: ${this.inventory.map((item, i) => `${i}: ${item.type}`).join(', ')}
                    
                    Your building idea: ${buildingIdea}
                    
                    Choose 2-4 materials (by number) and describe what you want to build. Format: "Materials: 0,1,2 - Building: Simple shelter for warmth"`
                }
            ];

            const buildingPlan = await window.AIService.makeRequest(messages, 0.7, 100);
            this.performAIBuilding(buildingPlan, mapGenerator);

        } catch (error) {
            console.log(`[AI] Building failed for ${this.name}:`, error);
            this.addThought("I tried to plan something to build, but I'm having trouble focusing...");
        }
    }

    // AI-powered crafting system
    async aiPoweredCrafting(mapGenerator) {
        if (this.inventory.length < 2) {
            this.addThought("I need more materials to craft anything useful...");
            return;
        }

        // Use the organic experimentation system for crafting
        console.log(`[ORGANIC CRAFTING] ${this.name} starting organic crafting process...`);
        
        // Pick two materials to experiment with
        const availableMaterials = this.inventory.filter(item => item.type !== 'tool');
        if (availableMaterials.length < 2) {
            this.addThought("I need more raw materials to experiment with...");
            return;
        }

        const material1 = availableMaterials[Math.floor(Math.random() * availableMaterials.length)];
        const remainingMaterials = availableMaterials.filter(item => item !== material1);
        const material2 = remainingMaterials[Math.floor(Math.random() * remainingMaterials.length)];
        
        console.log(`[ORGANIC CRAFTING] ${this.name} experimenting with ${material1.type} + ${material2.type}`);

        try {
            // Use the same organic experimentation system
            const result = await this.calculateExperimentResult(material1, material2, mapGenerator);
            
            if (result.success) {
                this.handleSuccessfulExperiment(material1, material2, result, mapGenerator);
            } else {
                this.handleFailedExperiment(material1, material2, result, mapGenerator);
            }
            
        } catch (error) {
            console.log(`[ORGANIC CRAFTING] Failed for ${this.name}:`, error);
            this.addThought("My crafting experiment didn't go as planned...");
        }
    }

    // Execute AI building plan
    performAIBuilding(plan, mapGenerator) {
        // Parse the AI's building plan
        const materialMatch = plan.match(/Materials:\s*([0-9,\s]+)/i);
        const buildingMatch = plan.match(/Building:\s*(.+)/i);
        
        if (materialMatch && buildingMatch) {
            const materialIndices = materialMatch[1].split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
            const buildingDescription = buildingMatch[1].trim();
            
            // Use materials
            const usedMaterials = [];
            materialIndices.forEach(index => {
                if (this.inventory[index]) {
                    usedMaterials.push(this.inventory[index]);
                }
            });
            
            if (usedMaterials.length >= 2) {
                // Calculate success based on intelligence and dexterity
                const successChance = (this.attributes.intelligence + this.attributes.dexterity) / 200;
                const success = Math.random() < successChance;
                
                if (success) {
                    this.addThought(`I successfully built ${buildingDescription}! This should help me survive.`);
                    
                    // Remove used materials
                    materialIndices.sort((a, b) => b - a).forEach(index => {
                        if (this.inventory[index]) {
                            this.inventory.splice(index, 1);
                        }
                    });
                    
                    // Add building benefits based on type
                    if (buildingDescription.toLowerCase().includes('shelter')) {
                        this.needs.shelter = Math.min(100, this.needs.shelter + 40);
                        this.needs.warmth = Math.min(100, this.needs.warmth + 30);
                    }
                    
                    mapGenerator.logEvent(
                        `🏗️ ${this.name} built: ${buildingDescription}`,
                        'innovation',
                        this,
                        true
                    );
                } else {
                    this.addThought(`My attempt to build ${buildingDescription} didn't work out... I'll try again later.`);
                }
            }
        } else {
            this.addThought("I had an idea for building something, but I'm not sure what materials to use...");
        }
    }

    // REMOVED: performAICrafting function - Now using organic experimentation system for all crafting
    
    updateNeeds(mapGenerator = null) {
        // Track previous needs for thought generation
        const prevHunger = this.needs.hunger;
        const prevThirst = this.needs.thirst;
        
        // Needs gradually decrease over time (getting more urgent) - MUCH slower rate
        this.needs.hunger = Math.max(0, this.needs.hunger - Math.random() * 0.8); // Moderate degradation
        this.needs.thirst = Math.max(0, this.needs.thirst - Math.random() * 1.2); // Thirst degrades faster
        
        // Generate AI thoughts when crossing need thresholds
        if (prevHunger >= 60 && this.needs.hunger < 60) {
            this.addThought("I'm starting to feel hungry. I should look for food soon.");
        }
        if (prevHunger >= 40 && this.needs.hunger < 40) {
            this.addThought("I'm getting really hungry now. I need to find food urgently!");
        }
        if (prevThirst >= 60 && this.needs.thirst < 60) {
            this.addThought("I'm starting to feel thirsty. I should find water soon.");
        }
        if (prevThirst >= 40 && this.needs.thirst < 40) {
            this.addThought("I'm getting really thirsty! I need to find water right now!");
        }
        this.needs.shelter = Math.max(0, this.needs.shelter - Math.random() * 0.005); // Was 0.5, now 0.005 (100x slower)
        this.needs.warmth = Math.max(0, this.needs.warmth - Math.random() * 0.01); // Was 1, now 0.01 (100x slower)
        this.needs.safety = Math.max(0, this.needs.safety - Math.random() * 0.003); // Was 0.3, now 0.003 (100x slower)
        
        // Energy decreases with activity - slower rate
        if (this.currentAction !== 'idle' && this.currentAction !== 'resting') {
            this.energy = Math.max(0, this.energy - Math.random() * 0.02); // Was 2, now 0.02 (100x slower)
        }
        
        // Health affected by unmet critical needs
        const previousHealth = this.health;
        if (this.needs.hunger < 10) this.health = Math.max(0, this.health - 1);
        if (this.needs.thirst < 5) this.health = Math.max(0, this.health - 2);
        
        // Log critical health events
        if (mapGenerator && this.health < previousHealth && this.health < 30) {
            mapGenerator.logEvent(
                `${this.name} is in critical condition (Health: ${Math.round(this.health)})`,
                'survival',
                this
            );
        }
        
        // Check for death
        if (this.health <= 0) {
            this.handleDeath(mapGenerator);
        }
    }
    
    handleDeath(mapGenerator) {
        this.currentAction = 'dead';
        this.addThought("I... I can't go on...");
        
        if (mapGenerator) {
            mapGenerator.logEvent(
                `${this.name} has died after ${this.daysSurvived} days of survival`,
                'death',
                this
            );
        }
    }
    
    handleCriticalNeed(needType, mapGenerator) {
        switch (needType) {
            case 'hunger':
                this.desperatelySeekFood(mapGenerator);
                break;
            case 'thirst':
                this.desperatelySeekWater(mapGenerator);
                break;
            case 'shelter':
                // Handle shelter need directly - legacy seekShelter method removed
                this.addThought("I need to find somewhere safe to take shelter!");
                
                // Look for caves first (best shelter)
                const caveLocation = this.findNearestTerrain(mapGenerator.TERRAIN.CAVE, mapGenerator);
                if (caveLocation) {
                    this.addThought("A cave! Perfect shelter from the elements.");
                    this.moveTowards(caveLocation.x, caveLocation.y, mapGenerator);
                    this.currentAction = 'seeking_shelter';
                } else {
                    // Look for forest areas (some shelter)
                    const forestLocation = this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
                    if (forestLocation) {
                        // No hardcoded thoughts - AI already provided reasoning
                        this.moveTowards(forestLocation.x, forestLocation.y, mapGenerator);
                        this.currentAction = 'seeking_shelter';
                    } else {
                        // Look for mountain areas (basic shelter)
                        const mountainLocation = this.findNearestTerrain(mapGenerator.TERRAIN.MOUNTAIN, mapGenerator);
                        if (mountainLocation) {
                            // No hardcoded thoughts - AI already provided reasoning
                            this.moveTowards(mountainLocation.x, mountainLocation.y, mapGenerator);
                            this.currentAction = 'seeking_shelter';
                        } else {
                            this.moveRandomly(mapGenerator);
                            this.currentAction = 'desperate_search';
                        }
                    }
                }
                break;
            case 'warmth':
                this.seekWarmth(mapGenerator);
                break;
            case 'safety':
                this.seekSafety(mapGenerator);
                break;
        }
    }
    
    handleHighNeed(needType, mapGenerator) {
        // Similar to critical but less desperate, more methodical
        switch (needType) {
            case 'hunger':
                this.lookForFood(mapGenerator);
                break;
            case 'thirst':
                this.lookForWater(mapGenerator);
                break;
            default:
                this.handleCriticalNeed(needType, mapGenerator);
        }
    }
    
    handleNormalActivity(mapGenerator) {
        // When not in survival mode, NPCs can think, plan, socialize
        const activities = ['explore', 'experiment', 'rest', 'socialize', 'organize_inventory'];
        const activity = activities[Math.floor(Math.random() * activities.length)];
        
        switch (activity) {
            case 'explore':
                this.exploreArea(mapGenerator);
                break;
            case 'experiment':
                this.experimentWithItems(mapGenerator);
                break;
            case 'rest':
                this.rest();
                break;
            case 'socialize':
                this.attemptSocialize(mapGenerator);
                break;
            case 'organize_inventory':
                this.organizeAndThink();
                break;
        }
    }
    
    // Desperate survival behaviors
    desperatelySeekFood(mapGenerator) {
        this.addThought("I'm starving! I need to find anything edible right now!");
        
        // Look for berries first (safest known food)
        const berryLocation = this.findNearestResource('berries', mapGenerator);
        if (berryLocation) {
            this.moveTowards(berryLocation.x, berryLocation.y, mapGenerator);
            this.currentAction = 'seeking_food';
            return;
        }
        
        // Try herbs (might be risky but desperate)
        const herbLocation = this.findNearestResource('herbs', mapGenerator);
        if (herbLocation) {
            this.addThought("Maybe these plants are edible? I have no choice...");
            this.moveTowards(herbLocation.x, herbLocation.y, mapGenerator);
            this.currentAction = 'desperate_foraging';
            return;
        }
        
        // Move randomly to find something, anything
        this.moveRandomly(mapGenerator);
        this.currentAction = 'desperate_search';
    }
    
    desperatelySeekWater(mapGenerator) {
        this.addThought("I'm dying of thirst! I need water now!");
        
        const waterLocation = this.findNearestResource('water', mapGenerator);
        if (waterLocation) {
            this.moveTowards(waterLocation.x, waterLocation.y, mapGenerator);
            this.currentAction = 'seeking_water';
        } else {
            // Look for any water terrain
            const waterTile = this.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator);
            if (waterTile) {
                this.moveTowards(waterTile.x, waterTile.y, mapGenerator);
                this.currentAction = 'seeking_water';
            } else {
                // EMERGENCY: Create water nearby if none exists
                console.log(`[EMERGENCY] ${this.name} - No water found! Creating emergency water.`);
                const emergencyX = Math.max(1, Math.min(mapGenerator.mapSize-2, this.x + Math.floor(Math.random() * 6) - 3));
                const emergencyY = Math.max(1, Math.min(mapGenerator.mapSize-2, this.y + Math.floor(Math.random() * 6) - 3));
                
                // Create water resource
                mapGenerator.addResource(emergencyX, emergencyY, 'water');
                
                this.moveTowards(emergencyX, emergencyY, mapGenerator);
                this.currentAction = 'seeking_water';
                this.addThought("I need to find that water source I remember seeing nearby!");
            }
        }
    }
    
    // Learning and experimentation
    exploreAndExperiment(mapGenerator) {
        this.addThought("I have some time to think and explore. Maybe I can discover something useful?");
        
        // Look for items to experiment with
        if (this.inventory.length >= 2) {
            this.experimentWithCombinations(mapGenerator);
        } else {
            // Explore to find more items
            this.exploreArea(mapGenerator);
        }
    }
    
    experimentWithCombinations(mapGenerator = null) {
        if (this.inventory.length < 2) return;
        
        // Try combining items - prioritize promising combinations
        let item1, item2;
        
        // Check if we have any promising combinations to retry
        if (this.knowledge.promissingCombinations && this.knowledge.promissingCombinations.size > 0) {
            const promisingCombos = Array.from(this.knowledge.promissingCombinations);
            for (const combo of promisingCombos) {
                const [type1, type2] = combo.split('+');
                const hasItem1 = this.inventory.find(item => item.type === type1);
                const hasItem2 = this.inventory.find(item => item.type === type2);
                
                if (hasItem1 && hasItem2 && Math.random() < 0.7) { // 70% chance to prioritize
                    item1 = hasItem1;
                    item2 = hasItem2;
                    this.addThought(`I should retry that promising combination with ${type1} and ${type2}!`);
                    break;
                }
            }
        }
        
        // If no promising combination available, try random items
        if (!item1 || !item2) {
            item1 = this.inventory[Math.floor(Math.random() * this.inventory.length)];
            item2 = this.inventory[Math.floor(Math.random() * this.inventory.length)];
        }
        
        if (item1 === item2) return;
        
        const combination = `${item1.type}+${item2.type}`;
        
        // Check if we've already tried this exact combination and learned from failure
        if (this.knowledge.experiments.has(combination)) {
            const lastAttempt = this.knowledge.experiments.get(combination);
            
            // Check failure insights before retrying
            if (this.knowledge.failureInsights && this.knowledge.failureInsights.has(combination)) {
                const failureInsight = this.knowledge.failureInsights.get(combination);
                
                // Don't retry incompatible materials unless we've gained significant experience
                if (failureInsight.failureType === 'incompatible_materials') {
                    const materialExp1 = this.knowledge.materialExperience.get(item1.type) || 0;
                    const materialExp2 = this.knowledge.materialExperience.get(item2.type) || 0;
                    if (materialExp1 + materialExp2 < failureInsight.attempts * 3) {
                        this.addThought(`I remember ${item1.type} and ${item2.type} don't work together.`);
                        return;
                    }
                }
                
                // Prioritize promising combinations (partial successes)
                if (failureInsight.failureType === 'partial_success') {
                    this.addThought(`I almost had it with ${item1.type} and ${item2.type}. Let me try again!`);
                    // Continue with experiment
                } else if (Date.now() - lastAttempt.time < 30000) { // 30 seconds
                    this.addThought(`I already tried ${item1.type} with ${item2.type} recently.`);
                    return;
                }
            } else if (Date.now() - lastAttempt.time < 30000) { // 30 seconds
                this.addThought(`I already tried ${item1.type} with ${item2.type} recently.`);
                return;
            }
        }
        
        this.addThought(`Let me try combining ${item1.type} with ${item2.type}...`);
        this.experimentCount++;
        
        // Record the experiment attempt
        this.knowledge.experiments.set(combination, {
            time: Date.now(),
            attempts: (this.knowledge.experiments.get(combination)?.attempts || 0) + 1,
            npcAttributes: {
                intelligence: this.attributes.intelligence,
                creativity: this.attributes.creativity,
                dexterity: this.attributes.dexterity
            }
        });
        
        // TRUE AI: Calculate result based on material properties, NOT pre-programmed recipes
        const result = this.calculateExperimentResult(item1, item2, mapGenerator);
        
        if (result.success) {
            this.handleSuccessfulExperiment(item1, item2, result, mapGenerator);
        } else {
            this.handleFailedExperiment(item1, item2, result, mapGenerator);
            
            // Log failed experiments occasionally
            if (mapGenerator && Math.random() < 0.3) {
                mapGenerator.logEvent(
                    `${this.name} tried combining ${item1.type} and ${item2.type} but it didn't work`,
                    'discovery',
                    this
                );
            }
        }
    }

    // ORGANIC EXPERIMENTATION: AI creates tools based on necessity using real material properties
    async calculateExperimentResult(item1, item2, mapGenerator) {
        // Determine current urgent need to guide experimentation
        const currentNeed = this.determineCurrentNeed();
        
        // Get real material properties (physics) but let AI decide how to use them
        const props1 = this.getResourceProperties(item1.type);
        const props2 = this.getResourceProperties(item2.type);
        
        // Calculate success chance based on NPC attributes and experience (no pre-programmed compatibility)
        let successChance = 0.15; // Base 15%
        
        // Intelligence increases understanding of materials
        successChance += (this.attributes.intelligence / 100) * 0.2;
        
        // Creativity helps with novel combinations  
        successChance += (this.attributes.creativity / 100) * 0.15;
        
        // Dexterity helps with physical manipulation
        successChance += (this.attributes.dexterity / 100) * 0.1;
        
        // Experience with these materials helps
        const exp1 = this.knowledge.materialExperience.get(item1.type) || 0;
        const exp2 = this.knowledge.materialExperience.get(item2.type) || 0;
        successChance += (exp1 + exp2) * 0.02;
        
        // Retry attempts have slightly better chance (learning)
        const attempts = this.knowledge.experiments.get(`${item1.type}+${item2.type}`)?.attempts || 1;
        successChance += Math.min(attempts - 1, 3) * 0.05;
        
        const success = Math.random() < successChance;
        
        if (success) {
            // AI creates tool based on discovered properties and current need
            const aiTool = await this.generateAITool(this, item1.type, item2.type, props1, props2, currentNeed);
            
            return {
                success: true,
                toolName: aiTool.name,
                toolFunction: aiTool.function,
                reasoning: aiTool.reasoning,
                effectiveness: Math.floor(Math.random() * 30) + Math.floor(successChance * 100),
                properties: this.combineProperties(props1, props2)
            };
        } else {
            return {
                success: false,
                toolName: null,
                toolFunction: null,
                reasoning: 'The combination didn\'t work as expected',
                effectiveness: 0,
                properties: null
            };
        }
    }

    // Determine what the NPC currently needs most urgently for contextual tool creation
    determineCurrentNeed() {
        if (this.needs.thirst < 30) return 'find and obtain water';
        if (this.needs.hunger < 30) return 'find and prepare food';
        if (this.needs.shelter < 40) return 'create protection from elements';
        if (this.needs.warmth < 40) return 'generate heat and warmth';
        if (this.health < 50) return 'heal and recover health';
        if (this.inventory.length > 8) return 'organize and store items better';
        
        // General survival needs
        const generalNeeds = [
            'gather resources more efficiently',
            'process materials better',
            'protect myself from danger',
            'improve my living conditions',
            'work with materials more effectively'
        ];
        
        return generalNeeds[Math.floor(Math.random() * generalNeeds.length)];
    }

    // REMOVED: calculateMaterialCompatibility function - No pre-programmed knowledge about what materials work together
    // NPCs must discover compatibility through experimentation and AI reasoning

    // Handle successful experiments with AI reasoning
    handleSuccessfulExperiment(item1, item2, result, mapGenerator) {
        // Use AI reasoning if available, otherwise fallback
        const reasoning = result.reasoning || result.toolFunction;
        this.addThought(`Eureka! I created ${result.toolName}! ${reasoning}!`);
        
        // Create the new tool with AI-generated properties
        const newTool = {
            name: result.toolName,
            type: 'tool',
            function: result.toolFunction,
            reasoning: reasoning,
            components: [item1.type, item2.type],
            effectiveness: result.effectiveness,
            properties: result.properties,
            discoveredBy: this.name,
            discoveryTime: Date.now(),
            organicDiscovery: true  // Mark as AI-discovered
        };
        
        // Add to knowledge and inventory
        this.knowledge.techniques.set(result.toolName, newTool);
        this.inventory.push(newTool);
        this.experiencePoints += 15;
        
        // LOG SUCCESSFUL INVENTION TO EVENT SYSTEM
        if (mapGenerator) {
            mapGenerator.logEvent(
                `🧪 ${this.name} invented ${result.toolName}! Combined ${item1.type} + ${item2.type}. "${reasoning}"`,
                'invention',
                this,
                true // Highlight successful inventions
            );
        }
        
        // Update material experience
        this.knowledge.materialExperience.set(item1.type, (this.knowledge.materialExperience.get(item1.type) || 0) + 1);
        this.knowledge.materialExperience.set(item2.type, (this.knowledge.materialExperience.get(item2.type) || 0) + 1);
        
        // Major reputation boost for successful innovation
        this.updateReputation('innovative_success', true, 'major');
        
        // Record innovation for consequences tracking
        this.consequences.innovations.push({
            name: result.toolName,
            components: [item1.type, item2.type],
            timestamp: Date.now(),
            effectiveness: result.effectiveness,
            discoveredBy: this.name,
            aiGenerated: true
        });
        
        // Record consequential action with major impact
        const nearbyNPCs = mapGenerator ? mapGenerator.npcs.filter(npc => 
            npc !== this && Math.abs(npc.x - this.x) <= 5 && Math.abs(npc.y - this.y) <= 5
        ) : [];
        
        this.recordConsequentialAction('innovative success', 
            `invented ${result.toolName} by combining ${item1.type} and ${item2.type}`, 
            'major', nearbyNPCs);
        
        // Propagate the innovation through cultural knowledge transfer
        if (mapGenerator) {
            const adoptionRate = this.propagateCulturalKnowledge({
                type: 'innovation',
                content: newTool
            }, mapGenerator);
            
            if (adoptionRate > 0) {
                mapGenerator.logEvent(
                    `🌍 ${this.name}'s innovation (${result.toolName}) is spreading through the community`,
                    'culture',
                    this
                );
            }
        }
        
        // Remove component items
        this.inventory = this.inventory.filter(item => item !== item1 && item !== item2);
        
        // HIGHLIGHT THE ORGANIC INVENTION IN EVENT LOG!
        if (mapGenerator) {
            mapGenerator.logEvent(
                `🔥 ORGANIC INVENTION: ${this.name} invented ${result.toolName} by combining ${item1.type} and ${item2.type}! Reasoning: "${reasoning}" 🔥`,
                'innovation',
                this,
                true  // Special highlight flag
            );
        }
    }

    // Handle failed experiments with sophisticated learning mechanics
    handleFailedExperiment(item1, item2, result, mapGenerator) {
        const combination = `${item1.type}+${item2.type}`;
        const attempts = this.knowledge.experiments.get(combination)?.attempts || 1;
        
        // Different failure types with different learning outcomes
        const failureTypes = [
            {
                type: 'incompatible_materials',
                threshold: 0.2,
                message: `The ${item1.type} and ${item2.type} just don't work together.`,
                learning: { materials: 'incompatible', futureAttempts: false }
            },
            {
                type: 'technique_insufficient',
                threshold: 0.4,
                message: `I need better technique to make this work. Maybe if I try again...`,
                learning: { skill: 'technique', futureAttempts: true }
            },
            {
                type: 'partial_success',
                threshold: 0.6,
                message: `Something almost happened! I'm on the right track but missing something.`,
                learning: { insight: 'partial', futureAttempts: true }
            },
            {
                type: 'tool_needed',
                threshold: 0.8,
                message: `These materials could work but I need proper tools to combine them.`,
                learning: { requirement: 'tools', futureAttempts: true }
            },
            {
                type: 'environmental_issue',
                threshold: 1.0,
                message: `The conditions aren't right for this. Maybe at a different time or place.`,
                learning: { requirement: 'environment', futureAttempts: true }
            }
        ];
        
        // Select failure type based on NPC attributes and random factor
        const successChance = this.calculateBaseSuccessChance(item1, item2);
        const randomFactor = Math.random();
        const failureScore = (1 - successChance) + (randomFactor * 0.3);
        
        let selectedFailure = failureTypes[0];
        for (const failure of failureTypes) {
            if (failureScore <= failure.threshold) {
                selectedFailure = failure;
                break;
            }
        }
        
        this.addThought(selectedFailure.message);
        
        // Learning from failure mechanics
        this.processFailureLearning(item1, item2, selectedFailure, attempts);
        
        // Experience gain varies by failure type and attempts
        const experienceGain = this.calculateFailureExperience(selectedFailure, attempts);
        this.experiencePoints += experienceGain;
        
        // Update reputation based on failure type (some failures are seen as effort, others as incompetence)
        if (selectedFailure.type === 'partial_success' || selectedFailure.type === 'technique_insufficient') {
            this.updateReputation('experimental_effort', false, 'small');
        } else if (attempts > 3) {
            this.updateReputation('stubborn_failure', false, 'medium');
        }
        
        // Enhanced logging based on failure significance
        if (mapGenerator) {
            this.logFailureEvent(item1, item2, selectedFailure, attempts, mapGenerator);
        }
    }
    
    // Calculate base success chance for material combination
    calculateBaseSuccessChance(item1, item2) {
        const intelligence = this.attributes.intelligence / 100;
        const creativity = this.attributes.creativity / 100;
        const dexterity = this.attributes.dexterity / 100;
        const patience = this.attributes.patience / 100;
        
        // Material compatibility factor
        const materialCompatibility = this.assessMaterialCompatibility(item1, item2);
        
        // Experience bonus
        const experienceBonus = (this.knowledge.materialExperience.get(item1.type) || 0) * 0.1 +
                               (this.knowledge.materialExperience.get(item2.type) || 0) * 0.1;
        
        return Math.min(0.9, (intelligence * 0.3 + creativity * 0.4 + dexterity * 0.2 + patience * 0.1) * 
                             materialCompatibility + experienceBonus);
    }
    
    // Assess how compatible two materials are for combination
    assessMaterialCompatibility(item1, item2) {
        const compatibilityMatrix = {
            'wood_stone': 0.8,    // Good for tools
            'wood_iron': 0.9,     // Excellent for tools
            'stone_iron': 0.7,    // Possible for tools
            'wood_berries': 0.3,  // Poor compatibility
            'stone_berries': 0.2, // Very poor compatibility
            'wood_herbs': 0.4,    // Limited compatibility
            'stone_herbs': 0.2,   // Poor compatibility
            'iron_herbs': 0.1,    // Very poor compatibility
            'berries_herbs': 0.5  // Moderate (food combinations)
        };
        
        const key1 = `${item1.type}_${item2.type}`;
        const key2 = `${item2.type}_${item1.type}`;
        
        return compatibilityMatrix[key1] || compatibilityMatrix[key2] || 0.4; // Default moderate compatibility
    }
    
    // Process learning from different types of failures
    processFailureLearning(item1, item2, failureType, attempts) {
        const combination = `${item1.type}+${item2.type}`;
        
        // Record failure knowledge
        if (!this.knowledge.failureInsights) {
            this.knowledge.failureInsights = new Map();
        }
        
        this.knowledge.failureInsights.set(combination, {
            failureType: failureType.type,
            attempts: attempts,
            learning: failureType.learning,
            lastAttempt: Date.now()
        });
        
        // Update material understanding based on failure type
        const materialLearning = {
            'incompatible_materials': 0.3,
            'technique_insufficient': 0.8,
            'partial_success': 1.2,
            'tool_needed': 0.9,
            'environmental_issue': 0.6
        };
        
        const learningAmount = materialLearning[failureType.type] || 0.5;
        this.knowledge.materialExperience.set(item1.type, 
            (this.knowledge.materialExperience.get(item1.type) || 0) + learningAmount);
        this.knowledge.materialExperience.set(item2.type, 
            (this.knowledge.materialExperience.get(item2.type) || 0) + learningAmount);
        
        // For partial successes, remember this combination for future attempts
        if (failureType.type === 'partial_success') {
            if (!this.knowledge.promissingCombinations) {
                this.knowledge.promissingCombinations = new Set();
            }
            this.knowledge.promissingCombinations.add(combination);
        }
    }
    
    // Calculate experience gained from failure
    calculateFailureExperience(failureType, attempts) {
        const baseExperience = {
            'incompatible_materials': 1,
            'technique_insufficient': 2,
            'partial_success': 4,
            'tool_needed': 3,
            'environmental_issue': 2
        };
        
        const base = baseExperience[failureType.type] || 1;
        
        // Diminishing returns for repeated attempts of the same failure
        const attemptMultiplier = Math.max(0.2, 1 - (attempts - 1) * 0.2);
        
        return Math.floor(base * attemptMultiplier);
    }
    
    // Enhanced failure event logging
    logFailureEvent(item1, item2, failureType, attempts, mapGenerator) {
        const shouldLog = failureType.type === 'partial_success' || 
                         (attempts === 1 && Math.random() < 0.3) ||
                         (attempts > 2 && Math.random() < 0.6);
        
        if (shouldLog) {
            let message;
            if (failureType.type === 'partial_success') {
                message = `💡 ${this.name} almost succeeded combining ${item1.type} and ${item2.type} - breakthrough imminent!`;
            } else if (attempts > 3) {
                message = `🔄 ${this.name} keeps trying to combine ${item1.type} and ${item2.type} (attempt ${attempts})`;
            } else {
                message = `⚗️ ${this.name} experimented with ${item1.type} and ${item2.type} but learned it won't work`;
            }
            
            mapGenerator.logEvent(message, 'discovery', this);
        }
    }

    // Combine material properties for new tools
    combineProperties(props1, props2) {
        return {
            hardness: Math.floor((props1.hardness + props2.hardness) / 2),
            durability: Math.max(props1.durability, props2.durability),
            flexibility: Math.floor((props1.flexibility + props2.flexibility) / 2),
            sharpness: Math.max(props1.sharpness, props2.sharpness),
            weight: Math.floor((props1.weight + props2.weight) / 2)
        };
    }

    // AI-powered experimentation with creative thinking
    async aiPoweredExperiment(mapGenerator) {
        if (this.inventory.length < 2) {
            this.addThought("I need more materials to experiment with.");
            return;
        }
        
        // Get AI to suggest creative experiment ideas
        const availableMaterials = this.inventory.slice(0, 5); // Don't overwhelm AI with too many options
        
        try {
            const experimentIdea = await window.AIService.generateExperimentIdea(this, availableMaterials);
            this.addThought(experimentIdea);
            
            // Let AI choose which materials to combine
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}. Choose exactly 2 materials from your inventory to experiment with based on your idea.`
                },
                {
                    role: "user", 
                    content: `Your inventory: ${availableMaterials.map((item, i) => `${i}: ${item.type}`).join(', ')}
                    
                    Your experiment idea: ${experimentIdea}
                    
                    Reply with just two numbers (like "0 2") for the materials you want to combine.`
                }
            ];
            
            const choice = await window.AIService.makeRequest(messages, 0.3, 20);
            const indices = choice.match(/\d+/g);
            
            if (indices && indices.length >= 2) {
                const idx1 = parseInt(indices[0]);
                const idx2 = parseInt(indices[1]);
                
                if (idx1 < availableMaterials.length && idx2 < availableMaterials.length && idx1 !== idx2) {
                    const item1 = availableMaterials[idx1];
                    const item2 = availableMaterials[idx2];
                    
                    // Perform the AI-guided experiment
                    await this.performAIExperiment(item1, item2, experimentIdea, mapGenerator);
                    return;
                }
            }
        } catch (error) {
            console.log(`AI experiment failed for ${this.name}:`, error);
        }
        
        // Fallback to traditional experimentation
        this.experimentWithCombinations(mapGenerator);
    }

    // Perform experiment with AI narrative
    async performAIExperiment(item1, item2, idea, mapGenerator) {
        this.addThought(`I'm trying my idea: combining ${item1.type} with ${item2.type}...`);
        
        // Use existing experiment logic but with AI storytelling
        const combination = `${item1.type}+${item2.type}`;
        
        // Record the experiment attempt
        this.knowledge.experiments.set(combination, {
            time: Date.now(),
            attempts: (this.knowledge.experiments.get(combination)?.attempts || 0) + 1,
            idea: idea,
            npcAttributes: {
                intelligence: this.attributes.intelligence,
                creativity: this.attributes.creativity,
                dexterity: this.attributes.dexterity
            }
        });
        
        // Calculate result with slight AI creativity bonus
        const result = this.calculateExperimentResult(item1, item2, mapGenerator);
        result.successChance += 0.05; // AI guidance gives small bonus
        result.success = Math.random() < result.successChance;
        
        if (result.success) {
            // Get AI to describe the discovery
            try {
                const discoveryDescription = await window.AIService.generateThought(
                    this, 
                    `You successfully combined ${item1.type} and ${item2.type} and created something new! Describe your excitement and what you discovered.`
                );
                this.addThought(discoveryDescription);
            } catch (error) {
                this.addThought(`It worked! I created something amazing from ${item1.type} and ${item2.type}!`);
            }
            
            this.handleSuccessfulExperiment(item1, item2, result, mapGenerator);
        } else {
            // Get AI to describe the failure
            try {
                const failureDescription = await window.AIService.generateThought(
                    this,
                    `Your experiment with ${item1.type} and ${item2.type} didn't work. Describe your disappointment but determination to keep trying.`
                );
                this.addThought(failureDescription);
            } catch (error) {
                this.addThought(`That didn't work like I hoped... but I learned something.`);
            }
            
            this.handleFailedExperiment(item1, item2, result, mapGenerator);
        }
    }
    
    // REMOVED: discoverTool function - Now using organic AI experimentation system instead of hardcoded knowledge
    
    // BALANCED SYSTEM: Real material properties + AI creativity for usage
    getResourceProperties(resourceType) {
        // Basic material properties are physical facts that anyone would observe
        const properties = {
            // Basic survival resources
            wood: { hardness: 4, flexibility: 8, sharpness: 1, weight: 6, durability: 4, combustible: 9 },
            stone: { hardness: 9, flexibility: 1, sharpness: 3, weight: 8, durability: 9, combustible: 0 },
            berries: { hardness: 1, flexibility: 2, sharpness: 0, weight: 1, durability: 1, combustible: 3 },
            herbs: { hardness: 1, flexibility: 6, sharpness: 0, weight: 1, durability: 1, combustible: 7 },
            fish: { hardness: 2, flexibility: 4, sharpness: 0, weight: 3, durability: 2, combustible: 2 },
            sand: { hardness: 2, flexibility: 9, sharpness: 0, weight: 5, durability: 3, combustible: 0 },
            water: { hardness: 0, flexibility: 10, sharpness: 0, weight: 5, durability: 0, combustible: 0 },
            
            // Basic minerals
            iron: { hardness: 9, flexibility: 4, sharpness: 8, weight: 9, durability: 8, combustible: 0 },
            clay: { hardness: 3, flexibility: 9, sharpness: 0, weight: 7, durability: 6, combustible: 0 },
            flint: { hardness: 8, flexibility: 1, sharpness: 10, weight: 6, durability: 7, combustible: 0 },
            
            // Advanced metals
            copper: { hardness: 7, flexibility: 7, sharpness: 6, weight: 8, durability: 7, combustible: 0 },
            tin: { hardness: 5, flexibility: 8, sharpness: 4, weight: 7, durability: 6, combustible: 0 },
            bronze: { hardness: 8, flexibility: 6, sharpness: 8, weight: 8, durability: 9, combustible: 0 },
            coal: { hardness: 4, flexibility: 2, sharpness: 0, weight: 6, durability: 3, combustible: 10 },
            
            // Processed materials
            leather: { hardness: 4, flexibility: 9, sharpness: 1, weight: 3, durability: 7, combustible: 6 },
            rope: { hardness: 2, flexibility: 10, sharpness: 0, weight: 2, durability: 5, combustible: 8 },
            cloth: { hardness: 1, flexibility: 10, sharpness: 0, weight: 1, durability: 3, combustible: 9 }
        };
        
        return properties[resourceType] || { hardness: 3, flexibility: 5, sharpness: 0, weight: 5, durability: 4, combustible: 3 };
    }
    
    // ORGANIC CREATIVITY: AI creates tools based on necessity and discovered properties
    async generateAITool(npc, material1, material2, props1, props2, currentNeed) {
        if (!window.AIService) {
            // Fallback: Basic combination without pre-programmed knowledge
            return {
                name: `${material1}-${material2} creation`,
                function: 'help with survival',
                reasoning: 'Experimenting with these materials'
            };
        }

        try {
            console.log(`[ORGANIC CREATIVITY] ${npc.name} creating tool from ${material1} + ${material2} for need: ${currentNeed}`);
            
            const creation = await window.AIService.createTool(npc, 
                { type: material1 }, { type: material2 }, 
                props1, props2, currentNeed
            );
            
            console.log(`[ORGANIC CREATIVITY] ${npc.name} invented:`, creation);
            return creation;
            
        } catch (error) {
            console.log(`[ORGANIC CREATIVITY] AI tool creation failed:`, error);
            
            // Fallback to basic experimental combination
            return {
                name: `${material1}-${material2} experiment`,
                function: 'help somehow',
                reasoning: 'Trial and error approach'
            };
        }
    }
    
    // Movement and pathfinding
    moveTowards(targetX, targetY, mapGenerator) {
        const dx = targetX - this.x;
        const dy = targetY - this.y;
        
        let moveX = 0;
        let moveY = 0;
        
        if (Math.abs(dx) > Math.abs(dy)) {
            moveX = dx > 0 ? 1 : -1;
        } else {
            moveY = dy > 0 ? 1 : -1;
        }
        
        const newX = this.x + moveX;
        const newY = this.y + moveY;
        
        // Check if target is walkable
        if (mapGenerator.isWalkable(newX, newY)) {
            this.x = newX;
            this.y = newY;
        } else {
            // Try alternative path
            this.moveRandomly(mapGenerator);
        }
    }
    
    moveRandomly(mapGenerator) {
        const directions = [
            {x: 0, y: -1}, {x: 1, y: 0}, {x: 0, y: 1}, {x: -1, y: 0},
            {x: 1, y: -1}, {x: 1, y: 1}, {x: -1, y: 1}, {x: -1, y: -1}
        ];
        
        // Shuffle directions for true randomness
        for (let i = directions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [directions[i], directions[j]] = [directions[j], directions[i]];
        }
        
        for (const dir of directions) {
            const newX = this.x + dir.x;
            const newY = this.y + dir.y;
            
            if (mapGenerator.isWalkable(newX, newY)) {
                this.x = newX;
                this.y = newY;
                break;
            }
        }
    }
    
    // Resource finding
    findNearestResource(resourceType, mapGenerator) {
        let nearest = null;
        let minDistance = Infinity;
        
        for (let y = 0; y < mapGenerator.mapSize; y++) {
            for (let x = 0; x < mapGenerator.mapSize; x++) {
                const resource = mapGenerator.resources[y][x];
                if (resource && resource.type === resourceType && resource.quantity > 0) {
                    const distance = Math.abs(x - this.x) + Math.abs(y - this.y);
                    if (distance < minDistance) {
                        minDistance = distance;
                        nearest = { x, y, resource };
                    }
                }
            }
        }
        
        return nearest;
    }
    
    findNearestTerrain(terrainType, mapGenerator) {
        let nearest = null;
        let minDistance = Infinity;
        
        for (let y = 0; y < mapGenerator.mapSize; y++) {
            for (let x = 0; x < mapGenerator.mapSize; x++) {
                if (mapGenerator.map[y][x] === terrainType) {
                    const distance = Math.abs(x - this.x) + Math.abs(y - this.y);
                    if (distance < minDistance) {
                        minDistance = distance;
                        nearest = { x, y };
                    }
                }
            }
        }
        
        return nearest;
    }
    
    // Resource gathering
    gatherResource(mapGenerator) {
        const resource = mapGenerator.resources[this.y][this.x];
        
        if (!resource || !resource.type || resource.quantity <= 0) {
            this.recordOutcome('gathering', false, 'no_resource', 'No resource available');
            return false;
        }
        
        // Check if inventory has space
        if (this.inventory.length >= this.maxInventorySize) {
            this.addThought("My hands are full! I need to drop something or find a way to carry more.");
            this.recordOutcome('gathering', false, 'full_inventory', 'Inventory full');
            return false;
        }
        
        // Check if we should attempt based on past experience
        const shouldAttempt = this.shouldAttemptActivity('gathering', resource.type);
        if (!shouldAttempt && this.getMostUrgentNeed().urgency < 70) {
            this.addThought(`I'm not confident about gathering ${resource.type} right now.`);
            return false;
        }
        
        // Recall relevant memories about gathering this resource type
        const relevantMemories = this.recallRelevantMemories('gathering', 3);
        const pastSuccesses = relevantMemories.filter(m => 
            m.resourcesInvolved.includes(resource.type) && m.emotionalTone > 0
        );
        
        // Gather based on tool effectiveness and past experience
        let gatherAmount = 1;
        let gatheringEfficiency = 1.0;
        
        if (this.equippedTool && this.equippedTool.function.includes('dig')) {
            gatherAmount = Math.floor(Math.random() * 3) + 1;
            gatheringEfficiency *= 1.5;
        }
        
        // Learn from past successes
        if (pastSuccesses.length > 0) {
            gatheringEfficiency *= 1.2; // 20% bonus from experience
            this.addThought(`I remember having success gathering ${resource.type} before.`);
        }
        
        // Apply efficiency to gather amount
        gatherAmount = Math.floor(gatherAmount * gatheringEfficiency);
        gatherAmount = Math.min(gatherAmount, resource.quantity);
        
        // Simulate potential failure based on conditions
        let gatheringSuccess = true;
        if (this.health < 30) {
            gatheringSuccess = Math.random() > 0.3; // 70% fail chance when low health
        } else if (this.needs.hunger < 20 || this.needs.thirst < 20) {
            gatheringSuccess = Math.random() > 0.2; // 80% fail chance when desperate
        }
        
        if (!gatheringSuccess) {
            this.addThought(`I failed to gather ${resource.type}. I'm too weak or distracted.`);
            this.recordOutcome('gathering', false, resource.type, 'poor_condition');
            return false;
        }
        
        // Successful gathering
        const existingItem = this.inventory.find(item => item.type === resource.type);
        if (existingItem) {
            existingItem.quantity += gatherAmount;
        } else {
            this.inventory.push({
                type: resource.type,
                quantity: gatherAmount,
                gatheredFrom: { x: this.x, y: this.y }
            });
        }
        
        // Update resource on map
        resource.quantity -= gatherAmount;
        
        // Track resource gathering for environmental pressure system
        mapGenerator.recordResourceConsumption(resource.type, gatherAmount);
        
        this.addThought(`I successfully gathered ${gatherAmount} ${resource.type}. This might be useful!`);
        this.experiencePoints += gatherAmount;
        
        // Record successful outcome for learning
        this.recordOutcome('gathering', true, resource.type, {
            amount: gatherAmount,
            efficiency: gatheringEfficiency,
            location: { x: this.x, y: this.y }
        });
        
        // Learn about the resource
        this.learnAboutResource(resource.type);
        
        return true;
    }
    
    learnAboutResource(resourceType) {
        if (!this.knowledge.resources.has(resourceType)) {
            this.knowledge.resources.set(resourceType, {
                discovered: Date.now(),
                properties: this.getResourceProperties(resourceType),
                usefulFor: [],
                locations: []
            });
        }
        
        const resourceKnowledge = this.knowledge.resources.get(resourceType);
        resourceKnowledge.locations.push({ x: this.x, y: this.y, time: Date.now() });
        
        // Keep only recent locations
        if (resourceKnowledge.locations.length > 5) {
            resourceKnowledge.locations = resourceKnowledge.locations.slice(-5);
        }
    }
    
    // Survival activities
    lookForFood(mapGenerator) {
        this.addThought("I should look for something to eat before I get too hungry.");
        
        // First, check if we have food in inventory to eat
        if (this.consumeFromInventory('food')) {
            return;
        }
        
        // Try traditional foraging
        if (this.exploreForResource('berries', mapGenerator) || this.exploreForResource('herbs', mapGenerator)) {
            return;
        }
        
        // If food is scarce and NPC knows about hunting, try hunting
        if (this.knowledge.techniques.has('hunting') && Math.random() < 0.6) {
            this.attemptHunting(mapGenerator);
        } else if (Math.random() < 0.1 && this.attributes.intelligence > 50) {
            // Chance to discover hunting by observing animals
            this.discoverHunting(mapGenerator);
        }
    }
    
    lookForWater(mapGenerator) {
        this.addThought("I need to find some water soon.");
        
        // First, check if we have water in inventory to drink
        if (this.consumeFromInventory('water')) {
            return;
        }
        
        this.exploreForResource('water', mapGenerator);
    }

    
    consumeFromInventory(needType) {
        let consumed = false;
        
        for (let i = 0; i < this.inventory.length; i++) {
            const item = this.inventory[i];
            
            if (needType === 'food' && (item.type === 'berries' || item.type === 'herbs' || item.type === 'meat')) {
                // Consume food from inventory
                let nutritionValue;
                let message;
                
                switch(item.type) {
                    case 'berries':
                        nutritionValue = 25;
                        message = "I ate my berries. Much better!";
                        break;
                    case 'herbs':
                        nutritionValue = 15;
                        message = "I ate my herbs. Not bad.";
                        break;
                    case 'meat':
                        nutritionValue = 40;
                        message = "I ate my meat. Very filling!";
                        break;
                }
                
                this.needs.hunger = Math.min(100, this.needs.hunger + nutritionValue);
                this.addThought(message);
                this.health = Math.min(100, this.health + 3);
                
                // Remove item from inventory
                if (item.quantity > 1) {
                    item.quantity--;
                } else {
                    this.inventory.splice(i, 1);
                }
                
                consumed = true;
                break;
                
            } else if (needType === 'water' && item.type === 'water') {
                // Consume water from inventory
                this.needs.thirst = Math.min(100, this.needs.thirst + 30);
                this.addThought("I drank my water. Refreshing!");
                this.health = Math.min(100, this.health + 2);
                
                // Remove item from inventory
                if (item.quantity > 1) {
                    item.quantity--;
                } else {
                    this.inventory.splice(i, 1);
                }
                
                consumed = true;
                break;
            }
        }
        
        return consumed;
    }
    
    exploreForResource(resourceType, mapGenerator) {
        const location = this.findNearestResource(resourceType, mapGenerator);
        if (location) {
            this.targetX = location.x;
            this.targetY = location.y;
            this.currentAction = `seeking_${resourceType}`;
            return true;
        } else {
            this.exploreArea(mapGenerator);
            return false;
        }
    }
    
    // Add missing moveTowards function
    moveTowards(targetX, targetY, mapGenerator) {
        this.targetX = targetX;
        this.targetY = targetY;
        // The actual movement will be handled by the movement system
    }
    
    discoverHunting(mapGenerator) {
        // Look for nearby animals to observe
        const nearbyAnimals = mapGenerator.animals.filter(animal => 
            Math.abs(animal.x - this.x) <= 5 && Math.abs(animal.y - this.y) <= 5
        );
        
        if (nearbyAnimals.length > 0) {
            const animal = nearbyAnimals[0];
            this.addThought(`I see a ${animal.species.name}. Maybe I could catch it for food?`);
            
            // Learn hunting based on intelligence and curiosity
            if (Math.random() < (this.attributes.intelligence + this.attributes.curiosity) / 200) {
                this.knowledge.techniques.set('hunting', {
                    discoveredAt: Date.now(),
                    successRate: 0.1, // Start with low success rate
                    attempts: 0,
                    successes: 0
                });
                
                mapGenerator.logEvent(
                    `💡 ${this.name} discovers the concept of hunting by watching animals`,
                    'discovery',
                    this
                );
                
                this.addThought("I think I could try to catch animals for food!");
                this.currentAction = 'hunting';
                return true;
            }
        }
        return false;
    }
    
    attemptHunting(mapGenerator) {
        this.currentAction = 'hunting';
        
        // Look for huntable animals nearby
        const huntableAnimals = mapGenerator.animals.filter(animal => 
            Math.abs(animal.x - this.x) <= 3 && Math.abs(animal.y - this.y) <= 3
        );
        
        if (huntableAnimals.length === 0) {
            this.addThought("No animals around. I should look elsewhere.");
            this.exploreArea(mapGenerator);
            return;
        }
        
        // Choose target (prefer smaller, easier animals)
        const target = huntableAnimals.sort((a, b) => {
            const aScore = (1 - a.species.flightResponse) + (1 - a.species.size);
            const bScore = (1 - b.species.flightResponse) + (1 - b.species.size);
            return bScore - aScore; // Higher score = easier target
        })[0];
        
        this.huntTarget = target;
        this.addThought(`I'll try to catch that ${target.species.name}.`);
        
        // Move towards the target
        this.moveTowards(target.x, target.y, mapGenerator);
        
        // Attempt hunt if close enough
        if (Math.abs(this.x - target.x) <= 1 && Math.abs(this.y - target.y) <= 1) {
            this.performHunt(target, mapGenerator);
        }
    }
    
    performHunt(target, mapGenerator) {
        const huntingKnowledge = this.knowledge.techniques.get('hunting');
        huntingKnowledge.attempts++;
        
        // Calculate success chance based on:
        // - NPC attributes (strength, dexterity, intelligence)
        // - Animal characteristics (size, flight response)
        // - Experience (success rate improves over time)
        const npcSkill = (this.attributes.strength + this.attributes.dexterity + this.attributes.intelligence) / 3;
        const animalDifficulty = (target.species.flightResponse * 100) + (target.species.size * 20);
        const experienceBonus = huntingKnowledge.successRate * 50;
        
        const baseSuccessChance = Math.max(5, (npcSkill + experienceBonus - animalDifficulty) / 2);
        const finalSuccessChance = Math.min(70, baseSuccessChance); // Cap at 70%
        
        const huntSuccess = Math.random() * 100 < finalSuccessChance;
        
        if (huntSuccess) {
            // Successful hunt!
            huntingKnowledge.successes++;
            huntingKnowledge.successRate = huntingKnowledge.successes / huntingKnowledge.attempts;
            
            this.addThought(`I caught the ${target.species.name}! This will feed me well.`);
            
            // Kill the animal and add resources
            target.die(mapGenerator, 'hunted');
            
            // Satisfy hunger significantly
            this.needs.hunger = Math.min(100, this.needs.hunger + 40);
            this.health = Math.min(100, this.health + 5);
            
            mapGenerator.logEvent(
                `🏹 ${this.name} successfully hunts a ${target.species.name}`,
                'survival',
                this
            );
            
            this.currentAction = 'idle';
            this.energy = Math.max(0, this.energy - 10); // Hunting is tiring
            
        } else {
            // Failed hunt
            this.addThought(`The ${target.species.name} got away. I need to get better at this.`);
            
            // Animal flees when hunt fails
            target.startFleeing();
            
            mapGenerator.logEvent(
                `🏃 ${this.name} fails to hunt a ${target.species.name}`,
                'survival',
                this
            );
            
            this.currentAction = 'idle';
            this.energy = Math.max(0, this.energy - 15); // Failed hunting is more tiring
        }
        
        this.huntTarget = null;
    }
    
    exploreArea(mapGenerator) {
        this.addThought("I should explore and see what's around here.");
        this.moveRandomly(mapGenerator);
        this.currentAction = 'exploring';
        
        // Try to gather whatever is here
        this.gatherResource(mapGenerator);
    }
    
    rest() {
        this.addThought("I need to rest and recover my energy.");
        this.currentAction = 'resting';
        this.energy = Math.min(100, this.energy + Math.random() * 10 + 5);
    }
    
    organizeAndThink() {
        this.addThought("Let me think about what I have and what I need...");
        this.currentAction = 'thinking';
        
        // Analyze inventory and plan
        if (this.inventory.length > 0) {
            const itemTypes = this.inventory.map(item => item.type).join(', ');
            this.addThought(`I have: ${itemTypes}. What can I do with these?`);
        }
    }
    
    // Communication and social learning
    shareDiscovery(discovery) {
        // This will be implemented when we add communication between NPCs
        this.addThought(`I should tell others about my discovery: ${discovery.name}!`);
    }
    
    attemptSocialize(mapGenerator) {
        this.addThought("Maybe I should try to talk to someone nearby.");
        // Find nearby NPCs and attempt communication
        const nearbyNPCs = this.findNearbyNPCs(mapGenerator);
        if (nearbyNPCs.length > 0) {
            this.currentAction = 'socializing';
            // Communication will be implemented next
        } else {
            this.addThought("No one is around to talk to. I'll keep exploring.");
            this.exploreArea(mapGenerator);
        }
    }
    
    findNearbyNPCs(mapGenerator) {
        return mapGenerator.npcs.filter(npc => {
            if (npc.id === this.id) return false;
            const distance = Math.abs(npc.x - this.x) + Math.abs(npc.y - this.y);
            return distance <= this.communicationRange;
        });
    }
    
    // Status methods for UI
    getPersonalityDescription() {
        const traits = [];
        if (this.attributes.intelligence > 70) traits.push('intelligent');
        if (this.attributes.creativity > 70) traits.push('creative');
        if (this.attributes.curiosity > 70) traits.push('curious');
        if (this.attributes.social > 70) traits.push('social');
        if (this.attributes.strength > 70) traits.push('strong');
        
        return traits.length > 0 ? traits.join(', ') : 'survivor';
    }
    
    getPrimaryNeed() {
        return this.getMostUrgentNeed().need;
    }
    
    getBestSkill() {
        return this.emergentRole;
    }
    
    getCurrentThought() {
        return this.thoughtProcess.length > 0 ? this.thoughtProcess[this.thoughtProcess.length - 1].thought : "...";
    }
    
    
    seekWarmth(mapGenerator) {
        this.addThought("I'm so cold... I need to find warmth somehow!");
        
        // EMERGENCY: If critically cold (warmth < 5), get immediate emergency warmth
        if (this.needs.warmth < 5) {
            console.log(`[EMERGENCY] ${this.name} - Critically cold! Providing emergency warmth.`);
            this.needs.warmth = Math.min(100, this.needs.warmth + 30);
            this.health = Math.min(100, this.health + 5);
            this.addThought("I found a way to warm up! Maybe some shelter or body heat...");
            this.currentAction = 'idle';
            return;
        }
        
        // Look for flammable materials based on real properties, but let AI decide how to use them
        const flammableItems = this.inventory.filter(item => {
            const props = this.getResourceProperties(item.type);
            return props.combustible > 6; // Real physics: some materials burn better
        });
        
        if (flammableItems.length > 0) {
            this.addThought("These materials might burn... let me experiment with making fire!");
            // Use AI experimentation to discover fire-making techniques
            this.aiPoweredExperiment(mapGenerator);
        } else {
            // Seek natural shelter directly - legacy seekShelter method removed
            this.addThought("I need to find somewhere safe to take shelter!");
            
            // Look for caves first (best shelter)
            const caveLocation = this.findNearestTerrain(mapGenerator.TERRAIN.CAVE, mapGenerator);
            if (caveLocation) {
                this.addThought("A cave! Perfect shelter from the elements.");
                this.moveTowards(caveLocation.x, caveLocation.y, mapGenerator);
                this.currentAction = 'seeking_shelter';
            } else {
                // Look for forest areas (some shelter)
                const forestLocation = this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
                if (forestLocation) {
                    this.addThought("Trees can provide some shelter from the weather.");
                    this.moveTowards(forestLocation.x, forestLocation.y, mapGenerator);
                    this.currentAction = 'seeking_shelter';
                } else {
                    // Look for mountain areas (basic shelter)
                    const mountainLocation = this.findNearestTerrain(mapGenerator.TERRAIN.MOUNTAIN, mapGenerator);
                    if (mountainLocation) {
                        // No hardcoded thoughts - AI already provided reasoning
                        this.moveTowards(mountainLocation.x, mountainLocation.y, mapGenerator);
                        this.currentAction = 'seeking_shelter';
                    } else {
                        this.moveRandomly(mapGenerator);
                        this.currentAction = 'desperate_search';
                    }
                }
            }
        }
    }
    
    seekSafety(mapGenerator) {
        this.addThought("I don't feel safe here. I need to find a better place.");
        
        // Move away from water (drowning risk) towards grass or forest
        const safeLocation = this.findNearestTerrain(mapGenerator.TERRAIN.GRASS, mapGenerator) ||
                            this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
        
        if (safeLocation) {
            this.moveTowards(safeLocation.x, safeLocation.y, mapGenerator);
            this.currentAction = 'seeking_safety';
        } else {
            this.moveRandomly(mapGenerator);
        }
    }
    
    attemptMakeFire(flammableItems, mapGenerator) {
        this.addThought("Let me try to make fire with what I have...");
        
        if (flammableItems.length >= 2) {
            const success = Math.random() < (this.attributes.intelligence + this.attributes.dexterity) / 200;
            
            if (success) {
                this.addThought("I did it! I made fire! I feel so much warmer now!");
                this.needs.warmth = Math.max(0, this.needs.warmth - 40);
                this.needs.safety = Math.max(0, this.needs.safety - 20);
                this.experiencePoints += 20;
                
                // Learn fire-making technique
                this.knowledge.techniques.set('fire_making', {
                    name: 'Fire Making',
                    type: 'survival_skill',
                    requirements: ['flammable_materials'],
                    effectiveness: 80,
                    discoveredBy: this.name,
                    discoveryTime: Date.now()
                });
                
                // Consume some materials
                const consumed = flammableItems[0];
                if (consumed.quantity && consumed.quantity > 1) {
                    consumed.quantity--;
                } else {
                    this.inventory = this.inventory.filter(item => item !== consumed);
                }
            } else {
                this.addThought("That didn't work... but I'm learning something about fire.");
                this.experiencePoints += 2;
            }
        }
        
        this.currentAction = 'idle';
    }
    
    experimentWithItems(mapGenerator) {
        this.addThought("I have some time to experiment with these items.");
        this.experimentWithCombinations(mapGenerator);
    }
    
    // Building and construction system
    canAccessResource(resourceType, mapGenerator) {
        // Check if NPC has the required technology to access this resource
        const techDeps = mapGenerator.RESOURCE_TECH_DEPS[resourceType];
        if (!techDeps) return true; // No tech required
        
        return techDeps.every(tech => {
            // Check if they have the required technique or material
            return this.knowledge.techniques.has(tech) || 
                   this.inventory.some(item => item.type === tech) ||
                   (tech.includes('tool') && this.hasCompatibleTool(tech));
        });
    }
    
    hasCompatibleTool(requiredTool) {
        // Check if NPC has a tool that can perform the required function
        for (const item of this.inventory) {
            if (item.type === 'tool') {
                const toolFunction = item.function.toLowerCase();
                if (requiredTool.includes('mining') && toolFunction.includes('dig')) return true;
                if (requiredTool.includes('cutting') && toolFunction.includes('cut')) return true;
                if (requiredTool.includes('building') && toolFunction.includes('build')) return true;
            }
        }
        return false;
    }
    
    attemptBuilding(mapGenerator) {
        // ORGANIC BUILDING: NPCs discover building through AI-driven experimentation
        if (this.inventory.length < 3) return;
        
        this.addThought("I have a lot of materials... maybe I can build something?");
        
        // Check for durable materials based on real physics, but let AI decide what to build
        const buildingMaterials = this.inventory.filter(item => {
            const props = this.getResourceProperties(item.type);
            return props.durability > 5 || props.hardness > 6; // Real physics: strong materials are better for building
        });
        
        if (buildingMaterials.length >= 3) {
            console.log(`[ORGANIC BUILDING] ${this.name} has strong materials, attempting AI building...`);
            this.aiPoweredBuilding(mapGenerator);
        } else {
            this.addThought("These materials don't seem strong enough for building...");
        }
    }
    
    // REMOVED: discoverBuilding function - Now using AI-powered building system for organic creativity
    
    workOnBuilding(building, mapGenerator) {
        // Continue construction work
        const workRate = (this.attributes.strength + this.attributes.dexterity) / 100;
        const progress = Math.floor(Math.random() * 3 + 1) * workRate;
        
        building.progress += progress;
        this.energy = Math.max(10, this.energy - Math.random() * 5);
        
        this.addThought(`Making progress on the ${building.name}...`);
        
        // Check if building is complete
        if (building.progress >= building.maxProgress) {
            this.completeBuilding(building, mapGenerator);
        }
    }
    
    completeBuilding(building, mapGenerator) {
        this.addThought(`I finished building the ${building.name}! This will help me survive!`);
        
        // Move from construction site to completed buildings
        const index = mapGenerator.buildingSites.indexOf(building);
        if (index > -1) {
            mapGenerator.buildingSites.splice(index, 1);
            mapGenerator.buildings.push(building);
        }
        
        // Apply building benefits
        switch (building.benefit) {
            case 'shelter':
                this.needs.shelter = Math.max(0, this.needs.shelter - 40);
                break;
            case 'warmth':
                this.needs.warmth = Math.max(0, this.needs.warmth - 30);
                break;
            case 'safety':
                this.needs.safety = Math.max(0, this.needs.safety - 50);
                break;
            case 'crafting':
                // Improved crafting efficiency for future projects
                this.attributes.dexterity = Math.min(100, this.attributes.dexterity + 10);
                break;
        }
        
        this.currentAction = 'idle';
        this.actionTarget = null;
        this.experiencePoints += 25;
        
        // Log completion
        mapGenerator.logEvent(
            `${this.name} completed construction of ${building.name}!`,
            'innovation',
            this
        );
        
        // Update emergent role
        if (this.emergentRole === 'survivor') {
            this.emergentRole = 'builder';
        }
    }
    
    // === AGRICULTURE SYSTEM ===
    
    // Experiment with plants to discover agriculture
    async experimentWithPlants(mapGenerator) {
        if (!window.AIService) {
            this.addThought("I'll try some basic plant experiments...");
            return;
        }
        
        try {
            const messages = [
                {
                    role: "system",
                    content: `You are ${this.name}, a primitive human curious about plants. Your intelligence is ${this.attributes.intelligence}/100 and creativity is ${this.attributes.creativity}/100. You're examining how plants grow and wondering if you could influence this process.`
                },
                {
                    role: "user", 
                    content: `You've been observing plants and berries for a while. You notice:\n- Some areas have more berries than others\n- Plants seem to grow in certain patterns\n- You've seen seeds and wonder about their purpose\n\nYour experiments so far: ${Array.from(this.knowledge.experiments.keys()).slice(-3).join(', ') || 'None yet'}\n\nWhat plant experiment would you try? Think about seeds, soil, water, and growth patterns. What could you do to understand or influence how plants grow?`
                }
            ];
            
            const response = await window.AIService.makeRequest(messages, 0.8, 100);
            
            // Check if this leads to agricultural discovery
            const discoveryChance = Math.min(0.4, this.attributes.intelligence / 100 * 0.5 + this.knowledge.experiments.size * 0.05);
            
            if (Math.random() < discoveryChance) {
                // Discovered agriculture!
                this.knowledge.techniques.set('agriculture', {
                    description: 'Understanding how to plant, tend, and harvest crops',
                    discoveredAt: Date.now(),
                    discoverer: this.name,
                    method: response.substring(0, 100)
                });
                
                mapGenerator.addToEventLog({
                    text: `${this.name} has discovered AGRICULTURE! This revolutionary technique could transform how we get food.`,
                    category: 'innovation',
                    highlight: true,
                    timestamp: Date.now()
                });
                
                this.addThought(`Amazing! I think I've discovered something revolutionary about growing plants: ${response.substring(0, 50)}...`);
                this.experiencePoints += 50; // Major discovery
                
                console.log(`[AGRICULTURE] ${this.name} discovered agriculture: ${response}`);
            } else {
                // Just an experiment, but gaining knowledge
                this.knowledge.experiments.set('plant_cultivation', {
                    attempts: (this.knowledge.experiments.get('plant_cultivation')?.attempts || 0) + 1,
                    idea: response.substring(0, 100),
                    lastAttempt: Date.now()
                });
                
                this.addThought(`Interesting observations about plants: ${response.substring(0, 60)}...`);
            }
            
        } catch (error) {
            console.log(`[AI] Plant experiment failed for ${this.name}:`, error);
            this.addThought("I'll observe the plants more carefully and try some simple tests...");
        }
    }
    
    // Tend to crops (improve yield and growth)
    async tendCrops(mapGenerator) {
        // Initialize agriculture data if needed
        if (!mapGenerator.agriculture) {
            mapGenerator.agriculture = {
                plots: new Map(),
                lastTended: new Map()
            };
        }
        
        const plotKey = `${this.x}_${this.y}`;
        const plot = mapGenerator.agriculture.plots.get(plotKey);
        
        if (plot && plot.planted) {
            // Tending improves growth rate and yield
            plot.tendedCount = (plot.tendedCount || 0) + 1;
            plot.growthRate = Math.min(1.5, plot.growthRate * 1.2); // Max 50% boost
            mapGenerator.agriculture.lastTended.set(plotKey, Date.now());
            
            this.addThought(`I'm carefully tending to my crops. They seem to be responding well to the attention.`);
            this.experiencePoints += 2;
            
            // Chance to gain agricultural knowledge
            if (Math.random() < 0.1) {
                this.knowledge.techniques.set('crop_optimization', {
                    description: 'Methods to improve crop yield through careful tending',
                    learnedAt: Date.now()
                });
            }
        } else {
            this.addThought("There are no crops here to tend. I should plant some seeds first.");
        }
    }
    
    // Plant seeds to start crops
    async plantSeeds(mapGenerator) {
        // Initialize agriculture if needed
        if (!mapGenerator.agriculture) {
            mapGenerator.agriculture = {
                plots: new Map(),
                lastTended: new Map()
            };
        }
        
        // Check if we have berries to use as seeds
        const berryItem = this.inventory.find(item => item.type === 'berries');
        if (!berryItem) {
            this.addThought("I need berries to plant as seeds.");
            return;
        }
        
        const plotKey = `${this.x}_${this.y}`;
        const existingPlot = mapGenerator.agriculture.plots.get(plotKey);
        
        if (existingPlot && existingPlot.planted) {
            this.addThought("There are already crops growing here.");
            return;
        }
        
        // Plant the seeds
        this.removeItemFromInventory(berryItem);
        
        mapGenerator.agriculture.plots.set(plotKey, {
            planted: true,
            plantedAt: Date.now(),
            plantedBy: this.name,
            growthStage: 0, // 0-3 stages
            growthRate: 1.0,
            tendedCount: 0,
            x: this.x,
            y: this.y
        });
        
        this.addThought("I've planted seeds here. With care and time, they should grow into more food than I planted.");
        this.experiencePoints += 5;
        
        console.log(`[AGRICULTURE] ${this.name} planted crops at (${this.x}, ${this.y})`);
    }
    
    // Harvest mature crops
    async harvestCrops(mapGenerator) {
        if (!mapGenerator.agriculture) {
            this.addThought("There are no crops to harvest here.");
            return;
        }
        
        const plotKey = `${this.x}_${this.y}`;
        const plot = mapGenerator.agriculture.plots.get(plotKey);
        
        if (!plot || !plot.planted || plot.growthStage < 3) {
            this.addThought("The crops here aren't ready for harvest yet.");
            return;
        }
        
        // Calculate yield based on tending and growth rate
        const baseYield = 3; // Minimum berries from harvest
        const tendingBonus = Math.floor(plot.tendedCount * 0.5);
        const growthBonus = Math.floor(plot.growthRate);
        const totalYield = baseYield + tendingBonus + growthBonus;
        
        // Add harvested berries to inventory
        for (let i = 0; i < totalYield; i++) {
            this.addToInventory({
                type: 'berries',
                name: 'cultivated berries',
                cultivated: true
            });
        }
        
        // Clear the plot
        mapGenerator.agriculture.plots.delete(plotKey);
        
        this.addThought(`Excellent harvest! I gathered ${totalYield} berries from my crops. Agriculture is truly revolutionary!`);
        this.experiencePoints += 10;
        
        // Gain agricultural experience
        if (!this.knowledge.techniques.has('efficient_harvesting')) {
            this.knowledge.techniques.set('efficient_harvesting', {
                description: 'Methods to maximize crop yield during harvest',
                learnedAt: Date.now()
            });
        }
        
        mapGenerator.addToEventLog({
            text: `${this.name} harvested ${totalYield} berries from cultivated crops!`,
            category: 'innovation',
            timestamp: Date.now()
        });
        
        console.log(`[AGRICULTURE] ${this.name} harvested ${totalYield} berries at (${this.x}, ${this.y})`);
    }

    // Determine purposeful exploration goal based on current needs and knowledge
    determineExplorationGoal(mapGenerator) {
        // Initialize exploration memory if needed
        if (!this.explorationMemory) {
            this.explorationMemory = {
                exploredAreas: new Set(),
                resourceLocations: new Map(),
                interestingLocations: []
            };
        }
        
        // Goal 1: Map unknown territory for future resource access
        const unexploredDirection = this.findUnexploredDirection(mapGenerator);
        if (unexploredDirection) {
            return {
                purpose: 'mapping territory',
                target: unexploredDirection,
                completionCriteria: 'reach_and_survey',
                priority: 'medium',
                expectedDuration: 30000 // 30 seconds
            };
        }
        
        // Goal 2: Search for specific resources if needs are approaching moderate levels
        const neededResource = this.identifyNeededResource();
        if (neededResource) {
            const searchTarget = this.findResourceSearchArea(mapGenerator, neededResource);
            return {
                purpose: `searching for ${neededResource}`,
                target: searchTarget,
                completionCriteria: 'find_resource_or_timeout',
                priority: 'high',
                expectedDuration: 45000
            };
        }
        
        // Goal 3: Investigate interesting but unexplored locations
        const interestingLocation = this.findInterestingLocation(mapGenerator);
        if (interestingLocation) {
            return {
                purpose: 'investigating location',
                target: interestingLocation,
                completionCriteria: 'investigate_and_return',
                priority: 'low',
                expectedDuration: 20000
            };
        }
        
        // Default: Random exploration with a specific direction
        const randomDirection = this.generateRandomExplorationTarget();
        return {
            purpose: 'general scouting',
            target: randomDirection,
            completionCriteria: 'distance_and_time',
            priority: 'low',
            expectedDuration: 25000
        };
    }

    // Find an unexplored direction based on memory
    findUnexploredDirection(mapGenerator) {
        const currentPos = { x: this.x, y: this.y };
        const searchRadius = 15;
        
        // Check cardinal and diagonal directions
        const directions = [
            { x: searchRadius, y: 0 },   // East
            { x: -searchRadius, y: 0 },  // West  
            { x: 0, y: searchRadius },   // South
            { x: 0, y: -searchRadius },  // North
            { x: searchRadius, y: searchRadius },   // Southeast
            { x: -searchRadius, y: -searchRadius }, // Northwest
            { x: searchRadius, y: -searchRadius },  // Northeast
            { x: -searchRadius, y: searchRadius }   // Southwest
        ];
        
        for (const dir of directions) {
            const targetX = Math.max(0, Math.min(mapGenerator.mapSize - 1, currentPos.x + dir.x));
            const targetY = Math.max(0, Math.min(mapGenerator.mapSize - 1, currentPos.y + dir.y));
            const areaKey = `${Math.floor(targetX/5)}_${Math.floor(targetY/5)}`;
            const unreachableKey = `${Math.floor(targetX/10)}_${Math.floor(targetY/10)}`;
            
            // Skip if already explored or known to be unreachable
            if (!this.explorationMemory.exploredAreas.has(areaKey) && 
                (!this.unreachableAreas || !this.unreachableAreas.has(unreachableKey))) {
                return { x: targetX, y: targetY };
            }
        }
        
        return null; // All nearby areas explored
    }

    // Identify what resource the NPC needs to search for
    identifyNeededResource() {
        if (this.needs.thirst < 60) return 'water';
        if (this.needs.hunger < 60) return 'food';
        if (this.needs.shelter < 40) return 'materials';
        if (this.needs.warmth < 40) return 'fuel';
        
        // Also consider future needs
        if (this.inventory.length < 3) return 'materials'; // Need supplies
        
        return null;
    }

    // Find an area to search for specific resources
    findResourceSearchArea(mapGenerator, resourceType) {
        const currentPos = { x: this.x, y: this.y };
        const searchRadius = 20;
        
        // Know where resources are typically found
        const resourceHints = {
            'water': ['beach', 'near_water'],
            'food': ['forest', 'grass'],
            'materials': ['forest', 'mountain'],
            'fuel': ['forest']
        };
        
        const preferredTerrain = resourceHints[resourceType] || ['grass'];
        
        // Look for preferred terrain within search radius
        for (let attempt = 0; attempt < 10; attempt++) {
            const angle = (attempt / 10) * 2 * Math.PI;
            const distance = 10 + (attempt * 2);
            const targetX = Math.round(currentPos.x + Math.cos(angle) * distance);
            const targetY = Math.round(currentPos.y + Math.sin(angle) * distance);
            
            if (targetX >= 0 && targetX < mapGenerator.mapSize && 
                targetY >= 0 && targetY < mapGenerator.mapSize) {
                return { x: targetX, y: targetY };
            }
        }
        
        // Fallback: search in a random direction
        return this.generateRandomExplorationTarget();
    }

    // Find an interesting location to investigate
    findInterestingLocation(mapGenerator) {
        // Look for areas with high resource density or unusual terrain
        if (this.explorationMemory.interestingLocations.length > 0) {
            return this.explorationMemory.interestingLocations.shift(); // FIFO
        }
        
        return null;
    }

    // Generate a random exploration target
    generateRandomExplorationTarget() {
        const currentPos = { x: this.x, y: this.y };
        const maxDistance = 25;
        const minDistance = 10;
        
        // Try up to 10 times to find a target that's not in an unreachable area
        for (let attempt = 0; attempt < 10; attempt++) {
            const angle = Math.random() * 2 * Math.PI;
            const distance = minDistance + Math.random() * (maxDistance - minDistance);
            
            const target = {
                x: Math.max(0, Math.min(99, Math.round(currentPos.x + Math.cos(angle) * distance))),
                y: Math.max(0, Math.min(99, Math.round(currentPos.y + Math.sin(angle) * distance)))
            };
            
            // Check if this target is in an unreachable area
            const unreachableKey = `${Math.floor(target.x/10)}_${Math.floor(target.y/10)}`;
            if (!this.unreachableAreas || !this.unreachableAreas.has(unreachableKey)) {
                return target;
            }
        }
        
        // If we can't find a good target after 10 attempts, just return a nearby safe location
        return {
            x: Math.max(5, Math.min(94, this.x + (Math.random() - 0.5) * 10)),
            y: Math.max(5, Math.min(94, this.y + (Math.random() - 0.5) * 10))
        };
    }

    // Check if exploration goal is complete
    checkExplorationCompletion(mapGenerator) {
        if (!this.explorationGoal) return true;
        
        const currentTime = Date.now();
        const elapsed = currentTime - (this.explorationStartTime || currentTime);
        
        switch (this.explorationGoal.completionCriteria) {
            case 'reach_and_survey':
                if (this.distanceTo(this.explorationGoal.target) < 3) {
                    this.markAreaAsExplored(this.x, this.y);
                    this.addThought(`I've surveyed this area for future reference.`);
                    return true;
                }
                return elapsed > this.explorationGoal.expectedDuration;
                
            case 'find_resource_or_timeout':
                // Check if we found the resource we were looking for
                const foundResource = this.checkForResourceAtLocation(mapGenerator);
                if (foundResource) {
                    this.addThought(`Great! I found ${foundResource} while exploring.`);
                    return true;
                }
                return elapsed > this.explorationGoal.expectedDuration;
                
            case 'investigate_and_return':
                if (this.distanceTo(this.explorationGoal.target) < 2) {
                    this.addThought(`I've investigated this location.`);
                    return true;
                }
                return elapsed > this.explorationGoal.expectedDuration;
                
            case 'distance_and_time':
                const distanceTraveled = this.explorationStartPos ? 
                    this.distanceTo(this.explorationStartPos) : 0;
                return distanceTraveled > 15 || elapsed > this.explorationGoal.expectedDuration;
                
            default:
                return elapsed > 30000; // Default 30 second timeout
        }
    }

    // Mark an area as explored in memory
    markAreaAsExplored(x, y) {
        const areaKey = `${Math.floor(x/5)}_${Math.floor(y/5)}`;
        this.explorationMemory.exploredAreas.add(areaKey);
    }

    // Check for resources at current location
    checkForResourceAtLocation(mapGenerator) {
        const cell = mapGenerator.getCell(this.x, this.y);
        if (cell && cell.resource) {
            this.explorationMemory.resourceLocations.set(
                `${this.x}_${this.y}`, 
                { type: cell.resource.type, discoveredAt: Date.now() }
            );
            return cell.resource.type;
        }
        return null;
    }

    // Calculate distance to a target position
    distanceTo(target) {
        return Math.sqrt(Math.pow(this.x - target.x, 2) + Math.pow(this.y - target.y, 2));
    }

    // Complete exploration goal and mark area as explored
    completeExplorationGoal() {
        if (!this.explorationGoal) return;
        
        // Mark current area as explored
        this.markAreaAsExplored(this.x, this.y);
        
        // Add appropriate thought based on goal type
        switch (this.explorationGoal.purpose) {
            case 'mapping territory':
                this.addThought(`I've successfully mapped this area. Now I know what's here for future reference.`);
                break;
            case 'searching for water':
                this.addThought(`I've searched this area for water sources.`);
                break;
            case 'searching for food': 
                this.addThought(`I've searched this area for food sources.`);
                break;
            case 'searching for materials':
                this.addThought(`I've searched this area for useful materials.`);
                break;
            case 'general scouting':
                this.addThought(`I've scouted this area and gained some knowledge about the surroundings.`);
                break;
            default:
                this.addThought(`I've completed my exploration of this area.`);
        }
        
        // Clear exploration goal and target
        this.explorationGoal = null;
        this.explorationStartTime = null;
        this.explorationStartPos = null;
        this.targetX = null;
        this.targetY = null;
        
        // Set flag for new decision
        this.needsDecision = true;
        
        console.log(`[EXPLORATION] ${this.name} completed exploration goal and is ready for new decision`);
    }
}

// Base Animal class for all creatures in the ecosystem
class Animal {
    constructor(x, y, species) {
        this.x = x;
        this.y = y;
        this.species = species;
        this.id = Math.random().toString(36).substr(2, 9);
        
        // Basic attributes
        this.health = 100;
        this.energy = Math.floor(Math.random() * 40) + 60;
        this.age = Math.floor(Math.random() * 10) + 1;
        this.maxAge = species.maxAge + Math.floor(Math.random() * 10) - 5;
        
        // Movement and behavior
        this.moveTimer = 0;
        this.moveDelay = Math.floor(Math.random() * 30) + 10;
        this.currentAction = 'grazing';
        this.direction = Math.floor(Math.random() * 4); // 0=N, 1=E, 2=S, 3=W
        
        // Reproduction
        this.reproductionCooldown = 0;
        this.reproductionUrge = Math.floor(Math.random() * 20);
        
        // Needs
        this.hunger = Math.floor(Math.random() * 30) + 20;
        this.fearLevel = 0;
        
        // AI state
        this.targetX = x;
        this.targetY = y;
        this.fleeTimer = 0;
    }
    
    update(mapGenerator) {
        this.age += 0.001; // Slow aging
        
        // Age-related death
        if (this.age > this.maxAge) {
            this.die(mapGenerator, 'old age');
            return;
        }
        
        // Basic needs
        this.hunger = Math.min(100, this.hunger + 0.5);
        this.energy = Math.max(0, this.energy - 0.2);
        
        // Reproduction cooldown
        if (this.reproductionCooldown > 0) {
            this.reproductionCooldown--;
        } else {
            this.reproductionUrge = Math.min(100, this.reproductionUrge + 0.3);
        }
        
        // Fear decay
        this.fearLevel = Math.max(0, this.fearLevel - 1);
        
        // Flee behavior
        if (this.fleeTimer > 0) {
            this.fleeTimer--;
            this.flee(mapGenerator);
        } else {
            this.makeAnimalDecision(mapGenerator);
        }
        
        this.move(mapGenerator);
    }
    
    makeAnimalDecision(mapGenerator) {
        // Check for nearby NPCs and flee if necessary
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            Math.abs(npc.x - this.x) <= 3 && Math.abs(npc.y - this.y) <= 3
        );
        
        if (nearbyNPCs.length > 0 && Math.random() < this.species.flightResponse) {
            this.startFleeing();
            return;
        }
        
        // Decide what to do based on needs
        if (this.hunger > 70) {
            this.currentAction = 'foraging';
            this.findFood(mapGenerator);
        } else if (this.reproductionUrge > 80 && this.reproductionCooldown === 0) {
            this.currentAction = 'seeking mate';
            this.findMate(mapGenerator);
        } else {
            this.currentAction = 'grazing';
            this.wander();
        }
    }
    
    startFleeing() {
        this.currentAction = 'fleeing';
        this.fleeTimer = 30 + Math.floor(Math.random() * 20);
        this.fearLevel = 50;
        this.energy = Math.max(10, this.energy - 5); // Fleeing costs energy
    }
    
    flee(mapGenerator) {
        // Run away from NPCs
        const nearbyNPCs = mapGenerator.npcs.filter(npc => 
            Math.abs(npc.x - this.x) <= 5 && Math.abs(npc.y - this.y) <= 5
        );
        
        if (nearbyNPCs.length > 0) {
            const closestNPC = nearbyNPCs[0];
            const deltaX = this.x - closestNPC.x;
            const deltaY = this.y - closestNPC.y;
            
            // Move away from NPC
            this.targetX = this.x + (deltaX > 0 ? 2 : -2);
            this.targetY = this.y + (deltaY > 0 ? 2 : -2);
        } else {
            // Random panic movement
            this.targetX = this.x + Math.floor(Math.random() * 6) - 3;
            this.targetY = this.y + Math.floor(Math.random() * 6) - 3;
        }
    }
    
    findFood(mapGenerator) {
        // Look for food in preferred terrain
        for (let checkRadius = 1; checkRadius <= 3; checkRadius++) {
            for (let dx = -checkRadius; dx <= checkRadius; dx++) {
                for (let dy = -checkRadius; dy <= checkRadius; dy++) {
                    const checkX = this.x + dx;
                    const checkY = this.y + dy;
                    
                    if (this.isValidPosition(checkX, checkY, mapGenerator) && 
                        this.species.preferredTerrain.includes(mapGenerator.getTerrain(checkX, checkY))) {
                        this.targetX = checkX;
                        this.targetY = checkY;
                        return;
                    }
                }
            }
        }
        this.wander(); // No food found, wander
    }
    
    findMate(mapGenerator) {
        // Look for animals of same species nearby
        const potentialMates = mapGenerator.animals.filter(animal => 
            animal.species.name === this.species.name &&
            animal.id !== this.id &&
            animal.reproductionUrge > 60 &&
            animal.reproductionCooldown === 0 &&
            Math.abs(animal.x - this.x) <= 5 &&
            Math.abs(animal.y - this.y) <= 5
        );
        
        if (potentialMates.length > 0) {
            const mate = potentialMates[0];
            this.targetX = mate.x;
            this.targetY = mate.y;
            
            // Try to reproduce if very close
            if (Math.abs(this.x - mate.x) <= 1 && Math.abs(this.y - mate.y) <= 1) {
                this.reproduce(mate, mapGenerator);
            }
        } else {
            this.wander();
        }
    }
    
    reproduce(mate, mapGenerator) {
        if (Math.random() < this.species.reproductionRate) {
            // Create offspring
            const babyX = this.x + Math.floor(Math.random() * 3) - 1;
            const babyY = this.y + Math.floor(Math.random() * 3) - 1;
            
            if (this.isValidPosition(babyX, babyY, mapGenerator)) {
                const baby = new Animal(babyX, babyY, this.species);
                baby.age = 0.1; // Start as baby
                mapGenerator.animals.push(baby);
                
                // Reset reproduction urges and set cooldown
                this.reproductionUrge = 0;
                this.reproductionCooldown = 200 + Math.floor(Math.random() * 100);
                mate.reproductionUrge = 0;
                mate.reproductionCooldown = 200 + Math.floor(Math.random() * 100);
                
                mapGenerator.logEvent(`🐣 ${this.species.name} offspring born near (${babyX}, ${babyY})`, 'birth');
            }
        }
    }
    
    wander() {
        // Random movement
        if (Math.random() < 0.3) {
            this.targetX = this.x + Math.floor(Math.random() * 3) - 1;
            this.targetY = this.y + Math.floor(Math.random() * 3) - 1;
        }
    }
    
    move(mapGenerator) {
        if (this.moveTimer > 0) {
            this.moveTimer--;
            return;
        }
        
        this.moveTimer = this.moveDelay;
        
        // Move towards target
        if (this.targetX !== this.x) {
            const newX = this.x + (this.targetX > this.x ? 1 : -1);
            if (this.isValidPosition(newX, this.y, mapGenerator)) {
                this.x = newX;
            }
        }
        
        if (this.targetY !== this.y) {
            const newY = this.y + (this.targetY > this.y ? 1 : -1);
            if (this.isValidPosition(this.x, newY, mapGenerator)) {
                this.y = newY;
            }
        }
        
        // Consume food if on appropriate terrain
        const currentTerrain = mapGenerator.getTerrain(this.x, this.y);
        if (this.species.preferredTerrain.includes(currentTerrain) && this.hunger > 0) {
            this.hunger = Math.max(0, this.hunger - 10);
            this.health = Math.min(100, this.health + 2);
            this.energy = Math.min(100, this.energy + 5);
        }
    }
    
    isValidPosition(x, y, mapGenerator) {
        return x >= 0 && x < mapGenerator.mapSize && 
               y >= 0 && y < mapGenerator.mapSize && 
               this.species.walkableTerrain.includes(mapGenerator.getTerrain(x, y));
    }
    
    die(mapGenerator, cause) {
        // Remove from animals array
        const index = mapGenerator.animals.indexOf(this);
        if (index > -1) {
            mapGenerator.animals.splice(index, 1);
        }
        
        // Create meat resource if hunted
        if (cause === 'hunted') {
            mapGenerator.addResource(this.x, this.y, 'meat');
            mapGenerator.addResource(this.x, this.y, 'leather');
        }
        
        mapGenerator.logEvent(`💀 ${this.species.name} died from ${cause} at (${this.x}, ${this.y})`, 'death');
    }
}

// Animal species definitions
const ANIMAL_SPECIES = {
    rabbit: {
        name: 'Rabbit',
        symbol: '🐰',
        color: '#8B4513',
        size: 0.6,
        maxAge: 15,
        reproductionRate: 0.7,
        flightResponse: 0.9,
        speed: 2,
        preferredTerrain: ['grass'],
        walkableTerrain: ['grass', 'beach'],
        spawnWeight: 40
    },
    deer: {
        name: 'Deer',
        symbol: '🦌',
        color: '#654321',
        size: 1.2,
        maxAge: 25,
        reproductionRate: 0.4,
        flightResponse: 0.8,
        speed: 3,
        preferredTerrain: ['grass', 'forest'],
        walkableTerrain: ['grass', 'forest', 'beach'],
        spawnWeight: 20
    },
    bird: {
        name: 'Bird',
        symbol: '🐦',
        color: '#4169E1',
        size: 0.4,
        maxAge: 12,
        reproductionRate: 0.6,
        flightResponse: 0.95,
        speed: 4,
        preferredTerrain: ['forest', 'grass'],
        walkableTerrain: ['grass', 'forest', 'beach'],  // Removed water - birds shouldn't get stuck in water
        spawnWeight: 30
    },
    boar: {
        name: 'Boar',
        symbol: '🐗',
        color: '#2F2F2F',
        size: 1.0,
        maxAge: 20,
        reproductionRate: 0.3,
        flightResponse: 0.3, // More aggressive, less likely to flee
        speed: 1,
        preferredTerrain: ['forest'],
        walkableTerrain: ['grass', 'forest'],
        spawnWeight: 10
    }
};

// MapGenerator class - manages the game world, simulation, and rendering
class MapGenerator {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.mapSize = 100;
        this.tileSize = 16;
        this.zoom = 1.0;
        this.offsetX = 0;
        this.offsetY = 0;
        this.showGrid = false;
        this.isDragging = false;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        
        // Simulation control
        this.simulationRunning = true;
        this.simulationSpeed = 2000;
        this.aiUpdateInterval = null;
        this.renderInterval = null;
        
        // World state tracking
        this.currentDay = 1;
        this.dayDuration = 60000;
        this.lastDayUpdate = Date.now();
        this.worldEvents = [];
        this.maxEventLogSize = 50;
        
        // Player position (DISABLED for now)
        this.playerX = Math.floor(this.mapSize / 2);
        this.playerY = Math.floor(this.mapSize / 2);
        this.playerEnabled = false;
        
        // Define terrain constants
        this.TERRAIN = {
            WATER: 0,
            BEACH: 1,
            GRASS: 2,
            FOREST: 3,
            MOUNTAIN: 4,
            CAVE: 5
        };
        
        // Terrain properties
        this.TERRAIN_PROPS = {
            [this.TERRAIN.WATER]: { walkable: false, name: 'Water', color: '#3498db' },
            [this.TERRAIN.BEACH]: { walkable: true, name: 'Beach', color: '#f4d03f' },
            [this.TERRAIN.GRASS]: { walkable: true, name: 'Grass', color: '#27ae60' },
            [this.TERRAIN.FOREST]: { walkable: false, name: 'Forest', color: '#1e8449' },
            [this.TERRAIN.MOUNTAIN]: { walkable: false, name: 'Mountain', color: '#85929e' },
            [this.TERRAIN.CAVE]: { walkable: true, name: 'Cave', color: '#2c2c2c' }
        };
        
        // Resource types
        this.RESOURCES = {
            BERRIES: 'berries',
            HERBS: 'herbs', 
            WOOD: 'wood',
            STONE: 'stone',
            WATER: 'water',
            FISH: 'fish',
            IRON: 'iron',
            SAND: 'sand'
        };
        
        // Initialize map grid and NPCs
        this.generateMap();
        this.setupUIEventHandlers();
        
        // Initialize advanced systems
        this.initializeAdvancedSystems();
    }
    
    // Initialize advanced systems like multi-agent coordination etc.
    initializeAdvancedSystems() {
        // Initialize Multi-Agent Coordination System
        this.multiAgentCoordination = new MultiAgentCoordination(this);
        
        // Initialize Testing Framework  
        this.testingFramework = new TestingFramework(this);
        
        // Initialize UI Enhancements
        this.uiEnhancements = new UIEnhancements(this);
        
        // Initialize System Integration  
        this.systemIntegration = new SystemIntegration(this);
        
        // Initialize Performance Monitor
        this.performanceMonitor = new PerformanceMonitor(this);
    }
    
    // Determine what resource we need for current projects/goals
    determineNeededResource(mapGenerator) {
        // Check if we're low on essential resources for future needs
        const waterCount = this.inventory.filter(item => item.type === 'water').length;
        const foodCount = this.inventory.filter(item => ['berries', 'herbs', 'meat'].includes(item.type)).length;
        
        if (waterCount < 2) {
            const waterLocation = this.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator);
            return {
                type: 'water',
                searchArea: waterLocation || { x: this.x + Math.random() * 20 - 10, y: this.y + Math.random() * 20 - 10 }
            };
        }
        
        if (foodCount < 3) {
            return {
                type: 'food sources',
                searchArea: this.findGoodForagingArea(mapGenerator)
            };
        }
        
        return null;
    }
    
    // Find good foraging area for food
    findGoodForagingArea(mapGenerator) {
        // Look for forest areas which typically have berries and herbs
        for (let radius = 3; radius <= 15; radius += 3) {
            for (let dx = -radius; dx <= radius; dx++) {
                for (let dy = -radius; dy <= radius; dy++) {
                    const x = this.x + dx;
                    const y = this.y + dy;
                    if (x >= 0 && x < mapGenerator.mapSize && y >= 0 && y < mapGenerator.mapSize) {
                        if (mapGenerator.getTerrain(x, y) === 'forest') {
                            return { x, y };
                        }
                    }
                }
            }
        }
        // Fallback to random nearby area
        return { 
            x: Math.max(0, Math.min(mapGenerator.mapSize - 1, this.x + Math.random() * 10 - 5)),
            y: Math.max(0, Math.min(mapGenerator.mapSize - 1, this.y + Math.random() * 10 - 5))
        };
    }
    
    // Check if we should scout for settlement
    shouldScoutForSettlement(mapGenerator) {
        // Only scout if we're doing well and thinking about expansion
        return this.experiencePoints > 50 && this.health > 80 && 
               Object.values(this.needs).every(need => need > 70);
    }
    
    // Find potential settlement site
    findPotentialSettlementSite(mapGenerator) {
        // Look for areas with nearby water and resources
        const radius = 20;
        let bestSite = null;
        let bestScore = 0;
        
        for (let attempts = 0; attempts < 10; attempts++) {
            const x = Math.max(radius, Math.min(mapGenerator.mapSize - radius, 
                               this.x + Math.random() * radius * 2 - radius));
            const y = Math.max(radius, Math.min(mapGenerator.mapSize - radius,
                               this.y + Math.random() * radius * 2 - radius));
            
            const score = this.evaluateSettlementSite(x, y, mapGenerator);
            if (score > bestScore) {
                bestScore = score;
                bestSite = { x, y };
            }
        }
        
        return bestSite || { x: this.x + 10, y: this.y + 10 };
    }
    
    // Evaluate settlement site quality
    evaluateSettlementSite(x, y, mapGenerator) {
        let score = 0;
        const checkRadius = 5;
        
        // Check for nearby water
        if (this.findNearestTerrain(x, y, mapGenerator.TERRAIN.WATER, checkRadius)) {
            score += 3;
        }
        
        // Check for diverse terrain
        const terrainTypes = new Set();
        for (let dx = -checkRadius; dx <= checkRadius; dx++) {
            for (let dy = -checkRadius; dy <= checkRadius; dy++) {
                const checkX = x + dx;
                const checkY = y + dy;
                if (checkX >= 0 && checkX < mapGenerator.mapSize && 
                    checkY >= 0 && checkY < mapGenerator.mapSize) {
                    terrainTypes.add(mapGenerator.getTerrain(checkX, checkY));
                }
            }
        }
        score += terrainTypes.size; // More terrain diversity = better
        
        return score;
    }
    
    // Set systematic exploration target for area mapping
    setSystematicExplorationTarget(mapGenerator) {
        if (!this.systematicExploration) {
            this.systematicExploration = {
                gridSize: 10,
                currentGridX: 0,
                currentGridY: 0
            };
        }
        
        const grid = this.systematicExploration;
        const targetX = (grid.currentGridX * grid.gridSize) + (grid.gridSize / 2);
        const targetY = (grid.currentGridY * grid.gridSize) + (grid.gridSize / 2);
        
        this.targetX = Math.max(0, Math.min(mapGenerator.mapSize - 1, targetX));
        this.targetY = Math.max(0, Math.min(mapGenerator.mapSize - 1, targetY));
        
        // Advance to next grid square
        grid.currentGridX++;
        if (grid.currentGridX * grid.gridSize >= mapGenerator.mapSize) {
            grid.currentGridX = 0;
            grid.currentGridY++;
            if (grid.currentGridY * grid.gridSize >= mapGenerator.mapSize) {
                grid.currentGridY = 0; // Restart systematic exploration
            }
        }
        
        console.log(`[DEBUG] ${this.name} systematic exploration target: grid (${grid.currentGridX}, ${grid.currentGridY}) = (${this.targetX}, ${this.targetY})`);
    }
    
    // Complete exploration goal and record discoveries
    completeExplorationGoal(mapGenerator) {
        if (!this.explorationGoal) return;
        
        const goal = this.explorationGoal;
        console.log(`[DEBUG] ${this.name} completing exploration goal: ${goal.purpose}`);
        
        // Mark area as explored
        if (this.explorationMemory) {
            const areaKey = `${Math.floor(this.x / 5)}_${Math.floor(this.y / 5)}`;
            this.explorationMemory.exploredAreas.add(areaKey);
        }
        
        // Record discoveries based on goal type and add thoughts
        switch (goal.completionCriteria) {
            case 'reach_and_survey':
                this.surveyCurrentArea(mapGenerator);
                this.addThought(`I've successfully mapped this area. The terrain here is ${mapGenerator.getTerrainName(this.x, this.y)}.`);
                break;
            case 'resource_found':
                this.checkForResourceDiscovery(mapGenerator, goal);
                this.addThought(`I've completed my search for resources in this area.`);
                break;
            case 'site_evaluated':
                this.evaluateCurrentSettlementSite(mapGenerator);
                break;
            case 'area_mapped':
                this.recordAreaMapping(mapGenerator);
                break;
        }
        
        // Add accomplishment thought
        this.addThought(`I completed my exploration goal: ${goal.purpose}. This area is now mapped.`);
        
        // Clear the exploration goal
        this.explorationGoal = null;
    }
    
    // Survey current area for resources and terrain
    surveyCurrentArea(mapGenerator) {
        const surveyRadius = 3;
        const discoveries = [];
        
        for (let dx = -surveyRadius; dx <= surveyRadius; dx++) {
            for (let dy = -surveyRadius; dy <= surveyRadius; dy++) {
                const x = this.x + dx;
                const y = this.y + dy;
                
                if (x >= 0 && x < mapGenerator.mapSize && y >= 0 && y < mapGenerator.mapSize) {
                    const terrain = mapGenerator.getTerrain(x, y);
                    const resource = mapGenerator.resources[y] && mapGenerator.resources[y][x];
                    
                    if (resource && resource.quantity > 0) {
                        discoveries.push(`${resource.type} at (${x}, ${y})`);
                        // Remember resource location
                        if (this.explorationMemory) {
                            this.explorationMemory.resourceLocations.set(`${x}_${y}`, {
                                type: resource.type,
                                quantity: resource.quantity,
                                discovered: Date.now()
                            });
                        }
                    }
                }
            }
        }
        
        if (discoveries.length > 0) {
            this.addThought(`My survey revealed: ${discoveries.slice(0, 3).join(', ')}`);
            console.log(`[DEBUG] ${this.name} surveyed area and found: ${discoveries.join(', ')}`);
        }
    }
    
    // Check if we found the resource we were looking for
    checkForResourceDiscovery(mapGenerator, goal) {
        const resource = mapGenerator.resources[this.y] && mapGenerator.resources[this.y][this.x];
        if (resource && resource.quantity > 0) {
            if (goal.purpose.includes(resource.type) || 
                (goal.purpose.includes('food') && ['berries', 'herbs'].includes(resource.type))) {
                this.addThought(`Perfect! I found ${resource.type} exactly where I was searching.`);
                console.log(`[DEBUG] ${this.name} successfully found target resource: ${resource.type}`);
            }
        }
    }
    
    // Evaluate current location as potential settlement site
    evaluateCurrentSettlementSite(mapGenerator) {
        const score = this.evaluateSettlementSite(this.x, this.y, mapGenerator);
        
        if (score >= 5) {
            this.addThought(`This location looks promising for a settlement - good access to water and resources.`);
            if (this.explorationMemory) {
                this.explorationMemory.interestingLocations.push({
                    type: 'settlement_site',
                    x: this.x,
                    y: this.y,
                    score: score,
                    discovered: Date.now()
                });
            }
        } else {
            this.addThought(`This area isn't ideal for settlement - limited resources nearby.`);
        }
    }
    
    // Record systematic area mapping
    recordAreaMapping(mapGenerator) {
        this.addThought(`I've systematically mapped this section of territory.`);
        // The area is already marked as explored in completeExplorationGoal
    }
    
    // ==================== ADVANCED CIVILIZATION-BUILDING METHODS ====================
    
    // Establish a workshop for tool creation and innovation
    async establishWorkshop(mapGenerator) {
        this.addThought("I should establish a dedicated workshop area for creating and improving tools.");
        
        // Find a good location for the workshop
        const workshopSite = this.findWorkshopSite(mapGenerator);
        if (workshopSite) {
            this.targetX = workshopSite.x;
            this.targetY = workshopSite.y;
            
            // Create workshop data structure
            if (!this.civilizationProgress) {
                this.civilizationProgress = {};
            }
            
            this.civilizationProgress.workshop = {
                location: { x: workshopSite.x, y: workshopSite.y },
                established: Date.now(),
                tools: [],
                efficiency: 1.0
            };
            
            this.addThought(`I've established a workshop at (${workshopSite.x}, ${workshopSite.y}). This will help me create better tools.`);
            
            mapGenerator.logEvent(
                `${this.name} established a workshop - tool creation efficiency increased!`,
                'innovation'
            );
        }
    }
    
    // Build storage facility for resource management
    async buildStorageFacility(mapGenerator) {
        this.addThought("I need a proper storage facility to organize and preserve resources.");
        
        const storageSite = this.findStorageSite(mapGenerator);
        if (storageSite) {
            this.targetX = storageSite.x;
            this.targetY = storageSite.y;
            
            if (!this.civilizationProgress) {
                this.civilizationProgress = {};
            }
            
            this.civilizationProgress.storage = {
                location: { x: storageSite.x, y: storageSite.y },
                capacity: 20, // Can store more items
                preservation: 1.2, // Items last 20% longer
                established: Date.now()
            };
            
            this.addThought(`I've built a storage facility. Resources will be better preserved here.`);
            
            mapGenerator.logEvent(
                `${this.name} built a storage facility - resource management improved!`,
                'innovation'
            );
        }
    }
    
    // Create tool cache for community use
    async createToolCache(mapGenerator) {
        this.addThought("I should create a shared tool cache that everyone can use.");
        
        const cacheItems = this.selectToolsForCache();
        if (cacheItems.length > 0) {
            if (!mapGenerator.communityResources) {
                mapGenerator.communityResources = {
                    toolCache: [],
                    sharedKnowledge: new Map(),
                    communityProjects: []
                };
            }
            
            // Move some tools to community cache
            cacheItems.forEach(item => {
                mapGenerator.communityResources.toolCache.push({
                    ...item,
                    contributor: this.name,
                    contributed: Date.now()
                });
                this.removeFromInventory(item.type, 1);
            });
            
            this.addThought(`I've contributed ${cacheItems.length} tools to the community cache. Others can use them now.`);
            
            mapGenerator.logEvent(
                `${this.name} created a community tool cache with ${cacheItems.length} items!`,
                'social'
            );
        }
    }
    
    // Innovate new technique by combining existing knowledge
    async innovateNewTechnique(mapGenerator) {
        this.addThought("I should try to innovate a new technique by combining what I've learned.");
        
        const existingTechniques = Array.from(this.knowledge.techniques.keys());
        if (existingTechniques.length >= 2) {
            // Combine two random techniques
            const tech1 = existingTechniques[Math.floor(Math.random() * existingTechniques.length)];
            const tech2 = existingTechniques[Math.floor(Math.random() * existingTechniques.length)];
            
            if (tech1 !== tech2) {
                const newTechnique = this.generateInnovativeTechnique(tech1, tech2);
                
                if (newTechnique && !this.knowledge.techniques.has(newTechnique.name)) {
                    this.knowledge.techniques.set(newTechnique.name, {
                        ...newTechnique,
                        discovered: Date.now(),
                        basedOn: [tech1, tech2],
                        innovation: true
                    });
                    
                    this.addThought(`Brilliant! I've innovated a new technique: ${newTechnique.name}!`);
                    
                    mapGenerator.logEvent(
                        `🧠 ${this.name} innovated the technique: ${newTechnique.name}!`,
                        'innovation',
                        this,
                        true // highlight this achievement
                    );
                    
                    this.experiencePoints += 15; // Big bonus for innovation
                }
            }
        }
    }
    
    // Combine existing knowledge to create new insights
    async combineKnowledge(mapGenerator) {
        this.addThought("I should analyze all my knowledge to find new connections and insights.");
        
        const experiments = Array.from(this.knowledge.experiments.entries());
        const techniques = Array.from(this.knowledge.techniques.entries());
        
        if (experiments.length >= 3 && techniques.length >= 2) {
            // Analyze patterns and create new knowledge
            const insight = this.generateKnowledgeInsight(experiments, techniques);
            
            if (insight) {
                if (!this.knowledge.insights) {
                    this.knowledge.insights = new Map();
                }
                
                this.knowledge.insights.set(insight.name, {
                    ...insight,
                    discovered: Date.now(),
                    confidence: 0.8
                });
                
                this.addThought(`I've gained a new insight: ${insight.description}`);
                
                mapGenerator.logEvent(
                    `💡 ${this.name} discovered new insight: ${insight.name}`,
                    'innovation'
                );
            }
        }
    }
    
    // Plan settlement expansion for the community
    async planSettlementExpansion(mapGenerator) {
        this.addThought("Our community is growing. I should plan for settlement expansion.");
        
        const expansionSites = this.identifyExpansionSites(mapGenerator);
        
        if (expansionSites.length > 0) {
            if (!mapGenerator.settlementPlan) {
                mapGenerator.settlementPlan = {
                    expansionSites: [],
                    plannedBy: this.name,
                    plannedAt: Date.now(),
                    priority: 'medium'
                };
            }
            
            expansionSites.forEach(site => {
                mapGenerator.settlementPlan.expansionSites.push(site);
            });
            
            this.addThought(`I've identified ${expansionSites.length} potential expansion sites for our settlement.`);
            
            mapGenerator.logEvent(
                `🏘️ ${this.name} planned settlement expansion with ${expansionSites.length} new sites!`,
                'social'
            );
        }
    }
    
    // Establish territory boundaries and resource claims
    async establishTerritory(mapGenerator) {
        this.addThought("We should establish clear territorial boundaries and resource claims.");
        
        const territory = this.defineTerritory(mapGenerator);
        
        if (territory) {
            if (!mapGenerator.territorialClaims) {
                mapGenerator.territorialClaims = [];
            }
            
            mapGenerator.territorialClaims.push({
                claimedBy: this.name,
                bounds: territory.bounds,
                resources: territory.resources,
                claimedAt: Date.now(),
                type: territory.type
            });
            
            this.addThought(`I've established territorial claims over ${territory.type} with valuable resources.`);
            
            mapGenerator.logEvent(
                `🗺️ ${this.name} established territorial claims over ${territory.type}!`,
                'social'
            );
        }
    }
    
    // Establish cultural traditions
    async establishTraditions(mapGenerator) {
        this.addThought("Our community needs traditions to bind us together and pass down knowledge.");
        
        const tradition = this.createTradition(mapGenerator);
        
        if (tradition) {
            if (!mapGenerator.culturalTraditions) {
                mapGenerator.culturalTraditions = [];
            }
            
            mapGenerator.culturalTraditions.push({
                ...tradition,
                establishedBy: this.name,
                establishedAt: Date.now(),
                followers: [this.name]
            });
            
            this.addThought(`I've established a new tradition: ${tradition.name}. This will help our community.`);
            
            mapGenerator.logEvent(
                `🎭 ${this.name} established the tradition: ${tradition.name}!`,
                'social'
            );
        }
    }
    
    // Create cultural practices
    async createCulturalPractices(mapGenerator) {
        this.addThought("I should create cultural practices that reflect our community's values and experiences.");
        
        const practice = this.designCulturalPractice(mapGenerator);
        
        if (practice) {
            if (!mapGenerator.culturalPractices) {
                mapGenerator.culturalPractices = [];
            }
            
            mapGenerator.culturalPractices.push({
                ...practice,
                createdBy: this.name,
                createdAt: Date.now(),
                adoption: 0.1 // Initial adoption rate
            });
            
            this.addThought(`I've created a cultural practice: ${practice.name}. I hope others will adopt it.`);
            
            mapGenerator.logEvent(
                `🎨 ${this.name} created cultural practice: ${practice.name}!`,
                'social'
            );
        }
    }
    
    // Plan for future challenges and opportunities
    async planForFuture(mapGenerator) {
        this.addThought("I should think ahead and plan for future challenges and opportunities.");
        
        const futurePlans = this.createFuturePlans(mapGenerator);
        
        if (futurePlans && futurePlans.length > 0) {
            if (!this.longTermPlans) {
                this.longTermPlans = [];
            }
            
            futurePlans.forEach(plan => {
                this.longTermPlans.push({
                    ...plan,
                    plannedAt: Date.now(),
                    status: 'planned'
                });
            });
            
            this.addThought(`I've made ${futurePlans.length} long-term plans to secure our future.`);
            
            mapGenerator.logEvent(
                `🔮 ${this.name} developed ${futurePlans.length} long-term strategic plans!`,
                'innovation'
            );
        }
    }
    
    // Stockpile resources for future needs
    async stockpileResources(mapGenerator) {
        this.addThought("I should stockpile resources for lean times and future projects.");
        
        const stockpileTarget = this.determineStockpileTarget(mapGenerator);
        
        if (stockpileTarget) {
            this.targetX = stockpileTarget.x;
            this.targetY = stockpileTarget.y;
            
            // Initialize stockpile tracking
            if (!this.resourceStockpile) {
                this.resourceStockpile = {
                    location: { x: stockpileTarget.x, y: stockpileTarget.y },
                    resources: new Map(),
                    established: Date.now()
                };
            }
            
            this.addThought(`I'm creating a resource stockpile for future needs. Better to be prepared.`);
            
            mapGenerator.logEvent(
                `📦 ${this.name} established a resource stockpile for community security!`,
                'innovation'
            );
        }
    }
    
    // Prepare for winter or harsh conditions
    async prepareForWinter(mapGenerator) {
        this.addThought("I need to prepare for winter and harsh conditions that may come.");
        
        const winterPrep = this.planWinterPreparations(mapGenerator);
        
        if (winterPrep) {
            if (!this.seasonalPreparations) {
                this.seasonalPreparations = {};
            }
            
            this.seasonalPreparations.winter = {
                ...winterPrep,
                plannedAt: Date.now(),
                progress: 0
            };
            
            this.addThought(`I've planned comprehensive winter preparations. We'll be ready for harsh conditions.`);
            
            mapGenerator.logEvent(
                `❄️ ${this.name} planned comprehensive winter preparations for the community!`,
                'innovation'
            );
        }
    }
    
    // Mentor a newcomer or less experienced NPC
    async mentorNewcomer(mapGenerator) {
        this.addThought("I should share my knowledge and experience with someone who needs guidance.");
        
        const mentee = this.findPotentialMentee(mapGenerator);
        
        if (mentee) {
            // Transfer some knowledge
            const knowledgeToShare = this.selectKnowledgeToTeach(mentee);
            
            if (knowledgeToShare) {
                this.transferKnowledge(mentee, knowledgeToShare);
                
                this.addThought(`I'm mentoring ${mentee.name} and sharing my knowledge about ${knowledgeToShare.name}.`);
                
                mapGenerator.logEvent(
                    `👨‍🏫 ${this.name} is mentoring ${mentee.name} in ${knowledgeToShare.name}!`,
                    'social'
                );
            }
        }
    }
    
    // Establish formal apprenticeship system
    async establishApprenticeship(mapGenerator) {
        this.addThought("I should establish a formal apprenticeship system to ensure knowledge transfer.");
        
        const apprentice = this.findPotentialApprentice(mapGenerator);
        
        if (apprentice) {
            if (!this.apprenticeships) {
                this.apprenticeships = [];
            }
            
            const apprenticeship = {
                apprentice: apprentice.name,
                master: this.name,
                skill: this.specialization.primaryFocus,
                established: Date.now(),
                progress: 0,
                duration: 30 // 30 days
            };
            
            this.apprenticeships.push(apprenticeship);
            
            // Also add to apprentice
            if (!apprentice.apprenticeships) {
                apprentice.apprenticeships = [];
            }
            apprentice.apprenticeships.push(apprenticeship);
            
            this.addThought(`I've established a formal apprenticeship with ${apprentice.name} in ${this.specialization.primaryFocus}.`);
            
            mapGenerator.logEvent(
                `🎓 ${this.name} established apprenticeship with ${apprentice.name} in ${this.specialization.primaryFocus}!`,
                'social'
            );
        }
    }
    
    // ==================== HELPER METHODS FOR CIVILIZATION BUILDING ====================
    
    // Find good location for workshop
    findWorkshopSite(mapGenerator) {
        // Look for a flat area near resources but safe from water
        for (let radius = 2; radius <= 8; radius++) {
            for (let angle = 0; angle < 8; angle++) {
                const x = Math.round(this.x + radius * Math.cos(angle * Math.PI / 4));
                const y = Math.round(this.y + radius * Math.sin(angle * Math.PI / 4));
                
                if (x >= 0 && x < mapGenerator.mapSize && y >= 0 && y < mapGenerator.mapSize) {
                    const terrain = mapGenerator.getTerrain(x, y);
                    if (terrain === 'grass') {
                        return { x, y };
                    }
                }
            }
        }
        return { x: this.x + 2, y: this.y + 2 }; // Fallback
    }
    
    // Find good location for storage
    findStorageSite(mapGenerator) {
        // Similar to workshop but prioritize dry, elevated areas
        return this.findWorkshopSite(mapGenerator); // Simple implementation
    }
    
    // Select tools to contribute to community cache
    selectToolsForCache() {
        return this.inventory.filter(item => 
            ['spear', 'stone_axe', 'sharp_stone'].includes(item.type) &&
            this.inventory.filter(i => i.type === item.type).length > 1
        ).slice(0, 2); // Contribute up to 2 duplicate tools
    }
    
    // Generate innovative technique by combining existing ones
    generateInnovativeTechnique(tech1, tech2) {
        const combinations = {
            'stone_knapping+fire_making': {
                name: 'heat_treatment',
                description: 'Heating stones in fire to make them easier to knap',
                effectiveness: 85,
                difficulty: 'medium'
            },
            'spear_crafting+sharp_stone_making': {
                name: 'advanced_spear',
                description: 'Creating spears with specially crafted stone points',
                effectiveness: 90,
                difficulty: 'hard'
            },
            'fire_making+food_preparation': {
                name: 'cooking_techniques',
                description: 'Advanced methods for cooking and preserving food',
                effectiveness: 80,
                difficulty: 'medium'
            },
            'shelter_building+fire_making': {
                name: 'heated_shelter',
                description: 'Building shelters with integrated heating systems',
                effectiveness: 88,
                difficulty: 'hard'
            }
        };
        
        const comboKey1 = `${tech1}+${tech2}`;
        const comboKey2 = `${tech2}+${tech1}`;
        
        return combinations[comboKey1] || combinations[comboKey2] || {
            name: `combined_${tech1.split('_')[0]}_${tech2.split('_')[0]}`,
            description: `Innovative combination of ${tech1.replace('_', ' ')} and ${tech2.replace('_', ' ')}`,
            effectiveness: 70 + Math.random() * 20,
            difficulty: 'medium'
        };
    }
    
    // Generate knowledge insight from experiments and techniques
    generateKnowledgeInsight(experiments, techniques) {
        const insights = [
            {
                name: 'resource_efficiency',
                description: 'Understanding how to use resources more efficiently based on past experiments'
            },
            {
                name: 'seasonal_patterns',
                description: 'Recognizing seasonal patterns in resource availability and weather'
            },
            {
                name: 'social_cooperation',
                description: 'Understanding how cooperation improves survival and achievement'
            },
            {
                name: 'innovation_principles',
                description: 'Recognizing patterns in what makes innovations successful'
            }
        ];
        
        return insights[Math.floor(Math.random() * insights.length)];
    }
    
    // Identify potential expansion sites
    identifyExpansionSites(mapGenerator) {
        const sites = [];
        const searchRadius = 15;
        
        for (let attempts = 0; attempts < 5; attempts++) {
            const x = Math.max(5, Math.min(mapGenerator.mapSize - 5, 
                               this.x + Math.random() * searchRadius * 2 - searchRadius));
            const y = Math.max(5, Math.min(mapGenerator.mapSize - 5,
                               this.y + Math.random() * searchRadius * 2 - searchRadius));
            
            const score = this.evaluateSettlementSite(x, y, mapGenerator);
            if (score >= 4) {
                sites.push({
                    x: Math.round(x),
                    y: Math.round(y),
                    score,
                    type: 'expansion_site'
                });
            }
        }
        
        return sites;
    }
    
    // Define territory boundaries
    defineTerritory(mapGenerator) {
        const territoryRadius = 8;
        const centerX = this.x;
        const centerY = this.y;
        
        // Count resources in territory
        const resources = [];
        for (let x = centerX - territoryRadius; x <= centerX + territoryRadius; x++) {
            for (let y = centerY - territoryRadius; y <= centerY + territoryRadius; y++) {
                if (x >= 0 && x < mapGenerator.mapSize && y >= 0 && y < mapGenerator.mapSize) {
                    const resource = mapGenerator.resources[y] && mapGenerator.resources[y][x];
                    if (resource && resource.quantity > 0) {
                        resources.push({ x, y, type: resource.type, quantity: resource.quantity });
                    }
                }
            }
        }
        
        if (resources.length >= 3) {
            return {
                bounds: {
                    minX: centerX - territoryRadius,
                    maxX: centerX + territoryRadius,
                    minY: centerY - territoryRadius,
                    maxY: centerY + territoryRadius
                },
                resources,
                type: 'resource_territory'
            };
        }
        
        return null;
    }
    
    // Create cultural tradition
    createTradition(mapGenerator) {
        const traditions = [
            {
                name: 'knowledge_sharing_circle',
                description: 'Regular gatherings to share knowledge and techniques',
                frequency: 'weekly',
                benefits: ['knowledge_transfer', 'social_bonding']
            },
            {
                name: 'innovation_celebration',
                description: 'Celebrating new discoveries and innovations',
                frequency: 'when_discovered',
                benefits: ['innovation_encouragement', 'community_pride']
            },
            {
                name: 'resource_blessing',
                description: 'Ritual appreciation for successful harvests and finds',
                frequency: 'seasonal',
                benefits: ['resource_awareness', 'gratitude']
            },
            {
                name: 'mentor_recognition',
                description: 'Acknowledging those who teach and guide others',
                frequency: 'monthly',
                benefits: ['education_incentive', 'respect_hierarchy']
            }
        ];
        
        return traditions[Math.floor(Math.random() * traditions.length)];
    }
    
    // Design cultural practice
    designCulturalPractice(mapGenerator) {
        const practices = [
            {
                name: 'morning_planning_ritual',
                description: 'Starting each day by setting intentions and goals',
                type: 'daily_practice',
                impact: 'productivity'
            },
            {
                name: 'evening_reflection',
                description: 'Ending each day by reflecting on lessons learned',
                type: 'daily_practice',
                impact: 'wisdom_accumulation'
            },
            {
                name: 'collaborative_problem_solving',
                description: 'Approaching challenges as a community effort',
                type: 'social_practice',
                impact: 'cooperation'
            },
            {
                name: 'innovation_documentation',
                description: 'Recording discoveries and innovations for future generations',
                type: 'knowledge_practice',
                impact: 'knowledge_preservation'
            }
        ];
        
        return practices[Math.floor(Math.random() * practices.length)];
    }
    
    // Create future plans
    createFuturePlans(mapGenerator) {
        const plans = [];
        
        // Infrastructure plans
        if (this.experiencePoints > 40) {
            plans.push({
                type: 'infrastructure',
                name: 'permanent_settlement',
                description: 'Establish a permanent settlement with proper buildings',
                timeframe: 'long_term',
                priority: 'high'
            });
        }
        
        // Population plans
        if (mapGenerator.npcs.length >= 2) {
            plans.push({
                type: 'population',
                name: 'community_growth',
                description: 'Plan for sustainable community growth and expansion',
                timeframe: 'medium_term',
                priority: 'medium'
            });
        }
        
        // Technology plans
        if (this.knowledge.techniques.size >= 3) {
            plans.push({
                type: 'technology',
                name: 'advanced_tools',
                description: 'Develop more sophisticated tools and techniques',
                timeframe: 'short_term',
                priority: 'high'
            });
        }
        
        return plans;
    }
    
    // Determine stockpile target location
    determineStockpileTarget(mapGenerator) {
        // Find a secure location for stockpiling
        return this.findWorkshopSite(mapGenerator); // Use same logic as workshop
    }
    
    // Plan winter preparations
    planWinterPreparations(mapGenerator) {
        return {
            foodStockpile: this.inventory.filter(item => ['berries', 'herbs', 'meat'].includes(item.type)).length,
            fuelStockpile: this.inventory.filter(item => item.type === 'wood').length,
            shelterStrength: this.civilizationProgress?.workshop ? 1.5 : 1.0,
            warmClothing: false, // Could be expanded
            emergencyPlans: ['food_rationing', 'fuel_conservation', 'shelter_sharing']
        };
    }
    
    // Find potential mentee
    findPotentialMentee(mapGenerator) {
        const candidates = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            npc.health > 0 && 
            npc.experiencePoints < this.experiencePoints &&
            Math.abs(npc.x - this.x) <= 6 && 
            Math.abs(npc.y - this.y) <= 6
        );
        
        return candidates.length > 0 ? candidates[0] : null;
    }
    
    // Find potential apprentice
    findPotentialApprentice(mapGenerator) {
        const candidates = mapGenerator.npcs.filter(npc => 
            npc !== this && 
            npc.health > 0 && 
            npc.knowledge.techniques.size < this.knowledge.techniques.size &&
            !npc.apprenticeships?.some(a => a.master === this.name) &&
            Math.abs(npc.x - this.x) <= 4 && 
            Math.abs(npc.y - this.y) <= 4
        );
        
        return candidates.length > 0 ? candidates[0] : null;
    }
    
    // Select knowledge to teach
    selectKnowledgeToTeach(student) {
        const myTechniques = Array.from(this.knowledge.techniques.keys());
        const studentTechniques = Array.from(student.knowledge.techniques.keys());
        
        const teachable = myTechniques.filter(tech => !studentTechniques.includes(tech));
        
        if (teachable.length > 0) {
            const selectedTech = teachable[Math.floor(Math.random() * teachable.length)];
            return {
                name: selectedTech,
                data: this.knowledge.techniques.get(selectedTech)
            };
        }
        
        return null;
    }
    
    // Transfer knowledge to another NPC
    transferKnowledge(recipient, knowledge) {
        if (knowledge && !recipient.knowledge.techniques.has(knowledge.name)) {
            recipient.knowledge.techniques.set(knowledge.name, {
                ...knowledge.data,
                learnedFrom: this.name,
                learnedAt: Date.now()
            });
            
            recipient.addThought(`${this.name} taught me about ${knowledge.name}. This knowledge will be useful!`);
            this.addThought(`I successfully taught ${recipient.name} about ${knowledge.name}.`);
        }
    }
    
    // Setup event handlers for UI interaction  
    setupUIEventHandlers() {
        this.canvas.addEventListener('mousedown', (e) => {
            this.isDragging = true;
        });
        
        this.tileSize = 16;
        this.zoom = 1.0;
        this.offsetX = 0;
        this.offsetY = 0;
        this.showGrid = false;
        this.isDragging = false;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        
        // Simulation control
        this.simulationRunning = true;
        this.simulationSpeed = 2000; // milliseconds between AI updates
        this.aiUpdateInterval = null;
        this.renderInterval = null;
        
        // World state tracking
        this.currentDay = 1;
        this.dayDuration = 60000; // 1 minute = 1 day
        this.lastDayUpdate = Date.now();
        this.worldEvents = [];
        this.maxEventLogSize = 50;
        
        // Player position and movement (DISABLED for now)
        this.playerX = Math.floor(this.mapSize / 2);
        this.playerY = Math.floor(this.mapSize / 2);
        this.playerEnabled = false; // Disable player character
        
        // Map scrolling
        this.keysPressed = new Set();
        this.scrollSpeed = 10; // Pixels to scroll per key press
        
        // Environmental pressure and scarcity systems
        this.environmentalPressures = {
            currentSeason: 'spring', // spring, summer, autumn, winter
            daysSinceSeasonChange: 0,
            seasonLength: 60, // days per season
            populationPressure: 1.0, // multiplier for resource consumption
            totalResourcesGenerated: 0,
            totalResourcesConsumed: 0,
            scarcityEvents: [], // Droughts, storms, resource depletion
            abundance: new Map() // Track abundance/scarcity of each resource type
        };
        
        // Initialize resource abundance tracking
        const resourceTypes = ['berries', 'herbs', 'meat', 'water', 'wood', 'stone', 'iron'];
        resourceTypes.forEach(type => {
            this.environmentalPressures.abundance.set(type, {
                available: 0,
                consumed: 0,
                trend: 'stable', // growing, stable, declining, scarce
                scarcityLevel: 0 // 0 = abundant, 1 = very scarce
            });
        });

        // NPCs
        this.npcs = [];
        this.selectedNPC = null;
        
        // Animals ecosystem
        this.animals = [];
        this.animalSpawnTimer = 0;
        
        // Buildings and structures
        this.buildings = []; // Will store constructed buildings
        this.buildingSites = []; // Active construction projects
        
        // Terrain types
        this.TERRAIN = {
            WATER: 0,
            BEACH: 1,
            GRASS: 2,
            FOREST: 3,
            MOUNTAIN: 4,
            CAVE: 5
        };
        
        // Terrain properties
        this.TERRAIN_PROPS = {
            [this.TERRAIN.WATER]: { walkable: false, name: 'Water', color: '#3498db' },
            [this.TERRAIN.BEACH]: { walkable: true, name: 'Beach', color: '#f4d03f' },
            [this.TERRAIN.GRASS]: { walkable: true, name: 'Grass', color: '#27ae60' },
            [this.TERRAIN.FOREST]: { walkable: false, name: 'Forest', color: '#1e8449' },
            [this.TERRAIN.MOUNTAIN]: { walkable: false, name: 'Mountain', color: '#85929e' },
            [this.TERRAIN.CAVE]: { walkable: true, name: 'Cave', color: '#2c2c2c' }
        };
        
        // Resource types - Basic (always available)
        this.RESOURCES = {
            // Basic survival resources
            WATER: 'water',
            WOOD: 'wood',
            STONE: 'stone',
            BERRIES: 'berries',
            HERBS: 'herbs',
            FISH: 'fish',
            SAND: 'sand',
            
            // Basic minerals (surface level)
            IRON: 'iron',
            CLAY: 'clay',
            FLINT: 'flint',
            
            // Advanced materials (require tech to access)
            COPPER: 'copper',           // Requires mining tools
            TIN: 'tin',                 // Requires mining tools
            BRONZE: 'bronze',           // Requires smelting (copper + tin)
            COAL: 'coal',               // Requires deep mining
            SILVER: 'silver',           // Requires advanced mining
            GOLD: 'gold',               // Requires advanced mining
            
            // Processed resources (require specific techniques)
            LEATHER: 'leather',         // Requires tanning (from hunting)
            ROPE: 'rope',               // Requires weaving (from plant fibers)
            CLOTH: 'cloth',             // Requires textile work
            POTTERY: 'pottery',         // Requires kiln + clay
            GLASS: 'glass',             // Requires furnace + sand
            CHARCOAL: 'charcoal',       // Requires controlled burning
            
            // Agricultural resources (require farming)
            GRAIN: 'grain',             // Requires agriculture
            VEGETABLES: 'vegetables',   // Requires farming
            SEEDS: 'seeds',             // Requires plant knowledge
            
            // Advanced materials
            STEEL: 'steel',             // Requires advanced metallurgy
            GEMS: 'gems',               // Requires deep mining + cutting
            MARBLE: 'marble',           // Requires quarrying
            OBSIDIAN: 'obsidian'        // Requires volcanic area access
        };
        
        // Tech dependencies - what's needed to access certain resources
        this.RESOURCE_TECH_DEPS = {
            copper: ['mining_tool'],
            tin: ['mining_tool'],
            bronze: ['smelting', 'copper', 'tin'],
            coal: ['deep_mining_tool'],
            silver: ['advanced_mining'],
            gold: ['advanced_mining'],
            leather: ['tanning', 'hunting'],
            rope: ['fiber_weaving'],
            cloth: ['textile_work'],
            pottery: ['kiln', 'clay'],
            glass: ['furnace', 'sand'],
            charcoal: ['controlled_burning'],
            grain: ['agriculture'],
            vegetables: ['farming'],
            seeds: ['plant_cultivation'],
            steel: ['advanced_metallurgy', 'iron', 'coal'],
            gems: ['gem_cutting', 'deep_mining_tool'],
            marble: ['quarrying'],
            obsidian: ['volcanic_access']
        };
        
        // Initialize map and resources
        this.map = [];
        this.resources = []; // Will store resource data for each tile
        this.generateMap();
        this.setupEventListeners();
        if (this.playerEnabled) {
            this.centerCameraOnPlayer();
        }
        this.render();
        
        // Initialize advanced systems
        this.narrativeEngine = new NarrativeEngine(this);
        this.multiAgentCoordination = new MultiAgentCoordination(this);
        this.testingFramework = new TestingFramework(this);
        this.systemIntegration = new SystemIntegration(this);
        this.performanceMonitor = new PerformanceMonitor(this);
        this.uiEnhancements = new UIEnhancements(this);
        
        // Make UI enhancements globally accessible
        window.uiEnhancements = this.uiEnhancements;
        
        // Start environmental pressure tracking
        this.initializeResourceTracking();
        this.startAnimation();
    }
    
    // === ENVIRONMENTAL PRESSURE SYSTEMS ===
    
    // Initialize resource tracking for scarcity management
    initializeResourceTracking() {
        // Count initial resources available
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const resource = this.resources[y][x];
                if (resource && resource.type && resource.quantity > 0) {
                    const abundance = this.environmentalPressures.abundance.get(resource.type);
                    if (abundance) {
                        abundance.available += resource.quantity;
                        this.environmentalPressures.totalResourcesGenerated += resource.quantity;
                    }
                }
            }
        }
    }
    
    // Update environmental pressures (called each game day)
    updateEnvironmentalPressures() {
        // Only update environmental pressures once per day, not every 100ms!
        if (!this.lastEnvironmentalUpdate || 
            this.currentDay > this.lastEnvironmentalUpdate) {
            
            this.lastEnvironmentalUpdate = this.currentDay;
            this.environmentalPressures.daysSinceSeasonChange++;
            
            // Check for season change
            if (this.environmentalPressures.daysSinceSeasonChange >= this.environmentalPressures.seasonLength) {
                this.advanceSeason();
            }
            
            // Update resource trends and scarcity
            this.updateResourceScarcity();
            
            // Check for environmental events
            this.checkEnvironmentalEvents();
            
            // Apply seasonal effects to resource generation
            this.applySeasonalEffects();
        }
    }
    
    // Advance to next season
    advanceSeason() {
        const seasons = ['spring', 'summer', 'autumn', 'winter'];
        const currentIndex = seasons.indexOf(this.environmentalPressures.currentSeason);
        const nextIndex = (currentIndex + 1) % seasons.length;
        
        this.environmentalPressures.currentSeason = seasons[nextIndex];
        this.environmentalPressures.daysSinceSeasonChange = 0;
        
        this.logEvent(
            `Season changes to ${this.environmentalPressures.currentSeason}`,
            'environmental',
            null
        );
        
        // Notify NPCs of seasonal change
        this.npcs.forEach(npc => {
            if (npc.health > 0) {
                npc.addThought(`The season has changed to ${this.environmentalPressures.currentSeason}. I should adapt my strategy.`);
                npc.createEpisodicMemory(
                    `Season changed to ${this.environmentalPressures.currentSeason}`,
                    'seasonal_change',
                    0.7
                );
            }
        });
    }
    
    // Update resource scarcity levels based on consumption vs availability
    updateResourceScarcity() {
        this.environmentalPressures.abundance.forEach((abundance, resourceType) => {
            // Calculate consumption rate
            const consumptionRate = abundance.consumed / Math.max(1, abundance.available);
            
            // Update scarcity level
            if (consumptionRate > 0.8) {
                abundance.scarcityLevel = Math.min(1, abundance.scarcityLevel + 0.1);
                abundance.trend = 'scarce';
            } else if (consumptionRate > 0.5) {
                abundance.scarcityLevel = Math.min(1, abundance.scarcityLevel + 0.05);
                abundance.trend = 'declining';
            } else if (consumptionRate < 0.2) {
                abundance.scarcityLevel = Math.max(0, abundance.scarcityLevel - 0.05);
                abundance.trend = 'growing';
            } else {
                abundance.trend = 'stable';
            }
            
            // Reset consumption tracking
            abundance.consumed = 0;
            abundance.available = 0;
        });
        
        // Recalculate available resources
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const resource = this.resources[y][x];
                if (resource && resource.type && resource.quantity > 0) {
                    const abundance = this.environmentalPressures.abundance.get(resource.type);
                    if (abundance) {
                        abundance.available += resource.quantity;
                    }
                }
            }
        }
    }
    
    // Check for and trigger environmental events
    checkEnvironmentalEvents() {
        // Clean up expired events first
        this.cleanupExpiredEvents();
        
        // Don't allow multiple overlapping events of the same type
        const activeEventTypes = this.environmentalPressures.scarcityEvents.map(e => e.type);
        
        // Random environmental events based on current conditions (reduced frequency)
        if (Math.random() < 0.02 && activeEventTypes.length < 2) { // 2% chance each day, max 2 events
            const eventType = this.selectEnvironmentalEvent();
            if (eventType && !activeEventTypes.includes(eventType)) {
                this.triggerEnvironmentalEvent(eventType);
            }
        }
    }
    
    // Clean up expired environmental events
    cleanupExpiredEvents() {
        const currentDay = this.currentDay;
        const eventsToRemove = [];
        
        this.environmentalPressures.scarcityEvents.forEach((event, index) => {
            const eventStartDay = event.startDay || 0;
            const daysSinceStart = currentDay - eventStartDay;
            
            if (daysSinceStart >= event.duration) {
                eventsToRemove.push(index);
                this.logEvent(
                    `${event.type} ends after ${event.duration} days`,
                    'environmental',
                    null
                );
            }
        });
        
        // Remove expired events (reverse order to maintain indices)
        eventsToRemove.reverse().forEach(index => {
            this.environmentalPressures.scarcityEvents.splice(index, 1);
        });
    }
    
    // Select appropriate environmental event based on current state
    selectEnvironmentalEvent() {
        const events = [];
        
        // Drought more likely in summer
        if (this.environmentalPressures.currentSeason === 'summer') {
            events.push('drought', 'drought'); // Double weight
        }
        
        // Storms more likely in autumn/winter
        if (this.environmentalPressures.currentSeason === 'autumn' || 
            this.environmentalPressures.currentSeason === 'winter') {
            events.push('storm');
        }
        
        // Resource depletion when high population pressure
        if (this.environmentalPressures.populationPressure > 1.5) {
            events.push('resource_depletion');
        }
        
        // Abundance when low pressure and spring
        if (this.environmentalPressures.populationPressure < 0.8 && 
            this.environmentalPressures.currentSeason === 'spring') {
            events.push('abundance');
        }
        
        return events.length > 0 ? events[Math.floor(Math.random() * events.length)] : null;
    }
    
    // Trigger environmental event
    triggerEnvironmentalEvent(eventType) {
        const event = {
            type: eventType,
            startTime: Date.now(),
            startDay: this.currentDay,
            duration: Math.floor(Math.random() * 10 + 5), // 5-14 days
            severity: Math.random() * 0.5 + 0.3 // 30-80% severity
        };
        
        this.environmentalPressures.scarcityEvents.push(event);
        
        switch (eventType) {
            case 'drought':
                this.triggerDrought(event);
                break;
            case 'storm':
                this.triggerStorm(event);
                break;
            case 'resource_depletion':
                this.triggerResourceDepletion(event);
                break;
            case 'abundance':
                this.triggerAbundance(event);
                break;
        }
    }
    
    // Trigger drought event
    triggerDrought(event) {
        this.logEvent(
            `Drought begins! Water and plant resources will be scarce for ${event.duration} days.`,
            'environmental',
            null
        );
        
        // Reduce water and plant resources
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const resource = this.resources[y][x];
                if (resource && (resource.type === 'water' || resource.type === 'berries' || resource.type === 'herbs')) {
                    resource.quantity = Math.floor(resource.quantity * (1 - event.severity));
                }
            }
        }
        
        // Notify NPCs
        this.npcs.forEach(npc => {
            if (npc.health > 0) {
                npc.addThought('A drought has begun. Water and food will be scarce. I need to plan carefully.');
                npc.learning.curiosityTargets.add('water_conservation');
                npc.learning.curiosityTargets.add('food_storage');
            }
        });
    }
    
    // Trigger storm event
    triggerStorm(event) {
        this.logEvent(
            `A severe storm hits! Shelter will be critical for ${event.duration} days.`,
            'environmental',
            null
        );
        
        // NPCs without shelter take health damage
        this.npcs.forEach(npc => {
            if (npc.health > 0 && npc.needs.shelter < 50) {
                const damage = Math.floor(event.severity * 20);
                npc.health = Math.max(0, npc.health - damage);
                npc.addThought(`The storm is hurting me! I lost ${damage} health from exposure.`);
                npc.learning.curiosityTargets.add('shelter_building');
            }
        });
    }
    
    // Trigger resource depletion
    triggerResourceDepletion(event) {
        // Find most consumed resource type
        let mostDepletedType = 'berries';
        let highestConsumption = 0;
        
        this.environmentalPressures.abundance.forEach((abundance, type) => {
            if (abundance.consumed > highestConsumption) {
                highestConsumption = abundance.consumed;
                mostDepletedType = type;
            }
        });
        
        this.logEvent(
            `${mostDepletedType} resources are becoming severely depleted due to overuse!`,
            'environmental',
            null
        );
        
        // Reduce the most consumed resource type
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const resource = this.resources[y][x];
                if (resource && resource.type === mostDepletedType) {
                    resource.quantity = Math.floor(resource.quantity * 0.3); // 70% reduction
                }
            }
        }
        
        // NPCs learn about resource management
        this.npcs.forEach(npc => {
            if (npc.health > 0) {
                npc.addThought(`${mostDepletedType} is becoming very scarce. We've been using too much!`);
                npc.learning.curiosityTargets.add('resource_conservation');
                npc.learning.curiosityTargets.add('alternative_resources');
            }
        });
    }
    
    // Trigger abundance event
    triggerAbundance(event) {
        this.logEvent(
            `Nature flourishes! Resources are abundant for ${event.duration} days.`,
            'environmental',
            null
        );
        
        // Increase all resource quantities
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const resource = this.resources[y][x];
                if (resource && resource.quantity >= 0) {
                    resource.quantity += Math.floor(event.severity * 5);
                }
            }
        }
        
        // NPCs feel optimistic
        this.npcs.forEach(npc => {
            if (npc.health > 0) {
                npc.addThought('Resources are abundant! This is a good time to gather and prepare.');
            }
        });
    }
    
    // Apply seasonal effects to resource generation and consumption
    applySeasonalEffects() {
        const season = this.environmentalPressures.currentSeason;
        
        // Seasonal resource modifiers
        const seasonalEffects = {
            spring: { berries: 1.2, herbs: 1.3, water: 1.1, wood: 1.0, stone: 1.0 },
            summer: { berries: 1.5, herbs: 1.0, water: 0.8, wood: 1.1, stone: 1.0 },
            autumn: { berries: 0.7, herbs: 0.8, water: 1.0, wood: 1.2, stone: 1.0 },
            winter: { berries: 0.3, herbs: 0.4, water: 0.9, wood: 0.8, stone: 1.0 }
        };
        
        const effects = seasonalEffects[season];
        
        // Apply effects with small probability to avoid constant changes
        if (Math.random() < 0.1) { // 10% chance each update
            for (let y = 0; y < this.mapSize; y++) {
                for (let x = 0; x < this.mapSize; x++) {
                    const resource = this.resources[y][x];
                    if (resource && resource.type && effects[resource.type]) {
                        const modifier = effects[resource.type];
                        if (modifier > 1.0 && Math.random() < 0.3) {
                            // Seasonal growth
                            resource.quantity += Math.floor(Math.random() * 2 + 1);
                        } else if (modifier < 1.0 && Math.random() < 0.2) {
                            // Seasonal decline
                            resource.quantity = Math.max(0, resource.quantity - 1);
                        }
                    }
                }
            }
        }
    }
    
    // Track resource consumption by NPCs
    recordResourceConsumption(resourceType, amount) {
        const abundance = this.environmentalPressures.abundance.get(resourceType);
        if (abundance) {
            abundance.consumed += amount;
            this.environmentalPressures.totalResourcesConsumed += amount;
        }
        
        // Update population pressure based on consumption rate
        const totalAvailable = Array.from(this.environmentalPressures.abundance.values())
            .reduce((sum, abundance) => sum + abundance.available, 0);
        const totalConsumed = Array.from(this.environmentalPressures.abundance.values())
            .reduce((sum, abundance) => sum + abundance.consumed, 0);
        
        if (totalAvailable > 0) {
            this.environmentalPressures.populationPressure = totalConsumed / totalAvailable;
        }
    }
    
    // Get current scarcity level for a resource type
    getResourceScarcity(resourceType) {
        const abundance = this.environmentalPressures.abundance.get(resourceType);
        return abundance ? abundance.scarcityLevel : 0;
    }
    
    // Check if resource type is currently scarce
    isResourceScarce(resourceType) {
        return this.getResourceScarcity(resourceType) > 0.6;
    }
    
    startAnimation() {
        // Animate water tiles (always running for visual effect)
        this.renderInterval = setInterval(() => {
            this.render();
            this.updateDayCounter();
        }, 500); // Update every 500ms for water animation
        
        // AI decision making loop - controllable
        this.startSimulation();
    }
    
    startSimulation() {
        if (this.aiUpdateInterval) {
            clearInterval(this.aiUpdateInterval);
        }
        
        if (this.simulationRunning) {
            // Start minimal rendering and time progression loop
            // NO AI calls - purely event-driven
            // Use simulationSpeed but cap it to maintain minimum responsiveness
            const updateInterval = Math.max(50, Math.min(this.simulationSpeed, 500)); // Between 50ms-500ms for good balance
            this.aiUpdateInterval = setInterval(() => {
                this.updateTimeProgression();
                this.updatePassiveSystems(); // Process NPC movement and passive updates
                this.updateAI(); // Process NPCs with needsDecision flag
            }, updateInterval);
            
            // Initial AI update to process NPCs that start with needsDecision = true
            setTimeout(() => {
                this.updateAI();
            }, 100);
            
            console.log('[AI] True event-driven simulation started - AI only on events');
        }
    }
    
    pauseSimulation() {
        this.simulationRunning = false;
        if (this.aiUpdateInterval) {
            clearInterval(this.aiUpdateInterval);
            this.aiUpdateInterval = null;
        }
    }
    
    resumeSimulation() {
        this.simulationRunning = true;
        this.startSimulation();
    }
    
    changeSpeed(newSpeed) {
        this.simulationSpeed = newSpeed;
        if (this.simulationRunning) {
            this.startSimulation(); // Restart with new speed
        }
    }
    
    updateDayCounter() {
        const now = Date.now();
        if (now - this.lastDayUpdate >= this.dayDuration) {
            this.currentDay++;
            this.lastDayUpdate = now;
            
            // Update all NPCs' survival days
            this.npcs.forEach(npc => {
                npc.daysSurvived = this.currentDay - 1;
            });
            
            // Log day transition
            this.logEvent(`🌅 Day ${this.currentDay} begins`, 'world');
            
            document.getElementById('dayCounter').textContent = `Day ${this.currentDay}`;
        }
    }
    
    // Event logging system
    logEvent(message, category = 'general', npc = null, highlight = false) {
        const timestamp = this.formatTime();
        const event = {
            time: timestamp,
            day: this.currentDay,
            message: message,
            category: category,
            npc: npc ? npc.name : null,
            highlight: highlight,  // Special highlighting for inventions
            id: Date.now() + Math.random()
        };
        
        this.worldEvents.unshift(event); // Add to beginning
        
        // Keep only recent events
        if (this.worldEvents.length > this.maxEventLogSize) {
            this.worldEvents = this.worldEvents.slice(0, this.maxEventLogSize);
        }
        
        this.updateEventLog();
    }
    
    formatTime() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
        });
    }
    
    updateEventLog() {
        const eventLogElement = document.getElementById('eventLog');
        if (!eventLogElement) return;
        
        if (this.worldEvents.length === 0) {
            eventLogElement.innerHTML = '<p style="color: #95a5a6; font-style: italic;">No events yet...</p>';
            return;
        }
        
        const eventHtml = this.worldEvents.map(event => {
            let categoryIcon = '';
            let categoryColor = '#ecf0f1';
            
            switch (event.category) {
                case 'discovery':
                    categoryIcon = '🔬';
                    categoryColor = '#f39c12';
                    break;
                case 'survival':
                    categoryIcon = '🆘';
                    categoryColor = '#e74c3c';
                    break;
                case 'tool':
                    categoryIcon = '🔧';
                    categoryColor = '#3498db';
                    break;
                case 'social':
                    categoryIcon = '👥';
                    categoryColor = '#9b59b6';
                    break;
                case 'death':
                    categoryIcon = '💀';
                    categoryColor = '#2c3e50';
                    break;
                case 'world':
                    categoryIcon = '🌍';
                    categoryColor = '#27ae60';
                    break;
                case 'innovation':
                    categoryIcon = '💡';
                    categoryColor = '#f1c40f';
                    break;
                default:
                    categoryIcon = '📝';
            }
            
            // Special styling for highlighted events (inventions)
            const highlightStyle = event.highlight ? 
                'background: linear-gradient(45deg, #ff6b35, #f7931e); border: 2px solid #ffd700; box-shadow: 0 0 15px rgba(255, 215, 0, 0.6); animation: pulse 2s infinite;' : 
                'background-color: rgba(52, 73, 94, 0.3);';
            
            const textStyle = event.highlight ? 
                'color: #000; font-weight: bold; text-shadow: 1px 1px 2px rgba(255,255,255,0.3);' : 
                'color: #ecf0f1;';

            return `
                <div style="margin-bottom: 6px; padding: 4px; ${highlightStyle} border-radius: 3px;">
                    <div style="color: ${event.highlight ? '#000' : categoryColor}; font-size: 10px; ${event.highlight ? 'font-weight: bold;' : ''}">
                        ${categoryIcon} Day ${event.day} • ${event.time}${event.npc ? ` • ${event.npc}` : ''}
                    </div>
                    <div style="${textStyle} margin-top: 2px;">
                        ${event.message}
                    </div>
                </div>
            `;
        }).join('');
        
        eventLogElement.innerHTML = eventHtml;
        
        // Auto-scroll to top for newest events
        eventLogElement.scrollTop = 0;
    }
    
    // Update time progression, movement, and detect events - NO AI calls
    updateTimeProgression() {
        if (!this.simulationRunning) return;
        
        // Update day progression
        this.updateDayCounter();
        
        // Update environmental changes (seasons, resource regeneration)
        this.updateEnvironmentalPressures();
        
        // Process NPC movement, actions, and event detection
        for (const npc of this.npcs) {
            if (npc.health <= 0) {
                npc.currentAction = 'dead';
                continue;
            }
            
            // Update needs over time (passive degradation)
            this.updateNPCNeeds(npc);
            
            // AI system handles all action execution via executeAIAction()
            // Legacy executeNPCAction system removed
            
            // Detect events that might trigger AI decisions
            this.detectEventsForNPC(npc);
        }
        
        // Process child growth and development
        this.updateChildGrowth();
        
        // Process cultural transmission and knowledge sharing
        this.updateCulturalTransmission();
        
        // Update agricultural crops
        this.updateCropGrowth();
        
        // Update population dynamics and civilization progress
        this.updatePopulationDynamics();
        
        // Update animals and ecosystem
        if (typeof this.updateAnimals === 'function') {
            this.updateAnimals();
        }
        
        // Update UI only occasionally to prevent flashing (every 500ms instead of 100ms)
        if (!this.lastUIUpdate || Date.now() - this.lastUIUpdate > 500) {
            this.updateNPCList();
            if (this.selectedNPC) {
                this.updateNPCInfo();
            }
            this.lastUIUpdate = Date.now();
        }
    }

    // Update NPC needs over time - passive degradation
    updateNPCNeeds(npc) {
        const degradationRate = 0.03; // Slower degradation: 0.03 per update (100ms)
        
        npc.needs.hunger = Math.max(0, npc.needs.hunger - degradationRate);
        npc.needs.thirst = Math.max(0, npc.needs.thirst - degradationRate * 1.5); // Thirst degrades faster
        npc.needs.warmth = Math.max(0, npc.needs.warmth - degradationRate * 0.3);
        npc.needs.shelter = Math.max(0, npc.needs.shelter - degradationRate * 0.2);
        npc.needs.safety = Math.max(0, npc.needs.safety - degradationRate * 0.1);
        
        // Health degrades if critical needs aren't met
        if (npc.needs.hunger < 10 || npc.needs.thirst < 10) {
            npc.health = Math.max(0, npc.health - 0.05);
        }
    }
    
    // Child growth and development system - foundation of generational civilization
    updateChildGrowth() {
        if (!this.children) {
            this.children = []; // Initialize children array if it doesn't exist
        }

        // Age all children and check for maturation
        for (let i = this.children.length - 1; i >= 0; i--) {
            const child = this.children[i];
            
            // Age the child (same rate as adults: 1 year per real day)
            const ageingRate = 1 / (24 * 60 * 60 * 1000);
            child.lifecycle.age += ageingRate;
            
            // Update child needs over time (children's needs degrade faster)
            this.updateChildNeeds(child);
            
            // Check if child has reached maturity (age 16+)
            if (child.lifecycle.age >= 16) {
                console.log(`[GENERATION] ${child.name} has grown up! Converting to full NPC...`);
                this.promoteChildToNPC(child, i);
            }
            // Check if child dies from neglect or illness
            else if (child.health <= 0) {
                console.log(`[GENERATION] Child ${child.name} has died from neglect...`);
                this.removeDeadChild(child, i);
            }
        }
    }
    
    // Update child needs (they degrade faster than adults)
    updateChildNeeds(child) {
        const childDegradationRate = 0.05; // Children's needs degrade faster
        
        child.needs.hunger = Math.max(0, child.needs.hunger - childDegradationRate);
        child.needs.thirst = Math.max(0, child.needs.thirst - childDegradationRate * 1.5);
        child.needs.warmth = Math.max(0, child.needs.warmth - childDegradationRate * 0.5);
        child.needs.shelter = Math.max(0, child.needs.shelter - childDegradationRate * 0.3);
        child.needs.safety = Math.max(0, child.needs.safety - childDegradationRate * 0.2);
        
        // Children's health degrades if critical needs aren't met
        if (child.needs.hunger < 5 || child.needs.thirst < 5) {
            child.health = Math.max(0, child.health - 0.1);
        }
    }
    
    // Convert a child to a full NPC when they reach maturity
    promoteChildToNPC(child, childIndex) {
        // Create a new NPC instance from the child
        const newNPC = new NPC(this.npcs.length, child.x, child.y);
        
        // Transfer child's properties to the new NPC
        newNPC.name = child.name;
        newNPC.lifecycle.age = child.lifecycle.age;
        newNPC.health = child.health;
        newNPC.attributes = child.attributes;
        newNPC.needs = child.needs;
        newNPC.family = child.family;
        newNPC.socialSystems = child.socialSystems;
        newNPC.memory = child.memory;
        
        // Inherit some knowledge from parents if they exist
        this.transferParentalKnowledge(newNPC);
        
        // Update family relationships - notify parents
        this.updateFamilyForGrownChild(newNPC);
        
        // Add to NPCs list and remove from children
        this.npcs.push(newNPC);
        this.children.splice(childIndex, 1);
        
        // Log this momentous event
        this.logEvent(
            `🎓 ${newNPC.name} has come of age and joined the community as a full adult!`,
            'generation',
            newNPC
        );
        
        // Trigger AI decision for the new adult
        newNPC.triggerDecision('reached_maturity');
    }
    
    // Remove a child who has died
    removeDeadChild(child, childIndex) {
        // Notify parents of the loss
        this.notifyParentsOfChildDeath(child);
        
        // Remove from children array
        this.children.splice(childIndex, 1);
        
        // Log the sad event
        this.logEvent(
            `😢 Child ${child.name} has died before reaching maturity`,
            'family',
            null
        );
    }
    
    // Transfer knowledge from parents to grown child
    transferParentalKnowledge(newNPC) {
        // Find parents in NPC list
        const parents = this.npcs.filter(npc => 
            newNPC.family.parents.includes(npc.name)
        );
        
        for (const parent of parents) {
            // Transfer some experiments knowledge
            if (parent.knowledge.experiments.size > 0) {
                const experiments = Array.from(parent.knowledge.experiments.entries());
                const transferCount = Math.min(3, experiments.length);
                for (let i = 0; i < transferCount; i++) {
                    const [combo, data] = experiments[i];
                    newNPC.knowledge.experiments.set(combo, {
                        ...data,
                        attempts: Math.floor(data.attempts / 2), // Inherited knowledge is less certain
                        inherited: true
                    });
                }
            }
            
            // Transfer some techniques
            if (parent.knowledge.techniques.size > 0) {
                const techniques = Array.from(parent.knowledge.techniques.entries()).slice(0, 2);
                techniques.forEach(([name, data]) => {
                    newNPC.knowledge.techniques.set(name, {
                        ...data,
                        inherited: true,
                        teacher: parent.name
                    });
                });
            }
            
            // Inherit some resource knowledge
            if (parent.knowledge.resources.size > 0) {
                const resources = Array.from(parent.knowledge.resources.entries()).slice(0, 3);
                resources.forEach(([resource, data]) => {
                    newNPC.knowledge.resources.set(resource, {
                        ...data,
                        inherited: true
                    });
                });
            }
        }
        
        console.log(`[GENERATION] ${newNPC.name} inherited knowledge from ${parents.map(p => p.name).join(' and ')}`);
    }
    
    // Update family relationships when child grows up
    updateFamilyForGrownChild(newNPC) {
        // Notify parents
        this.npcs.forEach(npc => {
            if (newNPC.family.parents.includes(npc.name)) {
                npc.addThought(`My child ${newNPC.name} has grown up and become an adult! I'm so proud.`, true);
                // Update parent's relationship with now-adult child
                npc.socialSystems.detailedRelationships.set(newNPC.name, {
                    trust: 0.9,
                    emotionalBond: 0.95,
                    relationshipType: 'child',
                    timesMet: 50,
                    sharedExperiences: 10
                });
            }
        });
    }
    
    // Notify parents when a child dies
    notifyParentsOfChildDeath(child) {
        this.npcs.forEach(npc => {
            if (child.family.parents.includes(npc.name)) {
                npc.addThought(`My child ${child.name} has died... This is devastating.`, true);
                npc.health = Math.max(20, npc.health - 15); // Grief affects health
            }
        });
    }
    
    // Cultural transmission system - spread important discoveries through community
    updateCulturalTransmission() {
        // Find NPCs with important discoveries that should be shared
        const culturalCarriers = this.npcs.filter(npc => 
            npc.knowledge.techniques.size > 0 || 
            npc.knowledge.experiments.size > 3 ||
            npc.specialization.comparativeAdvantage.length > 0
        );
        
        // Process cultural sharing between nearby NPCs
        culturalCarriers.forEach(carrier => {
            const nearbyNPCs = this.npcs.filter(other => 
                other !== carrier &&
                Math.abs(other.x - carrier.x) <= 5 &&
                Math.abs(other.y - carrier.y) <= 5 &&
                other.health > 0
            );
            
            // Share knowledge with nearby NPCs (cultural diffusion)
            nearbyNPCs.forEach(recipient => {
                this.attemptCulturalTransmission(carrier, recipient);
            });
        });
        
        // Preserve important discoveries for future generations
        this.updateCulturalMemory();
    }
    
    // Attempt to share cultural knowledge between two NPCs
    attemptCulturalTransmission(source, recipient) {
        // Only share occasionally to prevent information overload
        if (Math.random() > 0.02) return; // 2% chance per update
        
        // Share techniques
        if (source.knowledge.techniques.size > 0 && Math.random() < 0.3) {
            const techniques = Array.from(source.knowledge.techniques.entries());
            const [name, data] = techniques[Math.floor(Math.random() * techniques.length)];
            
            if (!recipient.knowledge.techniques.has(name)) {
                recipient.knowledge.techniques.set(name, {
                    ...data,
                    learnedFrom: source.name,
                    culturalTransmission: true
                });
                
                console.log(`[CULTURE] ${recipient.name} learned technique "${name}" from ${source.name}`);
                recipient.addThought(`${source.name} taught me about ${name}. This could be useful!`, true);
            }
        }
        
        // Share successful experiments
        if (source.knowledge.experiments.size > 0 && Math.random() < 0.2) {
            const experiments = Array.from(source.knowledge.experiments.entries())
                .filter(([combo, data]) => data.attempts >= 2); // Only share well-tested experiments
            
            if (experiments.length > 0) {
                const [combo, data] = experiments[Math.floor(Math.random() * experiments.length)];
                
                if (!recipient.knowledge.experiments.has(combo)) {
                    recipient.knowledge.experiments.set(combo, {
                        ...data,
                        attempts: Math.max(1, Math.floor(data.attempts / 3)), // Shared knowledge is less certain
                        learnedFrom: source.name,
                        culturalTransmission: true
                    });
                    
                    console.log(`[CULTURE] ${recipient.name} learned about ${combo} experiments from ${source.name}`);
                }
            }
        }
        
        // Share resource knowledge
        if (source.knowledge.resources.size > 0 && Math.random() < 0.4) {
            const resources = Array.from(source.knowledge.resources.entries());
            const [resource, data] = resources[Math.floor(Math.random() * resources.length)];
            
            if (!recipient.knowledge.resources.has(resource)) {
                recipient.knowledge.resources.set(resource, {
                    ...data,
                    learnedFrom: source.name,
                    culturalTransmission: true
                });
                
                console.log(`[CULTURE] ${recipient.name} learned about ${resource} from ${source.name}`);
            }
        }
    }
    
    // Maintain cultural memory - preserve important discoveries for civilization
    updateCulturalMemory() {
        if (!this.culturalMemory) {
            this.culturalMemory = {
                techniques: new Map(),
                discoveries: new Map(),
                innovations: [],
                traditions: [],
                lastUpdate: Date.now()
            };
        }
        
        // Update cultural memory every 30 seconds
        if (Date.now() - this.culturalMemory.lastUpdate < 30000) return;
        
        // Collect widespread techniques (known by multiple NPCs)
        const techniqueFrequency = new Map();
        this.npcs.forEach(npc => {
            npc.knowledge.techniques.forEach((data, name) => {
                techniqueFrequency.set(name, (techniqueFrequency.get(name) || 0) + 1);
            });
        });
        
        // Preserve techniques known by multiple people
        techniqueFrequency.forEach((count, name) => {
            if (count >= 2) { // Technique is spreading
                if (!this.culturalMemory.techniques.has(name)) {
                    this.culturalMemory.techniques.set(name, {
                        name: name,
                        spreaders: count,
                        preservedAt: Date.now(),
                        importance: 'community_knowledge'
                    });
                    
                    console.log(`[CULTURE] Technique "${name}" preserved as community knowledge (${count} NPCs know it)`);
                }
            }
        });
        
        // Preserve major innovations
        this.npcs.forEach(npc => {
            if (npc.knowledge.experiments.size >= 5 && npc.emergentRole !== 'survivor') {
                const innovation = {
                    innovator: npc.name,
                    role: npc.emergentRole,
                    experiments: npc.knowledge.experiments.size,
                    techniques: npc.knowledge.techniques.size,
                    preservedAt: Date.now()
                };
                
                // Only add if not already recorded
                if (!this.culturalMemory.innovations.some(i => i.innovator === npc.name)) {
                    this.culturalMemory.innovations.push(innovation);
                    console.log(`[CULTURE] ${npc.name}'s innovations preserved for posterity`);
                }
            }
        });
        
        this.culturalMemory.lastUpdate = Date.now();
    }
    
    // Update crop growth for agriculture system
    updateCropGrowth() {
        if (!this.agriculture || !this.agriculture.plots.size) return;
        
        const now = Date.now();
        const plotsToUpdate = [];
        
        // Process each agricultural plot
        this.agriculture.plots.forEach((plot, plotKey) => {
            if (!plot.planted) return;
            
            // Calculate growth based on time and tending
            const timeSinceLastUpdate = now - (plot.lastGrowthUpdate || plot.plantedAt);
            const growthInterval = 30000; // 30 seconds per growth stage base
            
            // Apply growth rate multiplier from tending
            const adjustedGrowthInterval = growthInterval / plot.growthRate;
            
            if (timeSinceLastUpdate >= adjustedGrowthInterval) {
                plot.growthStage = Math.min(3, plot.growthStage + 1);
                plot.lastGrowthUpdate = now;
                
                // Log growth progress
                if (plot.growthStage === 3) {
                    console.log(`[AGRICULTURE] Crops at (${plot.x}, ${plot.y}) are ready for harvest!`);
                    
                    // Notify the planter if they're nearby
                    const planter = this.npcs.find(npc => npc.name === plot.plantedBy);
                    if (planter && Math.abs(planter.x - plot.x) <= 5 && Math.abs(planter.y - plot.y) <= 5) {
                        planter.addThought("My crops look ready for harvest!");
                    }
                }
            }
        });
    }
    
    // === POPULATION DYNAMICS SYSTEM ===
    
    // Update population dynamics - handles carrying capacity, growth, and migration
    updatePopulationDynamics() {
        // Initialize population data if needed
        if (!this.populationDynamics) {
            this.populationDynamics = {
                carryingCapacity: 0,
                resourcePressure: 0,
                growthRate: 0,
                lastUpdate: Date.now(),
                migrationPressure: 0,
                communityStability: 1.0,
                civilizationLevel: 0
            };
        }
        
        // Update every 30 seconds
        if (Date.now() - this.populationDynamics.lastUpdate < 30000) return;
        
        // Calculate current carrying capacity based on resources and agriculture
        this.calculateCarryingCapacity();
        
        // Assess resource pressure and sustainability
        this.assessResourcePressure();
        
        // Check for population growth opportunities
        this.evaluatePopulationGrowth();
        
        // Handle overpopulation and migration pressure
        this.handlePopulationPressure();
        
        // Update civilization level based on population and achievements
        this.updateCivilizationLevel();
        
        this.populationDynamics.lastUpdate = Date.now();
        
        // Log population status periodically
        console.log(`[POPULATION] Carrying capacity: ${this.populationDynamics.carryingCapacity}, Current: ${this.npcs.length + (this.children?.length || 0)}, Pressure: ${Math.round(this.populationDynamics.resourcePressure * 100)}%`);
    }
    
    // Calculate carrying capacity based on available resources and technology
    calculateCarryingCapacity() {
        let baseCapacity = 0;
        
        // Base capacity from natural resources
        let waterSources = 0;
        let foodSources = 0;
        
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                if (this.map[y][x] === 'water') waterSources++;
                if (this.resources[y][x]?.type === 'berries') foodSources++;
            }
        }
        
        baseCapacity = Math.min(waterSources / 5, foodSources / 3); // Limited by scarcest resource
        
        // Technology multipliers
        let technologyMultiplier = 1.0;
        
        // Agriculture dramatically increases carrying capacity
        const hasAgriculture = this.npcs.some(npc => npc.knowledge.techniques.has('agriculture'));
        if (hasAgriculture) {
            const agriculturalPlots = this.agriculture?.plots?.size || 0;
            technologyMultiplier += 0.5 + (agriculturalPlots * 0.3); // Each farm plot supports more people
        }
        
        // Tools and building improve efficiency
        const totalBuildings = this.npcs.reduce((sum, npc) => sum + (npc.buildingsBuilt || 0), 0);
        technologyMultiplier += totalBuildings * 0.1;
        
        // Community organization improves resource efficiency
        const hasLeaders = this.npcs.some(npc => npc.socialSystems.leadership.followers.length > 0);
        if (hasLeaders) technologyMultiplier += 0.2;
        
        // Specialization improves overall productivity
        const specialists = this.npcs.filter(npc => npc.specialization.comparativeAdvantage.length > 0);
        technologyMultiplier += specialists.length * 0.1;
        
        this.populationDynamics.carryingCapacity = Math.max(2, Math.floor(baseCapacity * technologyMultiplier));
    }
    
    // Assess resource pressure and sustainability
    assessResourcePressure() {
        const currentPopulation = this.npcs.length + (this.children?.length || 0);
        const capacity = this.populationDynamics.carryingCapacity;
        
        // Calculate resource pressure (0 = sustainable, 1+ = overpopulation)
        this.populationDynamics.resourcePressure = currentPopulation / Math.max(1, capacity);
        
        // Factor in recent resource consumption
        const totalConsumption = this.environmentalPressures?.totalResourcesConsumed || 0;
        const sustainableConsumption = capacity * 10; // Estimated sustainable consumption rate
        
        if (totalConsumption > sustainableConsumption) {
            this.populationDynamics.resourcePressure += 0.2;
        }
        
        // High pressure affects community stability
        if (this.populationDynamics.resourcePressure > 1.2) {
            this.populationDynamics.communityStability = Math.max(0.3, this.populationDynamics.communityStability - 0.05);
            
            // Add stress to NPCs
            this.npcs.forEach(npc => {
                if (Math.random() < 0.1) {
                    npc.addThought("Resources are getting scarce. We need to find better ways to survive or expand our territory.");
                    npc.needs.safety = Math.max(20, npc.needs.safety - 5);
                }
            });
        } else {
            // Recover stability when pressure is manageable
            this.populationDynamics.communityStability = Math.min(1.0, this.populationDynamics.communityStability + 0.02);
        }
    }
    
    // Evaluate opportunities for population growth
    evaluatePopulationGrowth() {
        const currentPopulation = this.npcs.length + (this.children?.length || 0);
        const capacity = this.populationDynamics.carryingCapacity;
        
        // Favorable conditions for growth
        if (currentPopulation < capacity * 0.8 && this.populationDynamics.communityStability > 0.7) {
            // Encourage reproduction
            this.npcs.forEach(npc => {
                if (npc.family.partner && npc.lifecycle.reproductionDesire < 0.8) {
                    npc.lifecycle.reproductionDesire = Math.min(1.0, npc.lifecycle.reproductionDesire + 0.1);
                }
            });
            
            // Consider attracting new settlers (rare event)
            if (Math.random() < 0.02 && this.npcs.length >= 3) {
                this.considerNewSettler();
            }
        }
        
        // Calculate growth potential
        const growthPotential = Math.max(0, (capacity - currentPopulation) / capacity);
        this.populationDynamics.growthRate = growthPotential * this.populationDynamics.communityStability;
    }
    
    // Handle population pressure through various mechanisms
    handlePopulationPressure() {
        if (this.populationDynamics.resourcePressure <= 1.1) return; // No significant pressure
        
        // High population pressure triggers adaptive responses
        this.populationDynamics.migrationPressure += 0.1;
        
        // Encourage innovation to increase carrying capacity
        this.npcs.forEach(npc => {
            if (npc.attributes.creativity > 60 && Math.random() < 0.15) {
                npc.addThought("We need new ways to support more people. Maybe I can discover something that helps...");
                // Slightly boost innovation chance
                npc.attributes.curiosity = Math.min(100, npc.attributes.curiosity + 2);
            }
        });
        
        // Consider territorial expansion
        if (this.populationDynamics.migrationPressure > 0.5) {
            this.considerTerritorialExpansion();
        }
        
        // In extreme cases, consider fission (splitting the community)
        if (this.populationDynamics.resourcePressure > 2.0 && this.npcs.length > 8) {
            this.considerCommunityFission();
        }
    }
    
    // Consider attracting a new settler to the community
    considerNewSettler() {
        // Only if community is thriving and has good reputation
        const communityReputation = this.npcs.reduce((avg, npc) => avg + npc.socialSystems.reputation, 0) / this.npcs.length;
        
        if (communityReputation > 0.7 && this.populationDynamics.communityStability > 0.8) {
            // Create a new NPC as a "settler" attracted by the successful community
            const newNPC = new NPC(this.npcs.length, 
                Math.floor(Math.random() * this.mapSize), 
                Math.floor(Math.random() * this.mapSize)
            );
            
            newNPC.name = this.generateRandomName();
            newNPC.addThought("I've heard good things about this community. I hope they'll welcome me.");
            
            this.npcs.push(newNPC);
            
            this.addToEventLog({
                text: `${newNPC.name} has arrived as a new settler, attracted by the community's success!`,
                category: 'world',
                highlight: true,
                timestamp: Date.now()
            });
            
            console.log(`[POPULATION] New settler ${newNPC.name} joined the community`);
        }
    }
    
    // Consider territorial expansion to relieve pressure
    considerTerritorialExpansion() {
        // Identify scouts or explorers who might find new areas
        const potentialScouts = this.npcs.filter(npc => 
            npc.attributes.perception > 60 && 
            npc.socialSystems.leadership.followers.length > 0
        );
        
        if (potentialScouts.length > 0) {
            const scout = potentialScouts[Math.floor(Math.random() * potentialScouts.length)];
            scout.addThought("Our territory is getting crowded. I should explore beyond our current area to find new resources.");
            
            // Boost exploration behavior
            scout.attributes.curiosity = Math.min(100, scout.attributes.curiosity + 10);
            
            console.log(`[POPULATION] ${scout.name} is considering territorial expansion due to population pressure`);
        }
    }
    
    // Consider community fission (splitting into smaller groups)
    considerCommunityFission() {
        // Only if there are multiple family groups or leaders
        const familyGroups = new Set();
        this.npcs.forEach(npc => {
            if (npc.family.partner) familyGroups.add(npc.family.partner);
        });
        
        if (familyGroups.size >= 2) {
            this.addToEventLog({
                text: `Population pressure is causing tensions. Some families are considering forming separate settlements.`,
                category: 'world',
                timestamp: Date.now()
            });
            
            // Add social tension
            this.npcs.forEach(npc => {
                if (Math.random() < 0.3) {
                    npc.addThought("There are too many of us competing for the same resources. Maybe some should settle elsewhere...");
                    npc.socialSystems.reputation = Math.max(0.3, npc.socialSystems.reputation - 0.1);
                }
            });
            
            console.log(`[POPULATION] Community fission being considered due to extreme population pressure`);
        }
    }
    
    // Update civilization level based on population and achievements
    updateCivilizationLevel() {
        let civilizationScore = 0;
        
        // Population size contributes to civilization
        const population = this.npcs.length + (this.children?.length || 0);
        civilizationScore += Math.min(20, population * 2);
        
        // Technology and knowledge
        const uniqueTechniques = new Set();
        this.npcs.forEach(npc => {
            npc.knowledge.techniques.forEach((data, name) => uniqueTechniques.add(name));
        });
        civilizationScore += uniqueTechniques.size * 3;
        
        // Agriculture is a major milestone
        if (uniqueTechniques.has('agriculture')) civilizationScore += 15;
        
        // Social organization
        const leaders = this.npcs.filter(npc => npc.socialSystems.leadership.followers.length > 0);
        civilizationScore += leaders.length * 5;
        
        // Infrastructure
        const totalBuildings = this.npcs.reduce((sum, npc) => sum + (npc.buildingsBuilt || 0), 0);
        civilizationScore += totalBuildings * 2;
        
        // Trade and specialization
        const specialists = this.npcs.filter(npc => npc.specialization.comparativeAdvantage.length > 0);
        civilizationScore += specialists.length * 3;
        
        // Cultural memory preservation
        const culturalTechniques = this.culturalMemory?.techniques?.size || 0;
        civilizationScore += culturalTechniques * 2;
        
        const previousLevel = this.populationDynamics.civilizationLevel;
        this.populationDynamics.civilizationLevel = Math.floor(civilizationScore / 10);
        
        // Announce civilization milestones
        if (this.populationDynamics.civilizationLevel > previousLevel) {
            const levelNames = ['Nomadic', 'Tribal', 'Settled', 'Agricultural', 'Complex', 'Advanced', 'Sophisticated'];
            const levelName = levelNames[Math.min(this.populationDynamics.civilizationLevel, levelNames.length - 1)] || 'Highly Advanced';
            
            this.addToEventLog({
                text: `Civilization has advanced to ${levelName} level! (Level ${this.populationDynamics.civilizationLevel})`,
                category: 'innovation',
                highlight: true,
                timestamp: Date.now()
            });
            
            console.log(`[CIVILIZATION] Advanced to level ${this.populationDynamics.civilizationLevel}: ${levelName}`);
        }
    }
    
    // Generate a random name for new NPCs
    generateRandomName() {
        const names = [
            'Alex', 'Blake', 'Casey', 'Drew', 'Emery', 'Finley', 'Gray', 'Harper', 
            'Iris', 'Jordan', 'Kai', 'Lane', 'Morgan', 'Nova', 'Oakley', 'Phoenix',
            'Quinn', 'River', 'Sage', 'Tanner', 'Uma', 'Vale', 'Wren', 'Zara',
            'Ash', 'Bay', 'Clay', 'Dell', 'Echo', 'Fern', 'Grove', 'Heath',
            'Jay', 'Knox', 'Leaf', 'Moss', 'Oak', 'Pine', 'Reed', 'Stone'
        ];
        
        // Ensure unique names
        const usedNames = new Set(this.npcs.map(npc => npc.name));
        const availableNames = names.filter(name => !usedNames.has(name));
        
        if (availableNames.length === 0) {
            // Fallback to numbered names if all names are used
            let counter = 1;
            while (usedNames.has(`Settler${counter}`)) {
                counter++;
            }
            return `Settler${counter}`;
        }
        
        return availableNames[Math.floor(Math.random() * availableNames.length)];
    }
    
    // AI-driven event detection: AI calls only when task complete or distracted
    detectEventsForNPC(npc) {
        // ONLY allow AI decisions if not already processing one
        if (npc.needsDecision) {
            return; // Already processing an AI decision
        }
        
        // URGENT INTERRUPTIONS - AI should reconsider immediately
        if (npc.health < 15) {
            npc.triggerDecision('critical_health');
            return;
        }
        
        if (npc.needs.hunger < 10 || npc.needs.thirst < 10) {
            npc.triggerDecision('critical_needs');
            return;
        }
        
        // TASK COMPLETION - AI decides next action when current task finishes
        if (npc.currentAction === 'idle') {
            // Don't trigger if NPC just had a timeout reset (5 second cooldown)
            if (npc.lastTimeoutReset && Date.now() - npc.lastTimeoutReset < 5000) {
                return; // Still in timeout cooldown
            }
            
            // Prevent multiple timeouts from being scheduled
            if (npc.idleTimeout) {
                return; // Already have a timeout scheduled
            }
            
            // Add delay before triggering next AI decision to prevent rapid loops
            npc.idleTimeout = setTimeout(() => {
                npc.idleTimeout = null; // Clear the timeout reference
                if (npc.currentAction === 'idle' && !npc.needsDecision) {
                    npc.triggerDecision('task_complete');
                }
            }, 3000); // 3 second delay between AI decisions
            return;
        }
        
        // DISTRACTION EVENTS - Rare but important enough to interrupt current task
        this.checkForDistractionEvents(npc);
    }

    // Check for rare events that should distract NPCs from current tasks
    checkForDistractionEvents(npc) {
        // Very rare material discovery (only interrupt if high perception)
        if (npc.attributes.perception > 80 && Math.random() < 0.005) { // 0.5% chance per update, high perception only
            const rareResources = this.findRareResourcesNearby(npc);
            if (rareResources.length > 0) {
                npc.triggerDecision('rare_discovery');
                return;
            }
        }
        
        // Social interaction opportunity (only if very social personality) - DISABLED for single NPC testing
        // if (npc.attributes.social > 80 && Math.random() < 0.003) { // 0.3% chance
        //     const nearbyNPCs = this.findNearbyNPCs(npc, 3);
        //     if (nearbyNPCs.length > 0) {
        //         npc.triggerDecision( 'social_opportunity', `Sees ${nearbyNPCs[0].name} nearby`);
        //         return;
        //     }
        // }
        
        // Sudden environmental change (storms, etc.) - extremely rare
        if (Math.random() < 0.001) { // 0.1% chance - extremely rare
            npc.triggerDecision('environmental_change');
            return;
        }
        
        // Urgent need threshold crossed during task
        if ((npc.needs.hunger < 20 && npc.currentAction !== 'seeking_food' && npc.currentAction !== 'consuming_food') ||
            (npc.needs.thirst < 20 && npc.currentAction !== 'seeking_water' && npc.currentAction !== 'consuming_water')) {
            npc.triggerDecision('urgent_need');
            return;
        }
    }

    // Find rare resources that might distract high-perception NPCs
    findRareResourcesNearby(npc) {
        const rareTypes = ['iron', 'flint']; // Consider these "rare" and worth interrupting for
        const perceptionRange = Math.floor(npc.attributes.perception / 25); // 0-4 range
        const rareResources = [];
        
        for (let dy = -perceptionRange; dy <= perceptionRange; dy++) {
            for (let dx = -perceptionRange; dx <= perceptionRange; dx++) {
                const x = npc.x + dx;
                const y = npc.y + dy;
                
                if (x >= 0 && x < this.mapSize && y >= 0 && y < this.mapSize) {
                    const resource = this.resources[y][x];
                    if (resource && rareTypes.includes(resource.type) && resource.quantity > 0) {
                        rareResources.push({ type: resource.type, x, y });
                    }
                }
            }
        }
        
        return rareResources;
    }

    // Find nearby NPCs for social interactions
    findNearbyNPCs(npc, range) {
        return this.npcs.filter(otherNpc => {
            if (otherNpc === npc) return false;
            const distance = Math.abs(otherNpc.x - npc.x) + Math.abs(otherNpc.y - npc.y);
            return distance <= range;
        });
    }


    
    // Trigger immediate AI decision (critical events)
    triggerAIDecision(npc, eventType, reason) {
        // Don't trigger AI decisions when game is paused
        if (!this.simulationRunning) {
            return;
        }
        
        console.log(`[EVENT] ${npc.name}: ${eventType} - ${reason}`);
        
        // Update AI debug tracking
        this.aiDebugInfo = this.aiDebugInfo || { callCount: 0, lastCall: '', lastReason: '' };
        this.aiDebugInfo.callCount++;
        this.aiDebugInfo.lastCall = new Date().toLocaleTimeString();
        this.aiDebugInfo.lastReason = `${eventType}: ${reason}`;
        this.updateAIDebugDisplay();
        
        npc.needsDecision = true;
        npc.eventTracking.decisionReason = reason;
        
        // Set plan priority based on event type
        if (['critical_health', 'critical_needs'].includes(eventType)) {
            npc.eventTracking.planPriority = 'high';
        } else if (['reached_target', 'gathering_complete'].includes(eventType)) {
            npc.eventTracking.planPriority = 'medium';
        } else {
            npc.eventTracking.planPriority = 'low';
        }
        
        // Process the AI decision immediately
        setTimeout(() => {
            this.updateAI();
        }, 10);
    }
    
    // Offer AI evaluation (non-critical events - AI decides if it's worth interrupting)
    offerAIEvaluation(npc, eventType, info) {
        console.log(`[INFO] ${npc.name}: ${eventType} - ${info}`);
        
        // Only interrupt current action if it's low priority or AI determines it's important
        if (npc.currentAction === 'idle' || this.shouldInterruptForEvent(npc, eventType)) {
            npc.triggerDecision(eventType);
        } else {
            npc.addThought(`I notice ${info}, but I need to focus on ${npc.currentAction} right now.`);
        }
    }
    
    // Determine if current action should be interrupted for this event
    shouldInterruptForEvent(npc, eventType) {
        const lowPriorityActions = ['idle', 'exploring', 'resting'];
        const currentActionPriority = lowPriorityActions.includes(npc.currentAction) ? 'low' : 'high';
        
        // High priority actions (seeking critical needs) shouldn't be interrupted easily
        if (currentActionPriority === 'high' && npc.needs.hunger < 30 && npc.needs.thirst < 30) {
            return false; // Don't interrupt critical survival tasks
        }
        
        return true; // Allow interruption for most other cases
    }
    
    // Helper methods for NPC actions
    moveNPCTowardTarget(npc, resourceType) {
        // Find nearest resource of this type
        let nearestResource = null;
        let nearestDistance = Infinity;
        
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const resource = this.resources[y] && this.resources[y][x];
                if (resource && resource.type === resourceType && resource.quantity > 0) {
                    const distance = Math.abs(npc.x - x) + Math.abs(npc.y - y);
                    if (distance < nearestDistance) {
                        nearestDistance = distance;
                        nearestResource = { x, y };
                    }
                }
            }
        }
        
        if (nearestResource) {
            this.moveNPCToward(npc, nearestResource.x, nearestResource.y);
            
            // Check if reached target
            if (npc.x === nearestResource.x && npc.y === nearestResource.y) {
                npc.currentAction = 'gathering';
                // Don't trigger AI decision immediately - let them gather first
            }
        } else {
            // No resources found - only trigger AI decision occasionally to avoid spam
            if (!npc.lastTargetNotFoundTime || Date.now() - npc.lastTargetNotFoundTime > 5000) {
                npc.currentAction = 'idle';
                npc.lastTargetNotFoundTime = Date.now();
                npc.triggerDecision('target_not_found');
            }
        }
    }
    
    moveNPCToward(npc, targetX, targetY) {
        console.log(`[DEBUG] moveNPCToward called for ${npc.name}: from (${npc.x}, ${npc.y}) to (${targetX}, ${targetY})`);
        // Allow faster, smoother movement - NPCs can move multiple steps per update
        const maxStepsPerUpdate = 1; // Reduced to 1 - let stuck counter and alternative pathfinding handle complex navigation
        
        for (let step = 0; step < maxStepsPerUpdate; step++) {
            // Stop if already at target
            if (npc.x === targetX && npc.y === targetY) {
                console.log(`[DEBUG] ${npc.name} already at target, stopping movement`);
                break;
            }
            
            let moved = false;
            if (npc.x < targetX && this.isWalkable(npc.x + 1, npc.y)) {
                npc.x++;
                moved = true;
                console.log(`[DEBUG] ${npc.name} moved right to (${npc.x}, ${npc.y})`);
            } else if (npc.x > targetX && this.isWalkable(npc.x - 1, npc.y)) {
                npc.x--;
                moved = true;
                console.log(`[DEBUG] ${npc.name} moved left to (${npc.x}, ${npc.y})`);
            } else if (npc.y < targetY && this.isWalkable(npc.x, npc.y + 1)) {
                npc.y++;
                moved = true;
                console.log(`[DEBUG] ${npc.name} moved down to (${npc.x}, ${npc.y})`);
            } else if (npc.y > targetY && this.isWalkable(npc.x, npc.y - 1)) {
                npc.y--;
                moved = true;
                console.log(`[DEBUG] ${npc.name} moved up to (${npc.x}, ${npc.y})`);
            }
            
            if (!moved) {
                // Enhanced debugging for why movement failed
                const currentTerrain = this.getTerrainName(npc.x, npc.y);
                const nextPositions = [
                    { dir: 'right', x: npc.x + 1, y: npc.y, needed: npc.x < targetX },
                    { dir: 'left', x: npc.x - 1, y: npc.y, needed: npc.x > targetX },
                    { dir: 'down', x: npc.x, y: npc.y + 1, needed: npc.y < targetY },
                    { dir: 'up', x: npc.x, y: npc.y - 1, needed: npc.y > targetY }
                ];
                
                console.log(`[DEBUG] ${npc.name} step ${step}: no direct movement possible from (${npc.x}, ${npc.y}) toward (${targetX}, ${targetY})`);
                console.log(`[DEBUG] ${npc.name} current terrain: ${currentTerrain}`);
                
                nextPositions.forEach(pos => {
                    if (pos.needed) {
                        const walkable = this.isWalkable(pos.x, pos.y);
                        const terrain = this.getTerrainName(pos.x, pos.y);
                        console.log(`[DEBUG] ${npc.name} ${pos.dir} to (${pos.x}, ${pos.y}): ${terrain} - ${walkable ? 'WALKABLE' : 'BLOCKED'}`);
                    }
                });
                
                // Try alternative directions when direct path is blocked - prioritize perpendicular moves for pathfinding
                console.log(`[DEBUG] ${npc.name} trying alternative directions...`);
                
                // Prioritize directions that help navigate around obstacles (perpendicular to main direction)
                const deltaX = targetX - npc.x;
                const deltaY = targetY - npc.y;
                
                const allDirections = [
                    { dir: 'up', x: npc.x, y: npc.y - 1 },      // Try perpendicular directions first
                    { dir: 'down', x: npc.x, y: npc.y + 1 },    // These help navigate around obstacles
                    { dir: 'right', x: npc.x + 1, y: npc.y },   // Direct directions as backup
                    { dir: 'left', x: npc.x - 1, y: npc.y }
                ];
                
                let foundAlternative = false;
                for (const direction of allDirections) {
                    // Check bounds and walkability
                    if (direction.x >= 0 && direction.x < this.mapSize && 
                        direction.y >= 0 && direction.y < this.mapSize && 
                        this.isWalkable(direction.x, direction.y)) {
                        
                        console.log(`[DEBUG] ${npc.name} moving ${direction.dir} as alternative route to (${direction.x}, ${direction.y})`);
                        npc.x = direction.x;
                        npc.y = direction.y;
                        foundAlternative = true;
                        break;
                    } else {
                        const reason = direction.x < 0 || direction.x >= this.mapSize || direction.y < 0 || direction.y >= this.mapSize ? 'out of bounds' : 'not walkable';
                        console.log(`[DEBUG] ${npc.name} cannot move ${direction.dir} to (${direction.x}, ${direction.y}): ${reason}`);
                    }
                }
                
                if (!foundAlternative) {
                    console.log(`[DEBUG] ${npc.name} completely blocked - no walkable directions from (${npc.x}, ${npc.y})`);
                    break; // Stop trying if completely blocked
                } else {
                    // Successfully moved via alternative direction - only allow one alternative move per update
                    // Let the stuck counter handle if this doesn't make progress toward the target
                    console.log(`[DEBUG] ${npc.name} made alternative move - ending movement for this update`);
                    break;
                }
            }
        }
    }
    
    performGathering(npc) {
        const resource = this.resources[npc.y] && this.resources[npc.y][npc.x];
        if (resource && resource.quantity > 0) {
            // Gather the resource
            const gatherAmount = Math.min(1, resource.quantity);
            resource.quantity -= gatherAmount;
            
            // Add to inventory
            const existingItem = npc.inventory.find(item => item.type === resource.type);
            if (existingItem) {
                existingItem.quantity = (existingItem.quantity || 1) + gatherAmount;
            } else {
                npc.inventory.push({ type: resource.type, quantity: gatherAmount });
            }
            
            npc.addThought(`Gathered ${resource.type}`);
            npc.currentAction = 'idle';
            
            // Check if NPC should consume immediately (if needs are critical)
            if (this.shouldConsumeImmediately(npc, resource.type)) {
                npc.currentAction = 'consuming';
            } else {
                // Don't immediately trigger AI decision - let them continue current plan for a bit
                // Only trigger new decision if they've been idle for a while
                setTimeout(() => {
                    if (npc.currentAction === 'idle' && !npc.needsDecision && window.AIService) {
                        npc.triggerDecision('gathering_complete');
                    }
                }, 2000); // 2 second delay
            }
        } else {
            npc.currentAction = 'idle';
            if (!npc.needsDecision && window.AIService) {
                npc.triggerDecision('gathering_failed');
            }
        }
    }
    
    performConsumption(npc) {
        // Find consumable item in inventory
        const foodItems = ['berries', 'herbs', 'meat'];
        const drinkItems = ['water'];
        
        let consumedSomething = false;
        
        // Consume food if hungry
        if (npc.needs.hunger < 50) {
            const foodItem = npc.inventory.find(item => foodItems.includes(item.type));
            if (foodItem) {
                npc.needs.hunger = Math.min(100, npc.needs.hunger + 40);
                npc.health = Math.min(100, npc.health + 5);
                
                if (foodItem.quantity > 1) {
                    foodItem.quantity--;
                } else {
                    npc.inventory = npc.inventory.filter(item => item !== foodItem);
                }
                
                npc.addThought(`Ate ${foodItem.type}, feeling better`);
                consumedSomething = true;
            }
        }
        
        // Consume water if thirsty
        if (npc.needs.thirst < 50) {
            const drinkItem = npc.inventory.find(item => drinkItems.includes(item.type));
            if (drinkItem) {
                npc.needs.thirst = Math.min(100, npc.needs.thirst + 50);
                npc.health = Math.min(100, npc.health + 3);
                
                if (drinkItem.quantity > 1) {
                    drinkItem.quantity--;
                } else {
                    npc.inventory = npc.inventory.filter(item => item !== drinkItem);
                }
                
                npc.addThought(`Drank ${drinkItem.type}, feeling refreshed`);
                consumedSomething = true;
            }
        }
        
        if (consumedSomething) {
            npc.currentAction = 'idle';
            if (!npc.needsDecision && window.AIService) {
                npc.triggerDecision('consumption_complete');
            }
        } else {
            npc.currentAction = 'idle';
            if (!npc.needsDecision && window.AIService) {
                npc.triggerDecision('nothing_to_consume');
            }
        }
    }
    
    shouldConsumeImmediately(npc, resourceType) {
        const foodItems = ['berries', 'herbs', 'meat'];
        const drinkItems = ['water'];
        
        if (foodItems.includes(resourceType) && npc.needs.hunger < 30) {
            return true;
        }
        
        if (drinkItems.includes(resourceType) && npc.needs.thirst < 30) {
            return true;
        }
        
        return false;
    }
    
    getNearbyNPCs(npc, radius) {
        return this.npcs.filter(otherNPC => 
            otherNPC !== npc && 
            otherNPC.health > 0 &&
            Math.abs(otherNPC.x - npc.x) <= radius && 
            Math.abs(otherNPC.y - npc.y) <= radius
        );
    }

    // Update passive systems (needs degradation, environmental changes) - timer-based
    async updatePassiveSystems() {
        // Skip updates if simulation is paused
        if (!this.simulationRunning) {
            return;
        }
        
        // Update environmental pressures daily
        this.updateEnvironmentalPressures();
        
        // Update basic needs and detect events for each NPC
        for (const npc of this.npcs) {
            // Skip dead NPCs entirely
            if (npc.health <= 0) {
                npc.currentAction = 'dead';
                continue;
            }
            
            try {
                // Update needs continuously (they degrade over time)
                npc.updateNeeds(this);
                
                // Check for significant changes that might warrant a new decision
                npc.checkForSignificantChanges(this);
                
                // Update social observations (passive)
                npc.updateSocialObservations(this);
                
                // Update network reputation based on community interactions
                npc.socialSystems.reputation = npc.calculateNetworkReputation(this);
                
                // Process long-term consequences from past actions
                npc.processLongTermConsequences(this);
                
                // Award experience for survival and basic activities
                if (npc.health > 50 && Object.values(npc.needs).every(v => v > 30)) {
                    npc.experiencePoints += 0.1; // Small but steady XP for staying alive
                }
                
                // Award movement/exploration experience
                if (npc.currentAction === 'exploring' || npc.currentAction === 'seeking_food' || npc.currentAction === 'seeking_water') {
                    npc.experiencePoints += 0.2;
                }
                
                // Move NPC toward their target if they have one
                if (npc.targetX !== undefined && npc.targetY !== undefined) {
                    console.log(`[DEBUG] ${npc.name} has target (${npc.targetX}, ${npc.targetY}), current pos (${npc.x}, ${npc.y})`);
                    
                    // Track stuck detection and oscillation
                    if (!npc.stuckCounter) npc.stuckCounter = 0;
                    if (!npc.lastPosition) npc.lastPosition = { x: npc.x, y: npc.y };
                    if (!npc.positionHistory) npc.positionHistory = [];
                    
                    const previousPos = { x: npc.x, y: npc.y };
                    
                    // Add position before movement to history
                    npc.positionHistory.push({ x: npc.x, y: npc.y });
                    if (npc.positionHistory.length > 4) {
                        npc.positionHistory.shift(); // Keep only last 4 positions
                    }
                    console.log(`[DEBUG] ${npc.name} position history: ${JSON.stringify(npc.positionHistory)}`);
                    
                    this.moveNPCToward(npc, npc.targetX, npc.targetY);
                    console.log(`[DEBUG] ${npc.name} after moveNPCToward, new pos (${npc.x}, ${npc.y})`);
                    
                    // Check for oscillation pattern (visiting same positions repeatedly)
                    let isOscillating = false;
                    if (npc.positionHistory.length >= 4) {
                        const recent = npc.positionHistory.slice(-4);
                        // Check if we're alternating between 2 positions
                        if ((recent[0].x === recent[2].x && recent[0].y === recent[2].y) &&
                            (recent[1].x === recent[3].x && recent[1].y === recent[3].y) &&
                            !(recent[0].x === recent[1].x && recent[0].y === recent[1].y)) {
                            isOscillating = true;
                            console.log(`[DEBUG] ${npc.name} is oscillating between (${recent[0].x}, ${recent[0].y}) and (${recent[1].x}, ${recent[1].y})`);
                        }
                    }
                    
                    // Check if NPC didn't move (stuck) or is oscillating
                    if ((npc.x === previousPos.x && npc.y === previousPos.y) || isOscillating) {
                        npc.stuckCounter++;
                        
                        // Special case: if seeking water and very close to target, try to drink from adjacent tiles
                        if (npc.currentAction === 'seeking_water' && npc.stuckCounter >= 2) {
                            const distanceToTarget = Math.abs(npc.x - npc.targetX) + Math.abs(npc.y - npc.targetY);
                            if (distanceToTarget <= 2) {
                                // Check if there's water in adjacent tiles
                                const adjacentPositions = [
                                    {x: npc.x, y: npc.y}, // Current position
                                    {x: npc.x + 1, y: npc.y}, {x: npc.x - 1, y: npc.y},
                                    {x: npc.x, y: npc.y + 1}, {x: npc.x, y: npc.y - 1}
                                ];
                                
                                for (let pos of adjacentPositions) {
                                    if (pos.x >= 0 && pos.x < this.mapSize && pos.y >= 0 && pos.y < this.mapSize) {
                                        if (this.map[pos.y][pos.x] === this.TERRAIN.WATER) {
                                            console.log(`[DEBUG] ${npc.name} found adjacent water at (${pos.x}, ${pos.y}) - drinking now!`);
                                            npc.needs.thirst = Math.min(100, npc.needs.thirst + 40);
                                            npc.addThought("Found water nearby! I can drink from here.");
                                            npc.currentAction = 'consuming';
                                            npc.targetX = undefined;
                                            npc.targetY = undefined;
                                            npc.stuckCounter = 0;
                                            npc.triggerDecision('action_completed');
                                            return; // Exit early, don't continue with stuck logic
                                        }
                                    }
                                }
                            }
                        }
                        
                        // Special case: if seeking food and very close to target, try to gather from adjacent tiles
                        if (npc.currentAction === 'seeking_food' && npc.stuckCounter >= 2) {
                            const distanceToTarget = Math.abs(npc.x - npc.targetX) + Math.abs(npc.y - npc.targetY);
                            if (distanceToTarget <= 2) {
                                // Check if there's food resources in adjacent tiles
                                const adjacentPositions = [
                                    {x: npc.x, y: npc.y}, // Current position
                                    {x: npc.x + 1, y: npc.y}, {x: npc.x - 1, y: npc.y},
                                    {x: npc.x, y: npc.y + 1}, {x: npc.x, y: npc.y - 1}
                                ];
                                
                                for (let pos of adjacentPositions) {
                                    if (pos.x >= 0 && pos.x < this.mapSize && pos.y >= 0 && pos.y < this.mapSize) {
                                        const resource = this.resources[pos.y] && this.resources[pos.y][pos.x];
                                        if (resource && (resource.type === 'berries' || resource.type === 'herbs')) {
                                            console.log(`[DEBUG] ${npc.name} found adjacent ${resource.type} at (${pos.x}, ${pos.y}) - gathering now!`);
                                            const gathered = Math.min(5, resource.quantity || 5);
                                            npc.inventory.push({ type: resource.type, quantity: gathered });
                                            npc.needs.hunger = Math.min(100, npc.needs.hunger + 25);
                                            npc.addThought(`Found ${resource.type} nearby! This will help with my hunger.`);
                                            npc.currentAction = 'gathering';
                                            npc.targetX = undefined;
                                            npc.targetY = undefined;
                                            npc.stuckCounter = 0;
                                            
                                            // Consume the resource from the world
                                            if (resource.quantity) {
                                                resource.quantity -= gathered;
                                                if (resource.quantity <= 0) {
                                                    this.removeResource(pos.x, pos.y);
                                                }
                                            }
                                            npc.triggerDecision('action_completed');
                                            return; // Exit early, don't continue with stuck logic
                                        }
                                    }
                                }
                            }
                        }
                        
                        if (npc.stuckCounter >= 2) { // Reduced for faster recovery from oscillation
                            console.log(`[DEBUG] ${npc.name} is stuck! Trying alternative pathfinding...`);
                            
                            // Try to find alternative path around obstacle
                            const alternativeTarget = this.findAlternativeTarget(npc, npc.targetX, npc.targetY);
                            if (alternativeTarget) {
                                console.log(`[DEBUG] ${npc.name} found alternative target: (${alternativeTarget.x}, ${alternativeTarget.y})`);
                                console.log(`[DEBUG] ${npc.name} abandoning unreachable exploration goal and will seek new purpose`);
                                
                                // Mark the original area as unreachable before clearing targets
                                if (!npc.unreachableAreas) npc.unreachableAreas = new Set();
                                const areaKey = `${Math.floor(npc.targetX/10)}_${Math.floor(npc.targetY/10)}`;
                                npc.unreachableAreas.add(areaKey);
                                
                                // Clear the current unreachable goal completely
                                npc.targetX = undefined;
                                npc.targetY = undefined;
                                npc.explorationGoal = null; // Clear exploration goal
                                npc.currentAction = 'idle';
                                npc.stuckCounter = 0;
                                npc.positionHistory = []; // Clear oscillation history
                                
                                // Trigger new decision to find a different activity
                                npc.triggerDecision('stuck_found_alternative_abandoning_goal');
                            } else {
                                // No alternative found - area likely requires technology we don't have yet
                                console.log(`[DEBUG] ${npc.name} no alternative target found - area likely unreachable with current abilities`);
                                console.log(`[DEBUG] ${npc.name} abandoning unreachable goal and seeking new purpose`);
                                
                                // Mark this area as temporarily unreachable until we develop better technology
                                if (!npc.unreachableAreas) npc.unreachableAreas = new Set();
                                const areaKey = `${Math.floor(npc.targetX/10)}_${Math.floor(npc.targetY/10)}`;
                                npc.unreachableAreas.add(areaKey);
                                console.log(`[DEBUG] ${npc.name} marked area ${areaKey} as unreachable (may require bridges, boats, or climbing tools)`);
                                
                                npc.targetX = undefined;
                                npc.targetY = undefined;
                                npc.explorationGoal = null; // Clear exploration goal
                                npc.currentAction = 'idle';
                                npc.stuckCounter = 0;
                                npc.positionHistory = []; // Clear oscillation history
                                npc.triggerDecision('area_unreachable_need_new_goal');
                            }
                        }
                    } else {
                        npc.stuckCounter = 0; // Reset if moved without being stuck/oscillating
                    }
                    
                    // Check for events WHILE moving (this is when distractions can happen)
                    if (Math.random() < 0.3) { // 30% chance per update to check for events
                        const eventDetected = npc.checkForSignificantChanges(this);
                        if (eventDetected) {
                            console.log(`[DEBUG] ${npc.name} event detected during movement!`);
                            // Event detected during movement - this can cause distraction
                            // The checkForSignificantChanges method will trigger AI decision if needed
                        }
                    }
                    
                    // Check if target reached - trigger completion event
                    if (npc.x === npc.targetX && npc.y === npc.targetY) {
                        console.log(`[DEBUG] ${npc.name} reached target! Checking exploration goal completion`);
                        
                        // Handle water drinking if seeking water
                        if (npc.currentAction === 'seeking_water' && this.map[npc.y][npc.x] === this.TERRAIN.WATER) {
                            console.log(`[DEBUG] ${npc.name} reached water source - drinking automatically`);
                            // Drink directly from water source
                            npc.needs.thirst = Math.min(100, npc.needs.thirst + 30);
                            npc.addThought("Ahh, fresh water! I feel much better.");
                            npc.currentAction = 'consuming';
                            
                            // Also collect some water for inventory if possible
                            if (npc.inventory.length < 10) {
                                npc.inventory.push({ type: 'water', quantity: 3 });
                                console.log(`[DEBUG] ${npc.name} collected water for inventory`);
                            }
                        }
                        
                        // Handle food gathering if seeking food
                        if (npc.currentAction === 'seeking_food') {
                            const resource = this.resources[npc.y] && this.resources[npc.y][npc.x];
                            if (resource && (resource.type === 'berries' || resource.type === 'herbs')) {
                                console.log(`[DEBUG] ${npc.name} reached food source - gathering automatically`);
                                // Gather food automatically
                                const gathered = Math.min(5, resource.quantity || 5);
                                npc.inventory.push({ type: resource.type, quantity: gathered });
                                npc.needs.hunger = Math.min(100, npc.needs.hunger + 20);
                                npc.addThought(`Found ${resource.type}! This will help with my hunger.`);
                                npc.currentAction = 'gathering';
                                
                                // Consume the resource from the world
                                if (resource.quantity) {
                                    resource.quantity -= gathered;
                                    if (resource.quantity <= 0) {
                                        this.removeResource(npc.x, npc.y);
                                    }
                                }
                                console.log(`[DEBUG] ${npc.name} gathered ${gathered} ${resource.type}`);
                            }
                        }
                        
                        // Handle material gathering from terrain and resources
                        const terrain = this.map[npc.y][npc.x];
                        const resource = this.resources[npc.y] && this.resources[npc.y][npc.x];
                        
                        // Enhanced resource gathering system
                        if (npc.currentAction === 'seeking_materials' || npc.currentAction === 'exploring') {
                            let gathered = 0;
                            let resourceType = null;
                            let thought = null;
                            
                            // Priority 1: Gather from specific resource nodes
                            if (resource) {
                                const gatherableResources = ['wood', 'stone', 'iron', 'flint', 'clay', 'sand', 'copper', 'tin', 'coal'];
                                if (gatherableResources.includes(resource.type)) {
                                    resourceType = resource.type;
                                    gathered = Math.min(resource.quantity || 5, Math.floor(Math.random() * 3) + 2);
                                    thought = `Found ${resourceType}! This could be very useful.`;
                                    
                                    // Consume resource from world
                                    if (resource.quantity) {
                                        resource.quantity -= gathered;
                                        if (resource.quantity <= 0) {
                                            this.removeResource(npc.x, npc.y);
                                        }
                                    }
                                }
                            }
                            
                            // Priority 2: Gather from terrain if no specific resource
                            if (!resourceType) {
                                switch (terrain) {
                                    case this.TERRAIN.FOREST:
                                        resourceType = 'wood';
                                        gathered = Math.floor(Math.random() * 3) + 2; // 2-4 pieces
                                        thought = "Found wood in the forest! This could be useful for making things.";
                                        break;
                                    case this.TERRAIN.MOUNTAIN:
                                        // Random mountain material
                                        const mountainMaterials = ['stone', 'flint', 'iron'];
                                        resourceType = mountainMaterials[Math.floor(Math.random() * mountainMaterials.length)];
                                        gathered = Math.floor(Math.random() * 3) + 1; // 1-3 pieces
                                        thought = `Found ${resourceType} in the mountains! This could be useful for building.`;
                                        break;
                                    case this.TERRAIN.BEACH:
                                        // Beach materials
                                        resourceType = Math.random() < 0.7 ? 'sand' : 'clay';
                                        gathered = Math.floor(Math.random() * 4) + 2; // 2-5 pieces
                                        thought = `Found ${resourceType} near the water! This might be moldable.`;
                                        break;
                                }
                            }
                            
                            // Add gathered materials to inventory
                            if (resourceType && gathered > 0) {
                                console.log(`[DEBUG] ${npc.name} reached ${terrain === this.TERRAIN.FOREST ? 'forest' : terrain === this.TERRAIN.MOUNTAIN ? 'mountain' : 'beach'} - gathering ${resourceType} automatically`);
                                npc.inventory.push({ type: resourceType, quantity: gathered });
                                npc.addThought(thought);
                                npc.currentAction = 'gathering';
                                console.log(`[DEBUG] ${npc.name} gathered ${gathered} ${resourceType}`);
                            }
                        }
                        
                        // Handle exploration goal completion
                        if (npc.explorationGoal) {
                            npc.completeExplorationGoal(this);
                        }
                        
                        npc.targetX = undefined;
                        npc.targetY = undefined;
                        npc.stuckCounter = 0;
                        npc.positionHistory = []; // Clear oscillation history
                        npc.triggerDecision('action_completed');
                    }
                } else {
                    // Debug when NPC has no target
                    if (npc.currentAction !== 'idle' && npc.currentAction !== 'dead') {
                        console.log(`[DEBUG] ${npc.name} has currentAction "${npc.currentAction}" but no target (targetX: ${npc.targetX}, targetY: ${npc.targetY})`);
                    }
                }
                
            } catch (error) {
                console.error(`Error updating passive systems for NPC ${npc.name}:`, error);
            }
        }
        
        // Update day counter
        this.updateDayCounter();
        
        // Update animal ecosystem
        if (typeof this.updateAnimals === 'function') {
            this.updateAnimals();
        }
    }

    // AI decision-making - now purely event-driven (called when NPCs need decisions)
    updateAI() {
        // Skip AI updates if simulation is paused
        if (!this.simulationRunning) {
            return;
        }
        
        // This method is now called only when NPCs need to make decisions
        // All emergent system evaluations are now event-driven based on specific triggers
        
        console.log('[AI] updateAI called - processing only NPCs with needsDecision flag');
        
        // Process only NPCs that have been triggered for decisions
        for (const npc of this.npcs) {
            // Skip dead NPCs entirely
            if (npc.health <= 0) {
                npc.currentAction = 'dead';
                continue;
            }
            
            try {
                // Only make AI decisions if they have been triggered by events
                if (npc.needsDecision) {
                    // Initialize decision timing on first run
                    if (!npc.decisionStartTime) {
                        npc.decisionStartTime = Date.now();
                        console.log(`[AI] ${npc.name} starting decision process...`);
                    }
                    
                    // Safety timeout: If stuck in needsDecision for too long, force reset
                    if (Date.now() - npc.decisionStartTime > 10000) { // Reduced to 10 seconds
                        console.warn(`[TIMEOUT] ${npc.name} stuck in needsDecision state for >10s, forcing reset`);
                        npc.needsDecision = false;
                        npc.isProcessingDecision = false; // Reset processing flag
                        npc.currentAction = 'resting'; // Set to resting instead of idle to avoid immediate retrigger
                        npc.decisionStartTime = null;
                        npc.lastTimeoutReset = Date.now(); // Add cooldown tracking
                        // No hardcoded thoughts - AI will think when ready
                        
                        // Add significant delay before allowing new decisions
                        setTimeout(() => {
                            if (npc.currentAction === 'resting' && !npc.needsDecision && (window.AdvancedAIService || window.AIService)) {
                                npc.lastTimeoutReset = null; // Clear timeout cooldown for scheduled restart
                                npc.triggerDecision('finished_resting');
                            }
                        }, 5000); // 5 second cooldown
                        continue; // Skip to next NPC
                    }
                    
                    // Prevent multiple concurrent AI decisions for the same NPC
                    console.log(`[AI] ${npc.name} checking isProcessingDecision: ${npc.isProcessingDecision}`);
                    if (!npc.isProcessingDecision) {
                        npc.isProcessingDecision = true;
                        console.log(`[AI] ${npc.name} calling makeDecision()...`);
                        
                        // Make AI decision non-blocking with explicit timeout
                        const decisionTimeout = new Promise((_, reject) => 
                            setTimeout(() => reject(new Error('Decision timeout after 15s')), 15000)
                        );
                        
                        // Add immediate error handling for the makeDecision call
                        const makeDecisionPromise = npc.makeDecision(this).catch(error => {
                            console.error(`[AI] ${npc.name} makeDecision() threw error:`, error);
                            throw error;
                        });
                        
                        Promise.race([makeDecisionPromise, decisionTimeout]).then(() => {
                            console.log(`[AI] ${npc.name} makeDecision() completed successfully`);
                            npc.isProcessingDecision = false;
                            npc.justCompletedAIDecision = true; // Prevent legacy system from double-processing
                            if (!npc.needsDecision) {
                                npc.decisionStartTime = null; // Clear timeout when decision completes
                                console.log(`[AI] ${npc.name} completed decision successfully`);
                            }
                        }).catch((error) => {
                            console.warn(`[AI] ${npc.name} makeDecision() failed:`, error);
                            npc.isProcessingDecision = false;
                            npc.needsDecision = false;
                            npc.decisionStartTime = null;
                            npc.currentAction = 'resting'; // Use resting instead of idle
                            npc.lastTimeoutReset = Date.now(); // Add cooldown
                            // No hardcoded thoughts - AI will think when ready
                        });
                    } else {
                        console.log(`[AI] ${npc.name} already processing decision, skipping...`);
                    }
                }
                
                // AI system handles all action execution via executeAIAction()
                // Legacy processNPCAction system has been completely removed
                if (npc.justCompletedAIDecision) {
                    npc.justCompletedAIDecision = false; // Clear the flag for next update
                }
                
            } catch (error) {
                console.error(`Error updating NPC ${npc.name}:`, error);
                // If there's an error, make sure NPC doesn't get stuck
                npc.needsDecision = false;
                npc.currentAction = 'idle';
                npc.decisionStartTime = null;
            }
        }
        
        // Update all advanced systems periodically
        if (this.narrativeEngine) {
            this.narrativeEngine.updateNarrativeSystem();
        }
        
        if (this.multiAgentCoordination) {
            this.multiAgentCoordination.updateCoordinationSystem();
        }
        
        if (this.testingFramework) {
            this.testingFramework.updateTestingSystems();
        }
        
        if (this.systemIntegration) {
            this.systemIntegration.updateSystemIntegration();
        }
        
        // Performance monitor is updated on its own interval
        
        // UI updates are handled above with throttling - no need for additional updates here
    }
    
    // Legacy processNPCAction method completely removed - AI system handles all actions
    
    // Check if NPC can consume items from inventory to satisfy needs
    checkInventoryConsumption(npc) {
        // Check if NPC is hungry and has food in inventory
        if (npc.needs.hunger < 50) {
            const foodItems = npc.inventory.filter(item => 
                item.type === 'berries' || item.type === 'herbs' || item.type === 'meat'
            );
            
            if (foodItems.length > 0) {
                const foodItem = foodItems[0];
                this.consumeFromInventory(npc, foodItem, 'food');
                return; // Exit after consuming
            }
        }
        
        // Check if NPC is thirsty and has water in inventory
        if (npc.needs.thirst < 50) {
            const waterItems = npc.inventory.filter(item => item.type === 'water');
            
            if (waterItems.length > 0) {
                const waterItem = waterItems[0];
                this.consumeFromInventory(npc, waterItem, 'water');
                return; // Exit after consuming
            }
        }
    }
    
    // Consume an item from NPC's inventory
    consumeFromInventory(npc, item, consumptionType) {
        if (consumptionType === 'food') {
            let nutritionValue;
            let message;
            
            switch(item.type) {
                case 'berries':
                    nutritionValue = 25;
                    message = "I ate berries from my supplies. Much better!";
                    break;
                case 'herbs':
                    nutritionValue = 15;
                    message = "I ate herbs from my supplies. Feeling better.";
                    break;
                case 'meat':
                    nutritionValue = 40;
                    message = "I ate meat from my supplies. Very filling!";
                    break;
                default:
                    return; // Unknown food type
            }
            
            npc.needs.hunger = Math.min(100, npc.needs.hunger + nutritionValue);
            npc.addThought(message);
            npc.health = Math.min(100, npc.health + 5);
            
            // Track resource consumption for scarcity
            this.recordResourceConsumption(item.type, item.quantity || 1);
            
            // Log consumption from inventory
            this.logEvent(`${npc.name} eats ${item.type} from inventory`, 'survival', npc);
            
        } else if (consumptionType === 'water') {
            npc.needs.thirst = Math.min(100, npc.needs.thirst + 35);
            npc.addThought("I drank water from my supplies. I feel refreshed!");
            npc.health = Math.min(100, npc.health + 3);
            
            // Track resource consumption for scarcity
            this.recordResourceConsumption('water', item.quantity || 1);
            
            // Log water consumption from inventory
            this.logEvent(`${npc.name} drinks water from inventory`, 'survival', npc);
        }
        
        // Remove the consumed item from inventory
        const index = npc.inventory.indexOf(item);
        if (index > -1) {
            if (item.quantity && item.quantity > 1) {
                item.quantity--;
            } else {
                npc.inventory.splice(index, 1);
            }
        }
        
        // Set to idle after consuming
        npc.currentAction = 'idle';
    }
    
    consumeFood(npc, resource) {
        if (resource.type === 'berries' || resource.type === 'herbs' || resource.type === 'meat') {
            let nutritionValue;
            let message;
            
            switch(resource.type) {
                case 'berries':
                    nutritionValue = 25;
                    message = "I ate some berries. I feel much better!";
                    break;
                case 'herbs':
                    nutritionValue = 15;
                    message = "I ate some herbs. I feel a bit better.";
                    break;
                case 'meat':
                    nutritionValue = 40; // Meat is more nutritious
                    message = "I ate the meat. It's filling and gives me strength!";
                    break;
            }
            
            npc.needs.hunger = Math.min(100, npc.needs.hunger + nutritionValue);
            npc.addThought(message);
            npc.health = Math.min(100, npc.health + 5);
            resource.quantity = Math.max(0, resource.quantity - 1);
            npc.currentAction = 'idle';
            npc.triggerDecision('finished eating');
            
            // Track resource consumption for environmental pressure system
            this.recordResourceConsumption(resource.type, 1);
            
            // Log consumption
            this.logEvent(`${npc.name} consumes ${resource.type} and satisfies hunger`, 'survival', npc);
        }
    }
    
    consumeWater(npc, resource) {
        if (resource.type === 'water') {
            npc.needs.thirst = Math.min(100, npc.needs.thirst + 30);
            npc.addThought("Fresh water! I feel so much better now.");
            npc.health = Math.min(100, npc.health + 3);
            npc.currentAction = 'idle';
            npc.triggerDecision('finished drinking');
            
            // Track resource consumption for environmental pressure system
            this.recordResourceConsumption('water', 1);
            
            // Log water consumption
            this.logEvent(`${npc.name} drinks water and feels refreshed`, 'survival', npc);
        }
    }
    
    isWalkable(x, y) {
        if (x < 0 || x >= this.mapSize || y < 0 || y >= this.mapSize) {
            return false; // Out of bounds
        }
        const terrain = this.map[y][x];
        return this.TERRAIN_PROPS[terrain].walkable;
    }
    
    getTerrainName(x, y) {
        if (x < 0 || x >= this.mapSize || y < 0 || y >= this.mapSize) {
            return 'out-of-bounds';
        }
        const terrain = this.map[y][x];
        return this.TERRAIN_PROPS[terrain].name;
    }
    
    // Check for and gather resources at NPC's current location
    checkForResourcesAtLocation(npc) {
        // Check current tile and adjacent tiles for resources
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                const checkX = npc.x + dx;
                const checkY = npc.y + dy;
                
                if (checkX >= 0 && checkX < this.mapSize && 
                    checkY >= 0 && checkY < this.mapSize) {
                    
                    const resource = this.resources[checkY] && this.resources[checkY][checkX];
                    if (resource && resource.quantity > 0) {
                        // Found a resource! Try to gather it
                        if (npc.gatherResource(this)) {
                            npc.experiencePoints += 3;
                            npc.addThought(`Great! I found some ${resource.type}.`);
                            npc.currentAction = 'idle';
                            npc.triggerDecision('task_complete');
                            return true;
                        }
                    }
                }
            }
        }
        return false;
    }
    
    // === GLOBAL ECONOMIC SYSTEMS ===
    
    // Detect market formation and economic activity patterns
    detectEconomicActivity() {
        // Track resource scarcity across the map
        this.updateResourceScarcity();
        
        // Detect trade clusters (areas with frequent trading)
        this.detectTradeClusters();
        
        // Monitor currency/value system emergence
        this.monitorCurrencyEmergence();
    }
    
    // Track overall resource availability
    updateResourceScarcity() {
        const resourceCounts = {};
        
        // Count all resources on the map
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const resource = this.resources[y] && this.resources[y][x];
                if (resource && resource.quantity > 0) {
                    resourceCounts[resource.type] = (resourceCounts[resource.type] || 0) + resource.quantity;
                }
            }
        }
        
        // Update NPCs' market observations
        this.npcs.forEach(npc => {
            if (npc.economics && npc.economics.marketObservations) {
                Object.entries(resourceCounts).forEach(([type, count]) => {
                    const scarcity = Math.max(10, 100 - (count / 10)); // Higher scarcity = higher value
                    npc.economics.marketObservations.set(type, { scarcity });
                });
            }
        });
    }
    
    // Detect areas where trading frequently occurs
    detectTradeClusters() {
        const tradeHotspots = new Map();
        
        this.npcs.forEach(npc => {
            npc.economics.tradeHistory.forEach(trade => {
                const location = `${npc.x},${npc.y}`;
                tradeHotspots.set(location, (tradeHotspots.get(location) || 0) + 1);
            });
        });
        
        // Log significant trade centers
        tradeHotspots.forEach((tradeCount, location) => {
            if (tradeCount >= 5) { // 5+ trades at this location
                this.logEvent(
                    `Trade center emerging at ${location} with ${tradeCount} transactions`,
                    'economy'
                );
            }
        });
    }
    
    // Monitor if NPCs are developing currency concepts
    monitorCurrencyEmergence() {
        const currencyThinkers = this.npcs.filter(npc => 
            npc.knowledge.conceptual.has('currency')
        );
        
        if (currencyThinkers.length >= 2) {
            // Multiple NPCs thinking about currency - major breakthrough
            const concept1 = currencyThinkers[0].knowledge.conceptual.get('currency');
            const concept2 = currencyThinkers[1].knowledge.conceptual.get('currency');
            
            this.logEvent(
                `Currency system emerging! ${currencyThinkers[0].name}: "${concept1.description}" - ${currencyThinkers[1].name}: "${concept2.description}"`,
                'innovation'
            );
        }
    }
    
    getTerrainAt(x, y) {
        if (x < 0 || x >= this.mapSize || y < 0 || y >= this.mapSize) {
            return null;
        }
        return this.map[y][x];
    }
    
    togglePlayer() {
        this.playerEnabled = !this.playerEnabled;
        if (this.playerEnabled) {
            this.findWalkableStartPosition();
            this.centerCameraOnPlayer();
            this.updatePlayerInfo();
        } else {
            this.updateViewInfo();
        }
        this.render();
        return this.playerEnabled;
    }
    
    centerCameraOnPlayer() {
        // Center the camera on the player
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        this.offsetX = centerX - (this.playerX * this.tileSize * this.zoom);
        this.offsetY = centerY - (this.playerY * this.tileSize * this.zoom);
    }
    
    movePlayer(deltaX, deltaY) {
        const newX = this.playerX + deltaX;
        const newY = this.playerY + deltaY;
        
        // Check bounds and walkability
        if (newX >= 0 && newX < this.mapSize && newY >= 0 && newY < this.mapSize) {
            if (this.isWalkable(newX, newY)) {
                this.playerX = newX;
                this.playerY = newY;
                this.centerCameraOnPlayer();
                this.render();
                
                // Update player position display
                this.updatePlayerInfo();
                return true;
            }
        }
        return false;
    }
    
    updatePlayerInfo() {
        const terrain = this.map[this.playerY][this.playerX];
        const resource = this.resources[this.playerY][this.playerX];
        const terrainProps = this.TERRAIN_PROPS[terrain];
        
        let playerInfo = `Player: ${this.playerX}, ${this.playerY} (${terrainProps.name})`;
        if (resource && resource.type && resource.quantity > 0) {
            playerInfo += ` - ${resource.type}: ${resource.quantity}`;
        }
        
        document.getElementById('playerInfo').textContent = playerInfo;
    }
    
    updateViewInfo() {
        // Calculate the center of the current view
        const centerX = Math.floor((-this.offsetX + this.canvas.width / 2) / (this.tileSize * this.zoom));
        const centerY = Math.floor((-this.offsetY + this.canvas.height / 2) / (this.tileSize * this.zoom));
        
        if (centerX >= 0 && centerX < this.mapSize && centerY >= 0 && centerY < this.mapSize) {
            const terrain = this.map[centerY][centerX];
            const terrainProps = this.TERRAIN_PROPS[terrain];
            document.getElementById('viewInfo').textContent = `${centerX}, ${centerY} (${terrainProps.name})`;
        } else {
            document.getElementById('viewInfo').textContent = 'Outside map bounds';
        }
    }
    
    handleKeyPress() {
        let scrolled = false;
        const scrollAmount = this.scrollSpeed;
        
        if (this.keysPressed.has('KeyW') || this.keysPressed.has('ArrowUp')) {
            this.offsetY += scrollAmount; // Scroll up (move map down)
            scrolled = true;
        }
        if (this.keysPressed.has('KeyS') || this.keysPressed.has('ArrowDown')) {
            this.offsetY -= scrollAmount; // Scroll down (move map up)
            scrolled = true;
        }
        if (this.keysPressed.has('KeyA') || this.keysPressed.has('ArrowLeft')) {
            this.offsetX += scrollAmount; // Scroll left (move map right)
            scrolled = true;
        }
        if (this.keysPressed.has('KeyD') || this.keysPressed.has('ArrowRight')) {
            this.offsetX -= scrollAmount; // Scroll right (move map left)
            scrolled = true;
        }
        
        if (scrolled) {
            this.updateViewInfo();
            this.render();
        }
        
        return scrolled;
    }
    
    findWalkableStartPosition() {
        // Start from center and spiral outward to find walkable terrain
        const centerX = Math.floor(this.mapSize / 2);
        const centerY = Math.floor(this.mapSize / 2);
        
        // Check center first
        if (this.isWalkable(centerX, centerY)) {
            this.playerX = centerX;
            this.playerY = centerY;
            return;
        }
        
        // Spiral outward from center
        for (let radius = 1; radius < this.mapSize / 2; radius++) {
            for (let angle = 0; angle < 360; angle += 15) {
                const radian = (angle * Math.PI) / 180;
                const x = Math.round(centerX + radius * Math.cos(radian));
                const y = Math.round(centerY + radius * Math.sin(radian));
                
                if (x >= 0 && x < this.mapSize && y >= 0 && y < this.mapSize && this.isWalkable(x, y)) {
                    this.playerX = x;
                    this.playerY = y;
                    return;
                }
            }
        }
        
        // Fallback: find any walkable tile
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                if (this.isWalkable(x, y)) {
                    this.playerX = x;
                    this.playerY = y;
                    return;
                }
            }
        }
    }
    
    generateMap() {
        // Initialize with grass
        this.map = Array(this.mapSize).fill().map(() => 
            Array(this.mapSize).fill(this.TERRAIN.GRASS)
        );
        
        // Initialize resources array
        this.resources = Array(this.mapSize).fill().map(() => 
            Array(this.mapSize).fill().map(() => ({
                type: null,
                quantity: 0,
                maxQuantity: 0
            }))
        );
        
        // Generate terrain using noise-like patterns
        this.generateWater();
        this.generateMountains();
        this.generateCaves();
        this.generateForests();
        this.generateBeaches();
        
        // Generate resources based on terrain
        this.generateResources();
        
        // Generate NPCs
        this.generateNPCs();
        
        // Generate initial animal population
        this.generateAnimals();
        
        // Ensure player starts on walkable terrain (disabled)
        if (this.playerEnabled) {
            this.findWalkableStartPosition();
        }
        
        this.updateTerrainCounts();
        this.updateResourceCounts();
        this.updateViewInfo();
        this.updateNPCList();
    }
    
    generateWater() {
        // Create some lakes and rivers
        const numLakes = Math.floor(Math.random() * 3) + 2;
        
        for (let i = 0; i < numLakes; i++) {
            const centerX = Math.floor(Math.random() * this.mapSize);
            const centerY = Math.floor(Math.random() * this.mapSize);
            const radius = Math.floor(Math.random() * 8) + 4;
            
            this.createCircularFeature(centerX, centerY, radius, this.TERRAIN.WATER);
        }
        
        // Add some rivers
        const numRivers = Math.floor(Math.random() * 2) + 1;
        for (let i = 0; i < numRivers; i++) {
            this.generateRiver();
        }
    }
    
    generateRiver() {
        let x = Math.floor(Math.random() * this.mapSize);
        let y = 0;
        const targetY = this.mapSize - 1;
        
        while (y < targetY) {
            if (x >= 0 && x < this.mapSize && y >= 0 && y < this.mapSize) {
                this.map[y][x] = this.TERRAIN.WATER;
                
                // Add some width to the river
                if (x > 0) this.map[y][x - 1] = this.TERRAIN.WATER;
                if (x < this.mapSize - 1) this.map[y][x + 1] = this.TERRAIN.WATER;
            }
            
            y++;
            // River meanders
            x += Math.floor(Math.random() * 3) - 1;
        }
    }
    
    generateMountains() {
        const numMountainRanges = Math.floor(Math.random() * 2) + 1;
        
        for (let i = 0; i < numMountainRanges; i++) {
            const centerX = Math.floor(Math.random() * this.mapSize);
            const centerY = Math.floor(Math.random() * this.mapSize);
            const size = Math.floor(Math.random() * 10) + 5;
            
            this.createCircularFeature(centerX, centerY, size, this.TERRAIN.MOUNTAIN);
        }
    }
    
    generateCaves() {
        // Generate caves near mountains for natural shelter
        const numCaves = Math.floor(Math.random() * 5) + 3; // 3-7 caves
        
        for (let i = 0; i < numCaves; i++) {
            let caveX, caveY, attempts = 0;
            
            // Try to place caves near mountains
            do {
                caveX = Math.floor(Math.random() * this.mapSize);
                caveY = Math.floor(Math.random() * this.mapSize);
                attempts++;
                
                // Check if there's a mountain nearby (within 5 tiles)
                let nearMountain = false;
                for (let dx = -5; dx <= 5; dx++) {
                    for (let dy = -5; dy <= 5; dy++) {
                        const checkX = caveX + dx;
                        const checkY = caveY + dy;
                        if (checkX >= 0 && checkX < this.mapSize && 
                            checkY >= 0 && checkY < this.mapSize &&
                            this.map[checkY][checkX] === this.TERRAIN.MOUNTAIN) {
                            nearMountain = true;
                            break;
                        }
                    }
                    if (nearMountain) break;
                }
                
                // Place cave if near mountain and on grass terrain
                if (nearMountain && this.map[caveY][caveX] === this.TERRAIN.GRASS) {
                    this.map[caveY][caveX] = this.TERRAIN.CAVE;
                    break;
                }
                
            } while (attempts < 100);
            
            // If no suitable spot near mountains, place randomly on grass
            if (attempts >= 100) {
                for (let attempt = 0; attempt < 50; attempt++) {
                    const x = Math.floor(Math.random() * this.mapSize);
                    const y = Math.floor(Math.random() * this.mapSize);
                    if (this.map[y][x] === this.TERRAIN.GRASS) {
                        this.map[y][x] = this.TERRAIN.CAVE;
                        break;
                    }
                }
            }
        }
    }
    
    generateForests() {
        // Generate forest patches
        const numForests = Math.floor(Math.random() * 8) + 5;
        
        for (let i = 0; i < numForests; i++) {
            const centerX = Math.floor(Math.random() * this.mapSize);
            const centerY = Math.floor(Math.random() * this.mapSize);
            const size = Math.floor(Math.random() * 8) + 3;
            
            // Only place forests on grass
            if (this.map[centerY] && this.map[centerY][centerX] === this.TERRAIN.GRASS) {
                this.createCircularFeature(centerX, centerY, size, this.TERRAIN.FOREST, this.TERRAIN.GRASS);
            }
        }
    }
    
    generateBeaches() {
        // Add beaches around water
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                if (this.map[y][x] === this.TERRAIN.WATER) {
                    // Check adjacent tiles
                    for (let dy = -1; dy <= 1; dy++) {
                        for (let dx = -1; dx <= 1; dx++) {
                            const newX = x + dx;
                            const newY = y + dy;
                            
                            if (newX >= 0 && newX < this.mapSize && 
                                newY >= 0 && newY < this.mapSize &&
                                this.map[newY][newX] === this.TERRAIN.GRASS) {
                                
                                // 50% chance to make it beach
                                if (Math.random() < 0.5) {
                                    this.map[newY][newX] = this.TERRAIN.BEACH;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    
    createCircularFeature(centerX, centerY, radius, terrainType, requiredTerrain = null) {
        for (let y = -radius; y <= radius; y++) {
            for (let x = -radius; x <= radius; x++) {
                const distance = Math.sqrt(x * x + y * y);
                if (distance <= radius) {
                    const mapX = centerX + x;
                    const mapY = centerY + y;
                    
                    if (mapX >= 0 && mapX < this.mapSize && 
                        mapY >= 0 && mapY < this.mapSize) {
                        
                        if (requiredTerrain === null || this.map[mapY][mapX] === requiredTerrain) {
                            // Add some randomness to make edges more natural
                            if (distance >= radius - 1 && Math.random() < 0.3) {
                                continue;
                            }
                            this.map[mapY][mapX] = terrainType;
                        }
                    }
                }
            }
        }
    }
    
    generateResources() {
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const terrain = this.map[y][x];
                
                switch (terrain) {
                    case this.TERRAIN.WATER:
                        // Water resources: fish and water itself
                        if (Math.random() < 0.7) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.WATER,
                                quantity: 100,
                                maxQuantity: 100
                            };
                        } else if (Math.random() < 0.3) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.FISH,
                                quantity: Math.floor(Math.random() * 10) + 5,
                                maxQuantity: 15
                            };
                        }
                        break;
                        
                    case this.TERRAIN.BEACH:
                        // Beach resources: sand, clay, and occasional herbs
                        if (Math.random() < 0.6) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.SAND,
                                quantity: Math.floor(Math.random() * 20) + 10,
                                maxQuantity: 30
                            };
                        } else if (Math.random() < 0.3) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.CLAY,
                                quantity: Math.floor(Math.random() * 15) + 5,
                                maxQuantity: 25
                            };
                        } else if (Math.random() < 0.15) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.HERBS,
                                quantity: Math.floor(Math.random() * 5) + 1,
                                maxQuantity: 8
                            };
                        }
                        break;
                        
                    case this.TERRAIN.GRASS:
                        // Grass resources: herbs and occasional berries
                        if (Math.random() < 0.05) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.HERBS,
                                quantity: Math.floor(Math.random() * 8) + 2,
                                maxQuantity: 12
                            };
                        } else if (Math.random() < 0.05) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.BERRIES,
                                quantity: Math.floor(Math.random() * 6) + 3,
                                maxQuantity: 10
                            };
                        }
                        break;
                        
                    case this.TERRAIN.FOREST:
                        // Forest resources: wood and berries
                        if (Math.random() < 0.9) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.WOOD,
                                quantity: Math.floor(Math.random() * 15) + 8,
                                maxQuantity: 25
                            };
                        } else if (Math.random() < 0.1) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.BERRIES,
                                quantity: Math.floor(Math.random() * 8) + 4,
                                maxQuantity: 15
                            };
                        }
                        break;
                        
                    case this.TERRAIN.MOUNTAIN:
                        // Mountain resources: stone, iron, and advanced minerals
                        if (Math.random() < 0.6) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.STONE,
                                quantity: Math.floor(Math.random() * 20) + 10,
                                maxQuantity: 35
                            };
                        } else if (Math.random() < 0.25) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.IRON,
                                quantity: Math.floor(Math.random() * 8) + 3,
                                maxQuantity: 15
                            };
                        } else if (Math.random() < 0.15) {
                            this.resources[y][x] = {
                                type: this.RESOURCES.FLINT,
                                quantity: Math.floor(Math.random() * 6) + 2,
                                maxQuantity: 10
                            };
                        } else if (Math.random() < 0.08) {
                            // Advanced minerals (harder to find)
                            const advancedMinerals = [this.RESOURCES.COPPER, this.RESOURCES.TIN, this.RESOURCES.COAL];
                            this.resources[y][x] = {
                                type: advancedMinerals[Math.floor(Math.random() * advancedMinerals.length)],
                                quantity: Math.floor(Math.random() * 5) + 1,
                                maxQuantity: 8,
                                requiresTech: true // Needs special tools to access
                            };
                        }
                        break;
                }
            }
        }
    }
    
    drawTile(x, y, terrainType) {
        const screenX = (x * this.tileSize * this.zoom) + this.offsetX;
        const screenY = (y * this.tileSize * this.zoom) + this.offsetY;
        const size = this.tileSize * this.zoom;
        
        // Skip tiles outside viewport
        if (screenX + size < 0 || screenX > this.canvas.width ||
            screenY + size < 0 || screenY > this.canvas.height) {
            return;
        }
        
        this.ctx.save();
        
        // Draw base tile
        switch (terrainType) {
            case this.TERRAIN.WATER:
                this.drawWaterTile(screenX, screenY, size);
                break;
            case this.TERRAIN.BEACH:
                this.drawBeachTile(screenX, screenY, size);
                break;
            case this.TERRAIN.GRASS:
                this.drawGrassTile(screenX, screenY, size);
                break;
            case this.TERRAIN.FOREST:
                this.drawForestTile(screenX, screenY, size);
                break;
            case this.TERRAIN.MOUNTAIN:
                this.drawMountainTile(screenX, screenY, size);
                break;
        }
        
        // Draw resources on top of terrain
        const resource = this.resources[y][x];
        if (resource && resource.type && resource.quantity > 0) {
            this.drawResource(screenX, screenY, size, resource);
        }
        
        this.ctx.restore();
    }
    
    drawWaterTile(x, y, size) {
        // Deep water base
        this.ctx.fillStyle = '#1f4e79';
        this.ctx.fillRect(x, y, size, size);
        
        // Water layers for depth
        this.ctx.fillStyle = '#2980b9';
        this.ctx.fillRect(x + size * 0.1, y + size * 0.1, size * 0.8, size * 0.8);
        
        this.ctx.fillStyle = '#3498db';
        this.ctx.fillRect(x + size * 0.2, y + size * 0.2, size * 0.6, size * 0.6);
        
        // Animated wave pattern (Pokemon-style)
        this.ctx.fillStyle = '#5dade2';
        const waveOffset = Math.floor(Date.now() / 200) % 4;
        for (let i = 0; i < 3; i++) {
            const waveY = y + ((i * size / 3) + (waveOffset * size / 12)) % size;
            this.ctx.fillRect(x, waveY, size, size * 0.05);
        }
        
        // Highlight sparkles
        this.ctx.fillStyle = '#85c1e9';
        this.ctx.fillRect(x + size * 0.15, y + size * 0.15, size * 0.1, size * 0.1);
        this.ctx.fillRect(x + size * 0.7, y + size * 0.3, size * 0.08, size * 0.08);
        this.ctx.fillRect(x + size * 0.4, y + size * 0.7, size * 0.06, size * 0.06);
        
        // Dark border for collision indication
        this.ctx.strokeStyle = '#1a5490';
        this.ctx.lineWidth = Math.max(1, size * 0.05);
        this.ctx.strokeRect(x, y, size, size);
    }
    
    drawBeachTile(x, y, size) {
        // Sand base with gradient
        this.ctx.fillStyle = '#f9e79f';
        this.ctx.fillRect(x, y, size, size);
        
        // Sand layers for texture depth
        this.ctx.fillStyle = '#f7dc6f';
        this.ctx.fillRect(x + size * 0.05, y + size * 0.05, size * 0.9, size * 0.9);
        
        // Darker sand patches
        this.ctx.fillStyle = '#f4d03f';
        this.ctx.fillRect(x + size * 0.1, y + size * 0.3, size * 0.25, size * 0.2);
        this.ctx.fillRect(x + size * 0.6, y + size * 0.1, size * 0.3, size * 0.25);
        this.ctx.fillRect(x + size * 0.2, y + size * 0.7, size * 0.4, size * 0.2);
        
        // Sand texture dots (Pokemon-style)
        this.ctx.fillStyle = '#f8c471';
        for (let i = 0; i < 8; i++) {
            const dotX = x + (i * size / 4) % size;
            const dotY = y + Math.floor(i / 4) * size / 2 + size * 0.25;
            this.ctx.fillRect(dotX, dotY, size * 0.03, size * 0.03);
        }
        
        // Small scattered rocks
        this.ctx.fillStyle = '#85929e';
        this.ctx.fillRect(x + size * 0.7, y + size * 0.2, size * 0.12, size * 0.12);
        this.ctx.fillRect(x + size * 0.2, y + size * 0.8, size * 0.08, size * 0.08);
        this.ctx.fillRect(x + size * 0.8, y + size * 0.7, size * 0.06, size * 0.06);
        
        // Rock highlights
        this.ctx.fillStyle = '#aab7b8';
        this.ctx.fillRect(x + size * 0.72, y + size * 0.22, size * 0.04, size * 0.04);
        this.ctx.fillRect(x + size * 0.22, y + size * 0.82, size * 0.02, size * 0.02);
    }
    
    drawGrassTile(x, y, size) {
        // Grass base with layers
        this.ctx.fillStyle = '#2d5016';
        this.ctx.fillRect(x, y, size, size);
        
        this.ctx.fillStyle = '#27ae60';
        this.ctx.fillRect(x + size * 0.02, y + size * 0.02, size * 0.96, size * 0.96);
        
        // Lighter grass overlay
        this.ctx.fillStyle = '#2ecc71';
        this.ctx.fillRect(x + size * 0.05, y + size * 0.05, size * 0.9, size * 0.9);
        
        // Individual grass blades (Pokemon-style)
        this.ctx.fillStyle = '#58d68d';
        for (let i = 0; i < 12; i++) {
            const grassX = x + (i * size / 4) % size;
            const grassY = y + Math.floor(i / 4) * size / 3;
            this.ctx.fillRect(grassX, grassY, size * 0.02, size * 0.15);
        }
        
        // Grass tufts
        this.ctx.fillStyle = '#239b56';
        this.ctx.fillRect(x + size * 0.15, y + size * 0.2, size * 0.2, size * 0.3);
        this.ctx.fillRect(x + size * 0.6, y + size * 0.4, size * 0.25, size * 0.25);
        this.ctx.fillRect(x + size * 0.1, y + size * 0.7, size * 0.3, size * 0.2);
        
        // Bright grass highlights
        this.ctx.fillStyle = '#7dcea0';
        this.ctx.fillRect(x + size * 0.2, y + size * 0.25, size * 0.1, size * 0.15);
        this.ctx.fillRect(x + size * 0.65, y + size * 0.45, size * 0.08, size * 0.12);
        
        // Small flowers occasionally (deterministic based on position)
        if ((x + y) % 7 === 0) {
            this.ctx.fillStyle = '#f7dc6f';
            this.ctx.fillRect(x + size * 0.8, y + size * 0.2, size * 0.06, size * 0.06);
            this.ctx.fillStyle = '#f39c12';
            this.ctx.fillRect(x + size * 0.82, y + size * 0.22, size * 0.02, size * 0.02);
        }
    }
    
    drawForestTile(x, y, size) {
        // Forest floor base
        this.ctx.fillStyle = '#0d2818';
        this.ctx.fillRect(x, y, size, size);
        
        // Dark forest ground
        this.ctx.fillStyle = '#1e8449';
        this.ctx.fillRect(x + size * 0.05, y + size * 0.05, size * 0.9, size * 0.9);
        
        // Multiple tree trunks with shadows
        this.ctx.fillStyle = '#3e2723';
        this.ctx.fillRect(x + size * 0.18, y + size * 0.55, size * 0.12, size * 0.45);
        this.ctx.fillRect(x + size * 0.58, y + size * 0.45, size * 0.18, size * 0.55);
        this.ctx.fillRect(x + size * 0.78, y + size * 0.65, size * 0.08, size * 0.35);
        
        // Tree trunk highlights
        this.ctx.fillStyle = '#5d4037';
        this.ctx.fillRect(x + size * 0.2, y + size * 0.6, size * 0.08, size * 0.4);
        this.ctx.fillRect(x + size * 0.6, y + size * 0.5, size * 0.14, size * 0.5);
        
        // Dense canopy layers
        this.ctx.fillStyle = '#0f5132';
        this.ctx.fillRect(x, y, size, size * 0.7);
        
        this.ctx.fillStyle = '#198754';
        this.ctx.fillRect(x + size * 0.05, y + size * 0.05, size * 0.4, size * 0.6);
        this.ctx.fillRect(x + size * 0.45, y + size * 0.1, size * 0.5, size * 0.5);
        
        // Bright canopy highlights
        this.ctx.fillStyle = '#20c997';
        this.ctx.fillRect(x + size * 0.1, y + size * 0.1, size * 0.25, size * 0.4);
        this.ctx.fillRect(x + size * 0.55, y + size * 0.15, size * 0.3, size * 0.3);
        
        // Forest undergrowth
        this.ctx.fillStyle = '#155724';
        this.ctx.fillRect(x + size * 0.1, y + size * 0.8, size * 0.8, size * 0.15);
        
        // Dark collision border for impassable terrain
        this.ctx.strokeStyle = '#0a3622';
        this.ctx.lineWidth = Math.max(1, size * 0.08);
        this.ctx.strokeRect(x, y, size, size);
    }
    
    drawMountainTile(x, y, size) {
        // Mountain base shadows
        this.ctx.fillStyle = '#4a5568';
        this.ctx.fillRect(x, y, size, size);
        
        // Base mountain color
        this.ctx.fillStyle = '#718096';
        this.ctx.fillRect(x + size * 0.02, y + size * 0.02, size * 0.96, size * 0.96);
        
        // Mountain face layers
        this.ctx.fillStyle = '#85929e';
        this.ctx.fillRect(x + size * 0.05, y + size * 0.05, size * 0.9, size * 0.9);
        
        // Jagged mountain peaks (Pokemon-style)
        this.ctx.fillStyle = '#9ca3af';
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + size);
        this.ctx.lineTo(x + size * 0.15, y + size * 0.4);
        this.ctx.lineTo(x + size * 0.3, y + size * 0.7);
        this.ctx.lineTo(x + size * 0.45, y + size * 0.2);
        this.ctx.lineTo(x + size * 0.6, y + size * 0.5);
        this.ctx.lineTo(x + size * 0.75, y + size * 0.15);
        this.ctx.lineTo(x + size, y + size * 0.3);
        this.ctx.lineTo(x + size, y + size);
        this.ctx.fill();
        
        // Rocky highlights
        this.ctx.fillStyle = '#d1d5db';
        this.ctx.fillRect(x + size * 0.12, y + size * 0.35, size * 0.08, size * 0.15);
        this.ctx.fillRect(x + size * 0.42, y + size * 0.15, size * 0.1, size * 0.2);
        this.ctx.fillRect(x + size * 0.72, y + size * 0.1, size * 0.12, size * 0.18);
        
        // Snow caps on peaks
        this.ctx.fillStyle = '#f8fafc';
        this.ctx.fillRect(x + size * 0.13, y + size * 0.35, size * 0.04, size * 0.08);
        this.ctx.fillRect(x + size * 0.44, y + size * 0.15, size * 0.06, size * 0.1);
        this.ctx.fillRect(x + size * 0.74, y + size * 0.1, size * 0.08, size * 0.12);
        
        // Rock texture and cracks
        this.ctx.fillStyle = '#6b7280';
        this.ctx.fillRect(x + size * 0.2, y + size * 0.6, size * 0.25, size * 0.08);
        this.ctx.fillRect(x + size * 0.6, y + size * 0.4, size * 0.3, size * 0.1);
        this.ctx.fillRect(x + size * 0.1, y + size * 0.8, size * 0.4, size * 0.06);
        
        // Shadow details
        this.ctx.fillStyle = '#374151';
        this.ctx.fillRect(x + size * 0.25, y + size * 0.65, size * 0.15, size * 0.05);
        this.ctx.fillRect(x + size * 0.65, y + size * 0.45, size * 0.2, size * 0.05);
        
        // Heavy collision border for impassable terrain
        this.ctx.strokeStyle = '#1f2937';
        this.ctx.lineWidth = Math.max(2, size * 0.1);
        this.ctx.strokeRect(x, y, size, size);
    }
    
    drawResource(x, y, size, resource) {
        const resourceSize = size * 0.8;
        const offsetX = size * 0.1;
        const offsetY = size * 0.1;
        
        // Draw resource indicator based on type and quantity
        const intensity = resource.quantity / resource.maxQuantity;
        
        switch (resource.type) {
            case this.RESOURCES.WOOD:
                // Draw log pile
                this.ctx.fillStyle = '#8b4513';
                this.ctx.fillRect(x + offsetX, y + offsetY + size * 0.6, resourceSize * 0.6, size * 0.2);
                this.ctx.fillRect(x + offsetX + size * 0.2, y + offsetY + size * 0.4, resourceSize * 0.6, size * 0.2);
                // Wood rings
                this.ctx.fillStyle = '#a0522d';
                this.ctx.fillRect(x + size * 0.15, y + offsetY + size * 0.65, size * 0.1, size * 0.1);
                this.ctx.fillRect(x + size * 0.4, y + offsetY + size * 0.45, size * 0.1, size * 0.1);
                break;
                
            case this.RESOURCES.STONE:
                // Draw rock pile
                this.ctx.fillStyle = `rgba(139, 146, 158, ${0.5 + intensity * 0.5})`;
                this.ctx.fillRect(x + offsetX, y + offsetY + size * 0.5, resourceSize * 0.4, size * 0.4);
                this.ctx.fillRect(x + offsetX + size * 0.3, y + offsetY + size * 0.3, resourceSize * 0.5, size * 0.5);
                this.ctx.fillRect(x + offsetX + size * 0.1, y + offsetY + size * 0.7, resourceSize * 0.3, size * 0.2);
                break;
                
            case this.RESOURCES.BERRIES:
                // Draw berry bushes
                this.ctx.fillStyle = '#228b22';
                this.ctx.fillRect(x + offsetX + size * 0.2, y + offsetY + size * 0.4, resourceSize * 0.6, size * 0.4);
                // Berries
                this.ctx.fillStyle = `rgba(220, 20, 60, ${0.6 + intensity * 0.4})`;
                this.ctx.fillRect(x + offsetX + size * 0.3, y + offsetY + size * 0.5, size * 0.1, size * 0.1);
                this.ctx.fillRect(x + offsetX + size * 0.5, y + offsetY + size * 0.45, size * 0.1, size * 0.1);
                this.ctx.fillRect(x + offsetX + size * 0.6, y + offsetY + size * 0.6, size * 0.1, size * 0.1);
                break;
                
            case this.RESOURCES.HERBS:
                // Draw herb patches
                this.ctx.fillStyle = `rgba(144, 238, 144, ${0.5 + intensity * 0.5})`;
                this.ctx.fillRect(x + offsetX + size * 0.1, y + offsetY + size * 0.6, size * 0.2, size * 0.3);
                this.ctx.fillRect(x + offsetX + size * 0.4, y + offsetY + size * 0.5, size * 0.2, size * 0.3);
                this.ctx.fillRect(x + offsetX + size * 0.7, y + offsetY + size * 0.7, size * 0.2, size * 0.2);
                // Herb flowers
                this.ctx.fillStyle = `rgba(255, 255, 0, ${0.6 + intensity * 0.4})`;
                this.ctx.fillRect(x + offsetX + size * 0.15, y + offsetY + size * 0.6, size * 0.05, size * 0.05);
                this.ctx.fillRect(x + offsetX + size * 0.45, y + offsetY + size * 0.5, size * 0.05, size * 0.05);
                break;
                
            case this.RESOURCES.FISH:
                // Draw fish swimming indicator
                this.ctx.fillStyle = `rgba(255, 215, 0, ${0.4 + intensity * 0.4})`;
                this.ctx.fillRect(x + offsetX + size * 0.2, y + offsetY + size * 0.3, size * 0.2, size * 0.1);
                this.ctx.fillRect(x + offsetX + size * 0.5, y + offsetY + size * 0.6, size * 0.2, size * 0.1);
                // Fish tails
                this.ctx.fillRect(x + offsetX + size * 0.15, y + offsetY + size * 0.32, size * 0.1, size * 0.06);
                this.ctx.fillRect(x + offsetX + size * 0.45, y + offsetY + size * 0.62, size * 0.1, size * 0.06);
                break;
                
            case this.RESOURCES.SAND:
                // Draw sand piles (subtle)
                this.ctx.fillStyle = `rgba(255, 228, 181, ${0.3 + intensity * 0.3})`;
                this.ctx.fillRect(x + offsetX + size * 0.1, y + offsetY + size * 0.1, resourceSize * 0.3, size * 0.2);
                this.ctx.fillRect(x + offsetX + size * 0.5, y + offsetY + size * 0.6, resourceSize * 0.4, size * 0.3);
                break;
                
            case this.RESOURCES.IRON:
                // Draw iron ore veins
                this.ctx.fillStyle = `rgba(105, 105, 105, ${0.6 + intensity * 0.4})`;
                this.ctx.fillRect(x + offsetX + size * 0.2, y + offsetY + size * 0.3, size * 0.1, size * 0.4);
                this.ctx.fillRect(x + offsetX + size * 0.6, y + offsetY + size * 0.2, size * 0.2, size * 0.6);
                // Iron shine
                this.ctx.fillStyle = `rgba(192, 192, 192, ${0.4 + intensity * 0.4})`;
                this.ctx.fillRect(x + offsetX + size * 0.22, y + offsetY + size * 0.35, size * 0.06, size * 0.1);
                this.ctx.fillRect(x + offsetX + size * 0.65, y + offsetY + size * 0.25, size * 0.1, size * 0.15);
                break;
                
            case this.RESOURCES.WATER:
                // Water is implied by the tile itself, maybe add sparkles
                this.ctx.fillStyle = `rgba(135, 206, 235, ${0.3 + intensity * 0.3})`;
                this.ctx.fillRect(x + offsetX + size * 0.1, y + offsetY + size * 0.1, size * 0.05, size * 0.05);
                this.ctx.fillRect(x + offsetX + size * 0.7, y + offsetY + size * 0.3, size * 0.05, size * 0.05);
                this.ctx.fillRect(x + offsetX + size * 0.4, y + offsetY + size * 0.7, size * 0.05, size * 0.05);
                break;
        }
        
        // Draw quantity indicator if zoom is high enough
        if (this.zoom >= 1.5 && size >= 20) {
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            this.ctx.font = `${Math.max(8, size * 0.2)}px Arial`;
            this.ctx.fillText(resource.quantity.toString(), x + size * 0.05, y + size * 0.2);
        }
    }
    
    generateNPCs() {
        this.npcs = [];
        this.selectedNPC = null;
        
        // Generate 1 NPC for debugging
        for (let i = 0; i < 1; i++) {
            let x, y, attempts = 0;
            
            // Find walkable position for NPC
            do {
                x = Math.floor(Math.random() * this.mapSize);
                y = Math.floor(Math.random() * this.mapSize);
                attempts++;
            } while (!this.isWalkable(x, y) && attempts < 100);
            
            // If we couldn't find a walkable spot, place on any grass tile
            if (attempts >= 100) {
                for (let ty = 0; ty < this.mapSize; ty++) {
                    for (let tx = 0; tx < this.mapSize; tx++) {
                        if (this.map[ty][tx] === this.TERRAIN.GRASS) {
                            x = tx;
                            y = ty;
                            break;
                        }
                    }
                    if (x !== undefined) break;
                }
            }
            
            const npc = new NPC(i, x, y);
            this.npcs.push(npc);
        }
    }
    
    generateAnimals() {
        this.animals = [];
        
        // Calculate target population based on map size and terrain
        const grassTiles = this.countTerrainType(this.TERRAIN.GRASS);
        const forestTiles = this.countTerrainType(this.TERRAIN.FOREST);
        const totalSuitableTiles = grassTiles + forestTiles;
        
        // Target density: 1 animal per 80 suitable tiles (reduced from 30)
        const targetPopulation = Math.floor(totalSuitableTiles / 80);
        
        // Generate initial animal population
        for (let i = 0; i < targetPopulation; i++) {
            // Choose species based on spawn weights
            const species = this.selectRandomSpecies();
            
            // Find suitable spawn location for this species
            let x, y, attempts = 0;
            do {
                x = Math.floor(Math.random() * this.mapSize);
                y = Math.floor(Math.random() * this.mapSize);
                attempts++;
            } while (!species.walkableTerrain.includes(this.getTerrain(x, y)) && attempts < 100);
            
            // If we found a valid location, spawn the animal
            if (attempts < 100) {
                const animal = new Animal(x, y, species);
                this.animals.push(animal);
            }
        }
        
        this.logEvent(`🌍 Ecosystem initialized with ${this.animals.length} animals`, 'world');
    }
    
    selectRandomSpecies() {
        // Calculate total weight
        const totalWeight = Object.values(ANIMAL_SPECIES).reduce((sum, species) => sum + species.spawnWeight, 0);
        
        // Random selection based on weights
        let randomWeight = Math.random() * totalWeight;
        
        for (const [key, species] of Object.entries(ANIMAL_SPECIES)) {
            randomWeight -= species.spawnWeight;
            if (randomWeight <= 0) {
                return species;
            }
        }
        
        // Fallback to rabbit
        return ANIMAL_SPECIES.rabbit;
    }
    
    countTerrainType(terrainType) {
        let count = 0;
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                if (this.map[y][x] === terrainType) {
                    count++;
                }
            }
        }
        return count;
    }
    
    getTerrain(x, y) {
        if (x < 0 || x >= this.mapSize || y < 0 || y >= this.mapSize) return null;
        
        const terrainType = this.map[y][x];
        const terrainNames = {
            [this.TERRAIN.GRASS]: 'grass',
            [this.TERRAIN.FOREST]: 'forest',
            [this.TERRAIN.WATER]: 'water',
            [this.TERRAIN.MOUNTAIN]: 'mountain',
            [this.TERRAIN.BEACH]: 'beach',
            [this.TERRAIN.CAVE]: 'cave'
        };
        
        return terrainNames[terrainType] || 'unknown';
    }
    
    respawnAnimals() {
        // Calculate current animal populations by species
        const populations = {};
        this.animals.forEach(animal => {
            const speciesName = animal.species.name;
            populations[speciesName] = (populations[speciesName] || 0) + 1;
        });
        
        // Calculate target populations
        const grassTiles = this.countTerrainType(this.TERRAIN.GRASS);
        const forestTiles = this.countTerrainType(this.TERRAIN.FOREST);
        const totalSuitableTiles = grassTiles + forestTiles;
        const targetTotal = Math.floor(totalSuitableTiles / 30);
        
        // Rescue animals stuck in bad locations
        this.animals.forEach(animal => {
            const currentTerrain = this.getTerrain(animal.x, animal.y);
            
            // If animal is in water or other invalid terrain, relocate them
            if (!animal.species.walkableTerrain.includes(currentTerrain) || currentTerrain === 'water') {
                const rescueLocation = this.findGoodAnimalSpawnLocation(animal.species);
                if (rescueLocation) {
                    animal.x = rescueLocation.x;
                    animal.y = rescueLocation.y;
                    animal.targetX = rescueLocation.x;
                    animal.targetY = rescueLocation.y;
                }
            }
        });

        // Spawn animals if populations are too low
        Object.values(ANIMAL_SPECIES).forEach(species => {
            const currentPop = populations[species.name] || 0;
            const targetPop = Math.floor(targetTotal * (species.spawnWeight / 100));
            
            if (currentPop < targetPop && Math.random() < 0.3) {
                // Try to spawn one animal in a good location
                const spawnLocation = this.findGoodAnimalSpawnLocation(species);
                
                if (spawnLocation) {
                    const animal = new Animal(spawnLocation.x, spawnLocation.y, species);
                    this.animals.push(animal);
                }
            }
        });
    }
    
    // Find a good spawn location for animals - not in water, not isolated
    findGoodAnimalSpawnLocation(species) {
        const maxAttempts = 100;
        
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            const x = Math.floor(Math.random() * this.mapSize);
            const y = Math.floor(Math.random() * this.mapSize);
            const terrain = this.getTerrain(x, y);
            
            // Must be walkable terrain for this species
            if (!species.walkableTerrain.includes(terrain)) {
                continue;
            }
            
            // Avoid water completely (even for birds)
            if (terrain === 'water') {
                continue;
            }
            
            // Check if location has nearby walkable terrain (not isolated)
            let walkableNeighbors = 0;
            let totalNeighbors = 0;
            
            for (let dx = -2; dx <= 2; dx++) {
                for (let dy = -2; dy <= 2; dy++) {
                    if (dx === 0 && dy === 0) continue;
                    
                    const checkX = x + dx;
                    const checkY = y + dy;
                    
                    if (checkX >= 0 && checkX < this.mapSize && 
                        checkY >= 0 && checkY < this.mapSize) {
                        totalNeighbors++;
                        const neighborTerrain = this.getTerrain(checkX, checkY);
                        
                        if (species.walkableTerrain.includes(neighborTerrain) && 
                            neighborTerrain !== 'water') {
                            walkableNeighbors++;
                        }
                    }
                }
            }
            
            // Require at least 50% walkable neighbors (not isolated)
            const walkableRatio = walkableNeighbors / totalNeighbors;
            if (walkableRatio >= 0.5) {
                // Check if there's already an animal too close
                const tooClose = this.animals.some(existingAnimal => {
                    const distance = Math.abs(existingAnimal.x - x) + Math.abs(existingAnimal.y - y);
                    return distance < 3;
                });
                
                if (!tooClose) {
                    return { x, y };
                }
            }
        }
        
        return null; // Couldn't find a good location
    }
    
    drawAnimal(animal) {
        const screenX = (animal.x * this.tileSize * this.zoom) + this.offsetX;
        const screenY = (animal.y * this.tileSize * this.zoom) + this.offsetY;
        const size = this.tileSize * this.zoom * animal.species.size;
        
        // Only draw if in viewport
        if (screenX < -size || screenX > this.canvas.width + size ||
            screenY < -size || screenY > this.canvas.height + size) {
            return;
        }
        
        this.ctx.save();
        
        // Animal body
        this.ctx.fillStyle = animal.species.color;
        this.ctx.fillRect(screenX, screenY, size, size);
        
        // Simple animation for movement
        if (animal.currentAction === 'fleeing') {
            this.ctx.fillStyle = '#ff0000';
            this.ctx.fillRect(screenX - 2, screenY - 2, size + 4, size + 4);
        }
        
        // Age indicator (smaller animals for babies)
        if (animal.age < 1) {
            this.ctx.globalAlpha = 0.7;
        }
        
        // Status indicator
        if (animal.currentAction === 'seeking mate') {
            this.ctx.fillStyle = '#ff69b4';
            this.ctx.fillRect(screenX + size/4, screenY - 3, size/2, 2);
        }
        
        this.ctx.restore();
        
        // Draw symbol if zoomed in enough
        if (this.zoom > 0.5) {
            this.ctx.fillStyle = '#000';
            this.ctx.font = `${Math.max(8, size/2)}px Arial`;
            this.ctx.textAlign = 'center';
            this.ctx.fillText(animal.species.symbol, screenX + size/2, screenY + size*0.7);
        }
    }
    
    addResource(x, y, resourceType) {
        if (!this.resources[y]) this.resources[y] = {};
        if (!this.resources[y][x]) {
            this.resources[y][x] = {
                type: resourceType,
                quantity: 1
            };
        } else {
            this.resources[y][x].quantity++;
        }
    }
    
    drawNPC(npc) {
        const screenX = (npc.x * this.tileSize * this.zoom) + this.offsetX;
        const screenY = (npc.y * this.tileSize * this.zoom) + this.offsetY;
        const size = this.tileSize * this.zoom;
        
        // Only draw if NPC is visible on screen
        if (screenX + size >= 0 && screenX <= this.canvas.width &&
            screenY + size >= 0 && screenY <= this.canvas.height) {
            
            this.ctx.save();
            
            // Selection highlight
            if (this.selectedNPC && this.selectedNPC.id === npc.id) {
                this.ctx.fillStyle = 'rgba(255, 255, 0, 0.3)';
                this.ctx.fillRect(screenX - size * 0.1, screenY - size * 0.1, size * 1.2, size * 1.2);
            }
            
            // NPC shadow
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.fillRect(screenX + size * 0.1, screenY + size * 0.85, size * 0.8, size * 0.1);
            
            // NPC body
            this.ctx.fillStyle = npc.appearance.shirt;
            this.ctx.fillRect(screenX + size * 0.3, screenY + size * 0.4, size * 0.4, size * 0.4);
            
            // NPC head
            this.ctx.fillStyle = '#f4c2a1'; // Skin tone
            this.ctx.fillRect(screenX + size * 0.35, screenY + size * 0.2, size * 0.3, size * 0.25);
            
            // NPC hair
            this.ctx.fillStyle = npc.appearance.hair;
            this.ctx.fillRect(screenX + size * 0.32, screenY + size * 0.15, size * 0.36, size * 0.15);
            
            // NPC legs
            this.ctx.fillStyle = '#2c3e50'; // Dark pants
            this.ctx.fillRect(screenX + size * 0.35, screenY + size * 0.75, size * 0.12, size * 0.2);
            this.ctx.fillRect(screenX + size * 0.53, screenY + size * 0.75, size * 0.12, size * 0.2);
            
            // NPC arms
            this.ctx.fillStyle = '#f4c2a1'; // Skin tone
            this.ctx.fillRect(screenX + size * 0.2, screenY + size * 0.45, size * 0.15, size * 0.25);
            this.ctx.fillRect(screenX + size * 0.65, screenY + size * 0.45, size * 0.15, size * 0.25);
            
            // NPC face details
            this.ctx.fillStyle = '#2c3e50'; // Eyes
            this.ctx.fillRect(screenX + size * 0.4, screenY + size * 0.28, size * 0.04, size * 0.04);
            this.ctx.fillRect(screenX + size * 0.56, screenY + size * 0.28, size * 0.04, size * 0.04);
            
            // Name label if zoomed in enough
            if (this.zoom >= 1.0) {
                this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
                this.ctx.fillRect(screenX, screenY - size * 0.3, size, size * 0.2);
                
                this.ctx.fillStyle = 'white';
                this.ctx.font = `${Math.max(8, size * 0.15)}px Arial`;
                this.ctx.textAlign = 'center';
                this.ctx.fillText(npc.name, screenX + size * 0.5, screenY - size * 0.15);
                this.ctx.textAlign = 'left';
            }
            
            // NPC outline
            this.ctx.strokeStyle = this.selectedNPC && this.selectedNPC.id === npc.id ? '#f1c40f' : '#2c3e50';
            this.ctx.lineWidth = Math.max(1, size * 0.03);
            this.ctx.strokeRect(screenX + size * 0.3, screenY + size * 0.15, size * 0.4, size * 0.8);
            
            this.ctx.restore();
        }
    }
    
    getNPCAt(x, y) {
        // Convert screen coordinates to world coordinates
        const worldX = Math.floor((x - this.offsetX) / (this.tileSize * this.zoom));
        const worldY = Math.floor((y - this.offsetY) / (this.tileSize * this.zoom));
        
        // Find NPC at this position
        return this.npcs.find(npc => npc.x === worldX && npc.y === worldY);
    }
    
    updateNPCList() {
        const npcListElement = document.getElementById('npcList');
        if (!npcListElement) return;
        
        // Update population count in header
        const headerElement = npcListElement.parentElement.querySelector('h3');
        const childrenCount = this.children ? this.children.length : 0;
        const totalPopulation = this.npcs.length + childrenCount;
        if (headerElement) {
            headerElement.textContent = `Population (${totalPopulation}: ${this.npcs.length} adults, ${childrenCount} children)`;
        }
        
        npcListElement.innerHTML = '';
        
        // Show adults first
        this.npcs.forEach(npc => {
            const npcDiv = document.createElement('div');
            npcDiv.className = 'npc-item';
            npcDiv.style.cssText = `
                padding: 8px;
                margin: 4px 0;
                background-color: #34495e;
                border-radius: 4px;
                cursor: pointer;
                border: 2px solid transparent;
            `;
            
            if (this.selectedNPC && this.selectedNPC.id === npc.id) {
                npcDiv.style.borderColor = '#f1c40f';
            }
            
            // Format current action for display
            const actionDisplay = this.formatActionForDisplay(npc.currentAction);
            const healthColor = npc.health > 70 ? '#27ae60' : npc.health > 30 ? '#f39c12' : '#e74c3c';
            
            npcDiv.innerHTML = `
                <strong>${npc.name}</strong> <span style="color: ${healthColor};">❤️${Math.round(npc.health)}</span><br>
                <small style="color: #95a5a6;">Age ${npc.age} • ${npc.getPersonalityDescription()}</small><br>
                <small style="color: #3498db; font-weight: bold;">${actionDisplay}</small>
            `;
            
            npcDiv.onclick = () => {
                this.selectedNPC = npc;
                this.focusOnNPC(npc); // Move camera to NPC
                this.updateNPCInfo();
                this.updateNPCList();
                this.render();
            };
            
            npcListElement.appendChild(npcDiv);
        });
        
        // Show children after adults
        if (this.children && this.children.length > 0) {
            // Add separator
            const separator = document.createElement('div');
            separator.style.cssText = `
                margin: 10px 0 5px 0;
                padding: 5px;
                background-color: #2c3e50;
                border-radius: 4px;
                text-align: center;
                font-weight: bold;
                color: #f39c12;
            `;
            separator.textContent = '👶 CHILDREN 👶';
            npcListElement.appendChild(separator);
            
            this.children.forEach(child => {
                const childDiv = document.createElement('div');
                childDiv.className = 'npc-item';
                childDiv.style.cssText = `
                    padding: 6px;
                    margin: 3px 0;
                    background-color: #2c3e50;
                    border-radius: 4px;
                    border: 1px solid #f39c12;
                    opacity: 0.8;
                `;
                
                const age = Math.floor(child.lifecycle.age * 10) / 10; // Round to 1 decimal
                const healthColor = child.health > 60 ? '#27ae60' : child.health > 30 ? '#f39c12' : '#e74c3c';
                
                childDiv.innerHTML = `
                    <div style="color: #f39c12; font-weight: bold;">${child.name}</div>
                    <small style="color: #95a5a6;">Age: ${age} years</small><br>
                    <small style="color: ${healthColor};">Health: ${Math.round(child.health)}/100</small><br>
                    <small style="color: #3498db;">Parents: ${child.family.parents.join(' & ')}</small>
                `;
                
                npcListElement.appendChild(childDiv);
            });
        }
    }
    
    focusOnNPC(npc) {
        // Center the camera on the selected NPC
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        this.offsetX = centerX - (npc.x * this.tileSize * this.zoom);
        this.offsetY = centerY - (npc.y * this.tileSize * this.zoom);
        
        this.updateViewInfo();
    }
    
    formatActionForDisplay(action) {
        const actionMap = {
            'idle': '💭 Resting and observing',
            'seeking_food': '🍓 Looking for food',
            'seeking_water': '💧 Looking for water',
            'seeking_berries': '🫐 Seeking berries',
            'seeking_herbs': '🌿 Seeking herbs',
            'desperate_foraging': '😰 Eating anything!',
            'desperate_search': '🏃 Desperately searching',
            'exploring': '🗺️ Exploring',
            'resting': '😴 Resting',
            'experimenting': '🧪 Experimenting',
            'thinking': '🤔 Organizing thoughts',
            'socializing': '👥 Socializing',
            'seeking_shelter': '🏠 Seeking shelter',
            'seeking_safety': '🛡️ Seeking safety',
            'seeking_warmth': '🔥 Seeking warmth',
            'building': '🏗️ Building',
            'dead': '💀 Dead',
            // Additional common actions
            'gathering': '🌾 Gathering resources',
            'consuming': '🍽️ Eating/drinking',
            'moving_to': '🚶 Moving somewhere',
            'investigate': '🔍 Investigating',
            'craft_tool': '🔨 Crafting tool',
            'build_structure': '🏗️ Building structure',
            'organize_inventory': '📦 Organizing items',
            'rest': '😴 Resting',
            'socialize': '👥 Socializing',
            'trade': '🤝 Trading',
            'converse': '💬 Conversing',
            'experiment': '🧪 Experimenting',
            'consume_food': '🍽️ Eating',
            'consume_water': '💧 Drinking',
            'seek_food': '🍓 Seeking food',
            'seek_water': '💧 Seeking water',
            'seek_shelter': '🏠 Seeking shelter',
            'seek_warmth': '🔥 Seeking warmth',
            'explore': '🗺️ Exploring'
        };
        
        return actionMap[action] || `⚡ ${action}`;
    }
    
    getNeedStatusDisplay(needs) {
        // Convert need values to intuitive status descriptions (higher = better)
        const getStatusText = (value, needName) => {
            if (value >= 80) return `${needName}: <span style="color: #27ae60">${Math.round(value)}/100</span>`;
            if (value >= 60) return `${needName}: <span style="color: #2ecc71">${Math.round(value)}/100</span>`;
            if (value >= 40) return `${needName}: <span style="color: #f39c12">${Math.round(value)}/100</span>`;
            if (value >= 20) return `${needName}: <span style="color: #e67e22">${Math.round(value)}/100</span>`;
            return `${needName}: <span style="color: #e74c3c">${Math.round(value)}/100</span>`;
        };
        
        return [
            getStatusText(needs.hunger, 'Hunger'),
            getStatusText(needs.thirst, 'Thirst'),
            getStatusText(needs.shelter, 'Shelter'),
            getStatusText(needs.warmth, 'Warmth')
        ].join(' • ');
    }
    
    getConsolidatedInventoryText(inventory) {
        // Consolidate items by type and sum quantities
        const consolidated = {};
        inventory.forEach(item => {
            const type = item.type;
            if (consolidated[type]) {
                consolidated[type] += (item.quantity || 1);
            } else {
                consolidated[type] = (item.quantity || 1);
            }
        });
        
        // Format for display
        return Object.entries(consolidated)
            .map(([type, quantity]) => quantity > 1 ? `${type} x${quantity}` : type)
            .join(', ');
    }

    updateNPCInfo() {
        const npcInfoElement = document.getElementById('npcInfo');
        if (!npcInfoElement || !this.selectedNPC) {
            if (npcInfoElement) {
                npcInfoElement.innerHTML = '<p>Click on an NPC to see their information</p>';
            }
            return;
        }
        
        const npc = this.selectedNPC;
        const urgentNeed = npc.getMostUrgentNeed();
        
        // Get inventory summary with proper consolidation
        const inventoryText = npc.inventory.length > 0 
            ? this.getConsolidatedInventoryText(npc.inventory)
            : 'Empty hands';
        
        // Get recent thoughts
        const recentThoughts = npc.thoughtProcess.slice(-3).reverse()
            .map(thought => `"${thought.thought}"`)
            .join('<br>');
        
        // Get discovered tools and techniques
        const discoveries = Array.from(npc.knowledge.techniques.keys()).join(', ') || 'None yet';
        
        // Get experiment history
        const experimentList = Array.from(npc.knowledge.experiments.entries())
            .map(([combo, data]) => `${combo} (${data.attempts}x)`)
            .join(', ') || 'None yet';
            
        // Get recent experiments (last 5)
        const recentExperiments = Array.from(npc.knowledge.experiments.entries())
            .sort((a, b) => (b[1].time || 0) - (a[1].time || 0))
            .slice(0, 5)
            .map(([combo, data]) => {
                const success = npc.knowledge.techniques.has(combo) ? '✅' : '❌';
                return `${success} ${combo} (${data.attempts}x)`;
            })
            .join('<br>') || 'No experiments yet';
        
        npcInfoElement.innerHTML = `
            <h4>${npc.name} (Age ${Math.round(npc.lifecycle.age)}) - ${npc.emergentRole}</h4>
            <p><strong>Location:</strong> ${npc.x}, ${npc.y}</p>
            <p><strong>Action:</strong> ${npc.currentAction}</p>
            <p><strong>Health:</strong> ${Math.round(npc.health)}/100 • <strong>Energy:</strong> ${Math.round(npc.energy)}/100</p>
            
            <h5>Family & Relationships:</h5>
            <div style="font-size: 11px; line-height: 1.2;">
                ${this.getFamilyInfo(npc)}
            </div>
            
            <h5>Survival Status:</h5>
            <div style="font-size: 11px; line-height: 1.2;">
                <span style="color: ${urgentNeed.urgency > 80 ? '#e74c3c' : urgentNeed.urgency > 60 ? '#f39c12' : '#27ae60'}">
                    <strong>Most Urgent:</strong> ${urgentNeed.need} (${Math.round(urgentNeed.urgency)}/100)
                </span><br>
                ${this.getNeedStatusDisplay(npc.needs)}
            </div>
            
            <h5>Personality & Skills:</h5>
            <div style="font-size: 11px; line-height: 1.2;">
                <strong>Traits:</strong> ${npc.getPersonalityDescription()}<br>
                <strong>Intelligence:</strong> ${npc.attributes.intelligence} • 
                <strong>Creativity:</strong> ${npc.attributes.creativity} • 
                <strong>Curiosity:</strong> ${npc.attributes.curiosity}
            </div>
            
            <h5>Current Thoughts:</h5>
            <div style="font-size: 10px; line-height: 1.2; font-style: italic; color: #bdc3c7;">
                ${recentThoughts || '"..."'}
            </div>
            
            <h5>Inventory:</h5>
            <div style="font-size: 11px; line-height: 1.2;">
                ${inventoryText}
            </div>
            
            <h5>Discoveries & Techniques:</h5>
            <div style="font-size: 11px; line-height: 1.2;">
                ${discoveries}
            </div>
            
            <h5>Recent Experiments:</h5>
            <div style="font-size: 10px; line-height: 1.3; max-height: 80px; overflow-y: auto;">
                ${recentExperiments}
            </div>
            
            <h5>Experience:</h5>
            <div style="font-size: 11px;">
                XP: ${npc.experiencePoints} • Experiments: ${npc.experimentCount} • Survived: ${npc.daysSurvived} days
            </div>
            
            ${this.getConsequenceInfo(npc)}
        `;
        
        // Enhance with advanced system information
        if (this.uiEnhancements) {
            this.uiEnhancements.enhanceNPCInfoDisplay();
        }
    }
    
    // Generate family information for NPC display
    getFamilyInfo(npc) {
        let familyInfo = [];
        
        // Partner information
        if (npc.family.partner) {
            const partnerNPC = this.npcs.find(n => n.name === npc.family.partner);
            const bondStrength = Math.round((npc.family.familyBonds.get(npc.family.partner) || 0) * 100);
            familyInfo.push(`<strong>Partner:</strong> ${npc.family.partner} (Bond: ${bondStrength}%)`);
        } else if (npc.lifecycle.age >= npc.lifecycle.reproductiveAge) {
            const desire = Math.round(npc.lifecycle.partnershipDesire * 100);
            familyInfo.push(`<strong>Partnership Status:</strong> Single (Desire: ${desire}%)`);
        }
        
        // Children information
        if (npc.family.children.length > 0) {
            const childrenNames = npc.family.children.slice(0, 3).join(', ');
            const moreText = npc.family.children.length > 3 ? ` (+${npc.family.children.length - 3} more)` : '';
            familyInfo.push(`<strong>Children:</strong> ${childrenNames}${moreText}`);
        }
        
        // Parents information
        if (npc.family.parents.length > 0) {
            const parentsNames = npc.family.parents.join(', ');
            familyInfo.push(`<strong>Parents:</strong> ${parentsNames}`);
        }
        
        // Social reputation
        if (npc.socialSystems.reputation !== undefined) {
            const repScore = Math.round(npc.socialSystems.reputation * 100);
            const repText = repScore > 80 ? 'Highly Respected' : 
                           repScore > 60 ? 'Well Regarded' : 
                           repScore > 40 ? 'Mixed Reputation' : 'Poor Standing';
            familyInfo.push(`<strong>Community Standing:</strong> ${repText} (${repScore}%)`);
        }
        
        return familyInfo.length > 0 ? familyInfo.join('<br>') : 'No significant relationships yet';
    }
    
    // Generate consequence and legacy information for NPC display
    getConsequenceInfo(npc) {
        if (!npc.consequences || npc.consequences.actions.length === 0) {
            return '';
        }
        
        let html = '<h5>Legacy & Impact:</h5><div style="font-size: 10px; line-height: 1.2;">';
        
        // Show community influence
        if (npc.consequences.communityInfluence > 0.1) {
            html += `<strong>Community Influence:</strong> ${Math.round(npc.consequences.communityInfluence * 10) / 10}<br>`;
        }
        
        // Show innovations
        if (npc.consequences.innovations.length > 0) {
            const recentInnovations = npc.consequences.innovations.slice(-2);
            html += `<strong>Innovations:</strong> ${recentInnovations.map(i => i.name).join(', ')}<br>`;
        }
        
        // Show cultural contributions
        if (npc.consequences.culturalContributions.length > 0) {
            const contributions = npc.consequences.culturalContributions.slice(-2);
            html += `<strong>Cultural Impact:</strong> ${contributions.map(c => c.type).join(', ')}<br>`;
        }
        
        // Show leadership influence
        if (npc.socialSystems.leadership.followers.length > 0) {
            html += `<strong>Leadership:</strong> ${npc.socialSystems.leadership.followers.length} followers<br>`;
        }
        
        // Show territorial influence
        if (npc.consequences.territorialChanges.length > 0) {
            html += `<strong>Territory:</strong> ${npc.consequences.territorialChanges.length} claims<br>`;
        }
        
        // Show recent significant actions
        const recentActions = npc.consequences.actions.slice(-3).reverse();
        if (recentActions.length > 0) {
            html += `<strong>Recent Actions:</strong><br>`;
            recentActions.forEach(action => {
                const timeAgo = this.getTimeAgo(action.timestamp);
                html += `• ${action.action} (${timeAgo})<br>`;
            });
        }
        
        // Show knowledge inheritance information
        if (npc.knowledge.inheritance) {
            const mentors = npc.knowledge.inheritance.mentors;
            const students = npc.knowledge.inheritance.students;
            
            if (mentors.length > 0) {
                html += `<strong>Learned from:</strong> ${mentors.slice(-2).join(', ')}<br>`;
            }
            
            if (students.length > 0) {
                html += `<strong>Teaching:</strong> ${students.slice(-2).join(', ')}<br>`;
            }
            
            const culturalTraditions = npc.knowledge.inheritance.culturalTraditions.length;
            if (culturalTraditions > 0) {
                html += `<strong>Cultural Knowledge:</strong> ${culturalTraditions} traditions<br>`;
            }
        }
        
        html += '</div>';
        return html;
    }
    
    // Get human-readable time ago string
    getTimeAgo(timestamp) {
        const seconds = Math.floor((Date.now() - timestamp) / 1000);
        
        if (seconds < 60) return `${seconds}s ago`;
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    }
    
    drawPlayer() {
        const screenX = (this.playerX * this.tileSize * this.zoom) + this.offsetX;
        const screenY = (this.playerY * this.tileSize * this.zoom) + this.offsetY;
        const size = this.tileSize * this.zoom;
        
        // Only draw if player is visible on screen
        if (screenX + size >= 0 && screenX <= this.canvas.width &&
            screenY + size >= 0 && screenY <= this.canvas.height) {
            
            this.ctx.save();
            
            // Player shadow
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.fillRect(screenX + size * 0.1, screenY + size * 0.85, size * 0.8, size * 0.1);
            
            // Player body (simple character sprite)
            this.ctx.fillStyle = '#3498db'; // Blue shirt
            this.ctx.fillRect(screenX + size * 0.3, screenY + size * 0.4, size * 0.4, size * 0.4);
            
            // Player head
            this.ctx.fillStyle = '#f4c2a1'; // Skin tone
            this.ctx.fillRect(screenX + size * 0.35, screenY + size * 0.2, size * 0.3, size * 0.25);
            
            // Player hair
            this.ctx.fillStyle = '#8b4513'; // Brown hair
            this.ctx.fillRect(screenX + size * 0.32, screenY + size * 0.15, size * 0.36, size * 0.15);
            
            // Player legs
            this.ctx.fillStyle = '#2c3e50'; // Dark pants
            this.ctx.fillRect(screenX + size * 0.35, screenY + size * 0.75, size * 0.12, size * 0.2);
            this.ctx.fillRect(screenX + size * 0.53, screenY + size * 0.75, size * 0.12, size * 0.2);
            
            // Player arms
            this.ctx.fillStyle = '#f4c2a1'; // Skin tone
            this.ctx.fillRect(screenX + size * 0.2, screenY + size * 0.45, size * 0.15, size * 0.25);
            this.ctx.fillRect(screenX + size * 0.65, screenY + size * 0.45, size * 0.15, size * 0.25);
            
            // Player face details
            this.ctx.fillStyle = '#2c3e50'; // Eyes
            this.ctx.fillRect(screenX + size * 0.4, screenY + size * 0.28, size * 0.04, size * 0.04);
            this.ctx.fillRect(screenX + size * 0.56, screenY + size * 0.28, size * 0.04, size * 0.04);
            
            // Player outline for visibility
            this.ctx.strokeStyle = '#2c3e50';
            this.ctx.lineWidth = Math.max(1, size * 0.03);
            this.ctx.strokeRect(screenX + size * 0.3, screenY + size * 0.15, size * 0.4, size * 0.8);
            
            this.ctx.restore();
        }
    }
    
    render() {
        // Clear canvas
        this.ctx.fillStyle = '#34495e';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Calculate visible tile range
        const startX = Math.max(0, Math.floor(-this.offsetX / (this.tileSize * this.zoom)));
        const endX = Math.min(this.mapSize, Math.ceil((this.canvas.width - this.offsetX) / (this.tileSize * this.zoom)));
        const startY = Math.max(0, Math.floor(-this.offsetY / (this.tileSize * this.zoom)));
        const endY = Math.min(this.mapSize, Math.ceil((this.canvas.height - this.offsetY) / (this.tileSize * this.zoom)));
        
        // Draw tiles
        for (let y = startY; y < endY; y++) {
            for (let x = startX; x < endX; x++) {
                this.drawTile(x, y, this.map[y][x]);
            }
        }
        
        // Draw grid if enabled
        if (this.showGrid && this.zoom >= 0.5) {
            this.drawGrid(startX, endX, startY, endY);
        }
        
        // Draw buildings and construction sites
        this.buildings.forEach(building => {
            this.drawBuilding(building);
        });
        
        this.buildingSites.forEach(site => {
            this.drawConstructionSite(site);
        });
        
        // Draw NPCs
        this.npcs.forEach(npc => {
            this.drawNPC(npc);
        });
        
        // Draw animals
        this.animals.forEach(animal => {
            this.drawAnimal(animal);
        });
        
        // Draw player on top of everything (DISABLED)
        if (this.playerEnabled) {
            this.drawPlayer();
        }
    }
    
    drawGrid(startX, endX, startY, endY) {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        this.ctx.lineWidth = 1;
        
        // Vertical lines
        for (let x = startX; x <= endX; x++) {
            const screenX = (x * this.tileSize * this.zoom) + this.offsetX;
            this.ctx.beginPath();
            this.ctx.moveTo(screenX, (startY * this.tileSize * this.zoom) + this.offsetY);
            this.ctx.lineTo(screenX, (endY * this.tileSize * this.zoom) + this.offsetY);
            this.ctx.stroke();
        }
        
        // Horizontal lines
        for (let y = startY; y <= endY; y++) {
            const screenY = (y * this.tileSize * this.zoom) + this.offsetY;
            this.ctx.beginPath();
            this.ctx.moveTo((startX * this.tileSize * this.zoom) + this.offsetX, screenY);
            this.ctx.lineTo((endX * this.tileSize * this.zoom) + this.offsetX, screenY);
            this.ctx.stroke();
        }
    }
    
    updateTerrainCounts() {
        const counts = {
            [this.TERRAIN.GRASS]: 0,
            [this.TERRAIN.FOREST]: 0,
            [this.TERRAIN.MOUNTAIN]: 0,
            [this.TERRAIN.WATER]: 0,
            [this.TERRAIN.BEACH]: 0
        };
        
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                counts[this.map[y][x]]++;
            }
        }
        
        document.getElementById('grassCount').textContent = counts[this.TERRAIN.GRASS];
        document.getElementById('forestCount').textContent = counts[this.TERRAIN.FOREST];
        document.getElementById('mountainCount').textContent = counts[this.TERRAIN.MOUNTAIN];
        document.getElementById('waterCount').textContent = counts[this.TERRAIN.WATER];
        document.getElementById('beachCount').textContent = counts[this.TERRAIN.BEACH];
    }
    
    updateResourceCounts() {
        const resourceCounts = {};
        let totalResources = 0;
        
        // Initialize counts
        Object.values(this.RESOURCES).forEach(resource => {
            resourceCounts[resource] = 0;
        });
        
        // Count resources
        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const resource = this.resources[y][x];
                if (resource && resource.type && resource.quantity > 0) {
                    resourceCounts[resource.type] += resource.quantity;
                    totalResources++;
                }
            }
        }
        
        // Update UI
        document.getElementById('woodCount').textContent = resourceCounts[this.RESOURCES.WOOD];
        document.getElementById('stoneCount').textContent = resourceCounts[this.RESOURCES.STONE];
        document.getElementById('berriesCount').textContent = resourceCounts[this.RESOURCES.BERRIES];
        document.getElementById('herbsCount').textContent = resourceCounts[this.RESOURCES.HERBS];
        document.getElementById('fishCount').textContent = resourceCounts[this.RESOURCES.FISH];
        document.getElementById('sandCount').textContent = resourceCounts[this.RESOURCES.SAND];
        document.getElementById('ironCount').textContent = resourceCounts[this.RESOURCES.IRON];
        document.getElementById('waterResourceCount').textContent = resourceCounts[this.RESOURCES.WATER];
        document.getElementById('totalResourceTiles').textContent = totalResources;
    }

    // Update AI debug display
    updateAIDebugDisplay() {
        if (!this.aiDebugInfo) return;
        
        const aiCallCountEl = document.getElementById('aiCallCount');
        const lastAICallEl = document.getElementById('lastAICall');
        const lastAIReasonEl = document.getElementById('lastAIReason');
        
        if (aiCallCountEl) aiCallCountEl.textContent = this.aiDebugInfo.callCount;
        if (lastAICallEl) lastAICallEl.textContent = this.aiDebugInfo.lastCall;
        if (lastAIReasonEl) {
            lastAIReasonEl.textContent = this.aiDebugInfo.lastReason;
            lastAIReasonEl.style.fontSize = '10px';
        }
    }
    
    drawBuilding(building) {
        const screenX = (building.x * this.tileSize * this.zoom) + this.offsetX;
        const screenY = (building.y * this.tileSize * this.zoom) + this.offsetY;
        const size = this.tileSize * this.zoom;
        
        // Only draw if building is visible on screen
        if (screenX + size >= 0 && screenX <= this.canvas.width &&
            screenY + size >= 0 && screenY <= this.canvas.height) {
            
            this.ctx.save();
            
            // Building shadow
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
            this.ctx.fillRect(screenX + size * 0.1, screenY + size * 0.9, size * 0.9, size * 0.1);
            
            // Building base color based on type
            let buildingColor;
            switch (building.type) {
                case 'fortress':
                    buildingColor = '#2c3e50';
                    break;
                case 'shelter':
                    buildingColor = '#8b4513';
                    break;
                case 'workshop':
                    buildingColor = '#34495e';
                    break;
                case 'lean-to':
                    buildingColor = '#795548';
                    break;
                default:
                    buildingColor = '#7f8c8d';
            }
            
            // Main building structure
            this.ctx.fillStyle = buildingColor;
            this.ctx.fillRect(screenX, screenY + size * 0.3, size, size * 0.7);
            
            // Building roof/top
            this.ctx.fillStyle = '#e74c3c';
            this.ctx.beginPath();
            this.ctx.moveTo(screenX - size * 0.1, screenY + size * 0.3);
            this.ctx.lineTo(screenX + size * 0.5, screenY);
            this.ctx.lineTo(screenX + size * 1.1, screenY + size * 0.3);
            this.ctx.fill();
            
            // Building details
            this.ctx.fillStyle = '#f39c12';
            this.ctx.fillRect(screenX + size * 0.2, screenY + size * 0.5, size * 0.2, size * 0.3);
            this.ctx.fillRect(screenX + size * 0.6, screenY + size * 0.5, size * 0.2, size * 0.3);
            
            // Building outline
            this.ctx.strokeStyle = '#2c3e50';
            this.ctx.lineWidth = Math.max(1, size * 0.05);
            this.ctx.strokeRect(screenX, screenY + size * 0.3, size, size * 0.7);
            
            // Name label if zoomed in enough
            if (this.zoom >= 1.0) {
                this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
                this.ctx.fillRect(screenX, screenY - size * 0.25, size, size * 0.15);
                
                this.ctx.fillStyle = 'white';
                this.ctx.font = `${Math.max(8, size * 0.1)}px Arial`;
                this.ctx.textAlign = 'center';
                this.ctx.fillText(building.name, screenX + size * 0.5, screenY - size * 0.15);
                this.ctx.textAlign = 'left';
            }
            
            this.ctx.restore();
        }
    }
    
    drawConstructionSite(site) {
        const screenX = (site.x * this.tileSize * this.zoom) + this.offsetX;
        const screenY = (site.y * this.tileSize * this.zoom) + this.offsetY;
        const size = this.tileSize * this.zoom;
        
        // Only draw if construction site is visible on screen
        if (screenX + size >= 0 && screenX <= this.canvas.width &&
            screenY + size >= 0 && screenY <= this.canvas.height) {
            
            this.ctx.save();
            
            // Construction progress outline
            this.ctx.strokeStyle = '#f39c12';
            this.ctx.lineWidth = Math.max(2, size * 0.08);
            this.ctx.setLineDash([5, 5]);
            this.ctx.strokeRect(screenX, screenY + size * 0.3, size, size * 0.7);
            this.ctx.setLineDash([]);
            
            // Progress bar
            const progress = site.progress / site.maxProgress;
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.fillRect(screenX, screenY + size * 0.2, size, size * 0.1);
            
            this.ctx.fillStyle = '#27ae60';
            this.ctx.fillRect(screenX, screenY + size * 0.2, size * progress, size * 0.1);
            
            // Construction materials scattered
            this.ctx.fillStyle = '#8b4513';
            this.ctx.fillRect(screenX + size * 0.1, screenY + size * 0.8, size * 0.15, size * 0.1);
            this.ctx.fillRect(screenX + size * 0.7, screenY + size * 0.7, size * 0.2, size * 0.15);
            
            this.ctx.fillStyle = '#95a5a6';
            this.ctx.fillRect(screenX + size * 0.4, screenY + size * 0.9, size * 0.1, size * 0.08);
            this.ctx.fillRect(screenX + size * 0.8, screenY + size * 0.5, size * 0.12, size * 0.1);
            
            // Construction label
            if (this.zoom >= 0.8) {
                this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
                this.ctx.fillRect(screenX, screenY - size * 0.3, size, size * 0.2);
                
                this.ctx.fillStyle = 'white';
                this.ctx.font = `${Math.max(6, size * 0.08)}px Arial`;
                this.ctx.textAlign = 'center';
                this.ctx.fillText(`🏗️ ${site.name}`, screenX + size * 0.5, screenY - size * 0.2);
                this.ctx.fillText(`${Math.round(progress * 100)}%`, screenX + size * 0.5, screenY - size * 0.1);
                this.ctx.textAlign = 'left';
            }
            
            this.ctx.restore();
        }
    }
    
    setupEventListeners() {
        // Mouse wheel zoom (towards cursor)
        this.canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            
            // Get mouse position relative to canvas
            const rect = this.canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            // Calculate world position before zoom
            const worldXBefore = (mouseX - this.offsetX) / (this.tileSize * this.zoom);
            const worldYBefore = (mouseY - this.offsetY) / (this.tileSize * this.zoom);
            
            // Apply zoom
            const zoomFactor = e.deltaY > 0 ? 0.95 : 1.05;
            const oldZoom = this.zoom;
            this.zoom = Math.max(0.1, Math.min(5.0, this.zoom * zoomFactor));
            
            // Calculate world position after zoom
            const worldXAfter = (mouseX - this.offsetX) / (this.tileSize * this.zoom);
            const worldYAfter = (mouseY - this.offsetY) / (this.tileSize * this.zoom);
            
            // Adjust offset to keep the same world point under the mouse
            this.offsetX += (worldXAfter - worldXBefore) * this.tileSize * this.zoom;
            this.offsetY += (worldYAfter - worldYBefore) * this.tileSize * this.zoom;
            
            document.getElementById('zoomLevel').textContent = this.zoom.toFixed(1);
            this.updateViewInfo();
            this.render();
        });
        
        // Keyboard input for WASD movement
        document.addEventListener('keydown', (e) => {
            this.keysPressed.add(e.code);
            this.handleKeyPress();
            
            // Prevent default scrolling for arrow keys and WASD
            if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
                e.preventDefault();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keysPressed.delete(e.code);
        });
        
        // Mouse drag to pan and NPC clicking
        this.canvas.addEventListener('mousedown', (e) => {
            // Check if we clicked on an NPC first
            const rect = this.canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            const clickedNPC = this.getNPCAt(mouseX, mouseY);
            if (clickedNPC) {
                this.selectedNPC = clickedNPC;
                this.updateNPCInfo();
                this.updateNPCList();
                this.render();
                return; // Don't start dragging if we clicked an NPC
            }
            
            // Start dragging for map panning
            this.isDragging = true;
            this.lastMouseX = e.clientX;
            this.lastMouseY = e.clientY;
        });
        
        this.canvas.addEventListener('mousemove', (e) => {
            if (this.isDragging) {
                const deltaX = e.clientX - this.lastMouseX;
                const deltaY = e.clientY - this.lastMouseY;
                
                this.offsetX += deltaX;
                this.offsetY += deltaY;
                
                this.lastMouseX = e.clientX;
                this.lastMouseY = e.clientY;
                
                this.updateViewInfo();
                this.render();
            }
            
            // Update mouse position display
            const rect = this.canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            const tileX = Math.floor((mouseX - this.offsetX) / (this.tileSize * this.zoom));
            const tileY = Math.floor((mouseY - this.offsetY) / (this.tileSize * this.zoom));
            
            if (tileX >= 0 && tileX < this.mapSize && tileY >= 0 && tileY < this.mapSize) {
                const terrain = this.map[tileY][tileX];
                const resource = this.resources[tileY][tileX];
                const terrainProps = this.TERRAIN_PROPS[terrain];
                
                let posText = `${tileX}, ${tileY} (${terrainProps.name})`;
                
                // Add walkability indicator
                if (terrainProps.walkable) {
                    posText += ' ✓';
                } else {
                    posText += ' ✗';
                }
                
                // Add resource info
                if (resource && resource.type && resource.quantity > 0) {
                    posText += ` - ${resource.type}: ${resource.quantity}`;
                }
                
                document.getElementById('mousePos').textContent = posText;
                
                // Update cursor based on walkability
                this.canvas.style.cursor = terrainProps.walkable ? 'crosshair' : 'not-allowed';
            } else {
                document.getElementById('mousePos').textContent = '-';
                this.canvas.style.cursor = 'crosshair';
            }
        });
        
        this.canvas.addEventListener('mouseup', () => {
            this.isDragging = false;
        });
        
        this.canvas.addEventListener('mouseleave', () => {
            this.isDragging = false;
        });
    }
    
    // Find alternative walkable target when NPC gets stuck
    findAlternativeTarget(npc, originalTargetX, originalTargetY) {
        console.log(`[DEBUG] Finding alternative target for ${npc.name} from (${npc.x}, ${npc.y}) to original (${originalTargetX}, ${originalTargetY})`);
        
        const searchRadius = 8; // Reduced for better performance
        const alternatives = [];
        
        // First, try to find targets that are actually reachable by checking the first step
        for (let dx = -searchRadius; dx <= searchRadius; dx += 2) { // Step by 2 for better performance
            for (let dy = -searchRadius; dy <= searchRadius; dy += 2) {
                const newX = originalTargetX + dx;
                const newY = originalTargetY + dy;
                
                // Skip if out of bounds
                if (newX < 0 || newX >= this.mapSize || newY < 0 || newY >= this.mapSize) continue;
                
                // Skip if not walkable
                if (!this.isWalkable(newX, newY)) continue;
                
                // Skip if this is the same target that was already unreachable
                if (newX === originalTargetX && newY === originalTargetY) continue;
                
                // Check if we can at least make the first step toward this target
                const canMakeFirstStep = this.canMakeFirstStepToward(npc, newX, newY);
                if (!canMakeFirstStep) continue;
                
                // Calculate distance from NPC and from original target
                const distanceFromNPC = Math.abs(npc.x - newX) + Math.abs(npc.y - newY);
                const distanceFromOriginal = Math.abs(originalTargetX - newX) + Math.abs(originalTargetY - newY);
                
                // Check if this target requires going in a blocked direction
                const requiresBlockedDirection = this.requiresMovingThroughBlockedArea(npc, newX, newY);
                const routeBonus = requiresBlockedDirection ? 50 : 0; // Penalty for blocked routes
                
                // Prefer positions closer to original target but reachable
                alternatives.push({
                    x: newX,
                    y: newY,
                    distanceFromNPC: distanceFromNPC,
                    distanceFromOriginal: distanceFromOriginal,
                    score: distanceFromOriginal + (distanceFromNPC * 0.3) + routeBonus // Weighted score with route penalty
                });
            }
        }
        
        // If no good alternatives found around the original target, try completely different areas
        if (alternatives.length === 0) {
            console.log(`[DEBUG] No alternatives near original target, trying different areas for ${npc.name}`);
            return this.findCompletelyDifferentTarget(npc);
        }
        
        // Sort by score (lower is better) and return the best option
        alternatives.sort((a, b) => a.score - b.score);
        
        console.log(`[DEBUG] Found ${alternatives.length} alternative targets for ${npc.name}`);
        if (alternatives.length > 0) {
            console.log(`[DEBUG] Best alternative: (${alternatives[0].x}, ${alternatives[0].y}) with score ${alternatives[0].score}`);
        }
        
        // Return closest alternative, or null if none found
        return alternatives.length > 0 ? alternatives[0] : null;
    }
    
    // Check if NPC can make at least one step toward a target (including indirect routes)
    canMakeFirstStepToward(npc, targetX, targetY) {
        // Check direct path first
        if (npc.x < targetX && this.isWalkable(npc.x + 1, npc.y)) return true;
        if (npc.x > targetX && this.isWalkable(npc.x - 1, npc.y)) return true;
        if (npc.y < targetY && this.isWalkable(npc.x, npc.y + 1)) return true;
        if (npc.y > targetY && this.isWalkable(npc.x, npc.y - 1)) return true;
        
        // If direct path is blocked, check if we can move in any direction (for indirect routes)
        const anyMovementPossible = [
            this.isWalkable(npc.x + 1, npc.y), // East
            this.isWalkable(npc.x - 1, npc.y), // West
            this.isWalkable(npc.x, npc.y + 1), // South
            this.isWalkable(npc.x, npc.y - 1)  // North
        ].some(walkable => walkable);
        
        return anyMovementPossible;
    }
    
    // Check if reaching a target requires moving through a blocked area
    requiresMovingThroughBlockedArea(npc, targetX, targetY) {
        // Simple check: is the direct path blocked?
        const deltaX = targetX - npc.x;
        const deltaY = targetY - npc.y;
        
        // Check the first step in the direction of the target
        let blockedDirection = false;
        
        if (deltaX > 0 && !this.isWalkable(npc.x + 1, npc.y)) {
            blockedDirection = true; // Eastward movement blocked
        }
        if (deltaX < 0 && !this.isWalkable(npc.x - 1, npc.y)) {
            blockedDirection = true; // Westward movement blocked
        }
        if (deltaY > 0 && !this.isWalkable(npc.x, npc.y + 1)) {
            blockedDirection = true; // Southward movement blocked
        }
        if (deltaY < 0 && !this.isWalkable(npc.x, npc.y - 1)) {
            blockedDirection = true; // Northward movement blocked
        }
        
        // console.log(`[DEBUG] ${npc.name} checking blocked area to (${targetX}, ${targetY}): ${blockedDirection ? 'BLOCKED' : 'CLEAR'}`);
        return blockedDirection;
    }
    
    // Find a completely different target when local alternatives fail
    findCompletelyDifferentTarget(npc) {
        console.log(`[DEBUG] Finding completely different target for ${npc.name} - some areas may be unreachable until technology develops`);
        
        const alternatives = [];
        const searchRadius = 20; // Reasonable search radius - not entire map
        
        // Try areas in different quadrants from the NPC's current position
        const quadrants = [
            { offsetX: 10, offsetY: 10 },   // Southeast
            { offsetX: -10, offsetY: 10 },  // Southwest  
            { offsetX: 10, offsetY: -10 },  // Northeast
            { offsetX: -10, offsetY: -10 }  // Northwest
        ];
        
        quadrants.forEach(quadrant => {
            const centerX = Math.max(0, Math.min(this.mapSize - 1, npc.x + quadrant.offsetX));
            const centerY = Math.max(0, Math.min(this.mapSize - 1, npc.y + quadrant.offsetY));
            
            // Search around this quadrant center
            for (let dx = -searchRadius; dx <= searchRadius; dx += 5) { // Step by 5 for efficiency
                for (let dy = -searchRadius; dy <= searchRadius; dy += 5) {
                    const newX = centerX + dx;
                    const newY = centerY + dy;
                    
                    if (newX >= 0 && newX < this.mapSize && newY >= 0 && newY < this.mapSize) {
                        if (this.isWalkable(newX, newY)) {
                            // Check if this area was previously marked as unreachable
                            const areaKey = `${Math.floor(newX/10)}_${Math.floor(newY/10)}`;
                            if (npc.unreachableAreas && npc.unreachableAreas.has(areaKey)) {
                                continue; // Skip areas we know are unreachable with current technology
                            }
                            
                            // Ensure NPC can make at least one move toward this target
                            const canMakeFirstStep = this.canMakeFirstStepToward(npc, newX, newY);
                            
                            if (canMakeFirstStep) {
                                const distance = Math.abs(npc.x - newX) + Math.abs(npc.y - newY);
                                
                                alternatives.push({
                                    x: newX,
                                    y: newY,
                                    score: distance + Math.random() * 10 // Add randomness for variety
                                });
                            }
                        }
                    }
                }
            }
        });
        
        if (alternatives.length > 0) {
            // Sort by score and return a reasonably close option
            alternatives.sort((a, b) => a.score - b.score);
            console.log(`[DEBUG] Found ${alternatives.length} different area targets for ${npc.name}, choosing (${alternatives[0].x}, ${alternatives[0].y})`);
            return alternatives[0];
        }
        
        console.log(`[DEBUG] No different area targets found for ${npc.name}, using random fallback`);
        
        // Last resort: find any walkable tile anywhere on the map
        for (let attempts = 0; attempts < 50; attempts++) {
            const randomX = Math.floor(Math.random() * this.mapSize);
            const randomY = Math.floor(Math.random() * this.mapSize);
            
            if (this.isWalkable(randomX, randomY)) {
                const canMakeFirstStep = this.canMakeFirstStepToward(npc, randomX, randomY);
                if (canMakeFirstStep) {
                    console.log(`[DEBUG] Random fallback target for ${npc.name}: (${randomX}, ${randomY})`);
                    return { x: randomX, y: randomY, score: 999 };
                }
            }
        }
        
        return null; // Truly stuck - no walkable areas reachable
    }
}

// Global functions for UI buttons
let mapGenerator;

function generateNewMap() {
    mapGenerator.generateMap();
    if (mapGenerator.playerEnabled) {
        mapGenerator.centerCameraOnPlayer();
    }
    mapGenerator.render();
}

function toggleGrid() {
    mapGenerator.showGrid = !mapGenerator.showGrid;
    mapGenerator.render();
}

function zoomIn() {
    mapGenerator.zoom = Math.min(5.0, mapGenerator.zoom * 1.2);
    document.getElementById('zoomLevel').textContent = mapGenerator.zoom.toFixed(1);
    mapGenerator.render();
}

function zoomOut() {
    mapGenerator.zoom = Math.max(0.1, mapGenerator.zoom * 0.8);
    document.getElementById('zoomLevel').textContent = mapGenerator.zoom.toFixed(1);
    mapGenerator.updateViewInfo();
    mapGenerator.render();
}

function togglePlayer() {
    const enabled = mapGenerator.togglePlayer();
    const button = document.getElementById('playerToggle');
    button.textContent = enabled ? 'Disable Player' : 'Enable Player';
    button.style.backgroundColor = enabled ? '#e74c3c' : '#27ae60';
}

// Simulation control functions
function toggleSimulation() {
    const button = document.getElementById('playPauseBtn');
    
    if (mapGenerator.simulationRunning) {
        mapGenerator.pauseSimulation();
        button.textContent = '▶️ Play';
        button.style.backgroundColor = '#27ae60';
    } else {
        mapGenerator.resumeSimulation();
        button.textContent = '⏸️ Pause';
        button.style.backgroundColor = '#e67e22';
    }
}

function changeSimulationSpeed() {
    const speedControl = document.getElementById('speedControl');
    const newSpeed = parseInt(speedControl.value);
    mapGenerator.changeSpeed(newSpeed);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    mapGenerator = new MapGenerator();
    window.mapGenerator = mapGenerator; // Make globally accessible for pause checks
    
    // Check AI Service availability
    if (window.AIService) {
        console.log('[AI] AIService is available and ready!');
        console.log('[AI] API Key status:', window.AIService.apiKey ? 'API key loaded' : 'NO API KEY - AI WILL NOT WORK');
        mapGenerator.logEvent('🤖 AI-powered NPCs activated - true intelligence enabled!', 'world');
        
        // Test AI connection briefly
        if (window.AIService.apiKey) {
            console.log('[AI] API key is present, AI should work correctly');
        } else {
            console.error('[AI] ERROR: No API key! Please refresh and enter your OpenAI API key');
            mapGenerator.logEvent('❌ AI ERROR: No API key provided!', 'world');
        }
    } else {
        console.log('[AI] AIService not found - NPCs will use fallback logic');
        mapGenerator.logEvent('⚠️ AI service unavailable - using fallback NPC logic', 'world');
    }
    
    // Initialize the event log
    mapGenerator.logEvent('🌍 World simulation started', 'world');
    mapGenerator.logEvent('👥 3 survivors appear in the wilderness', 'world');
});