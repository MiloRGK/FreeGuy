// Knowledge System - Manages NPC learning, experiments, and knowledge inheritance
class KnowledgeSystem {
    constructor(npc) {
        this.npc = npc;
        this.resources = new Map();
        this.techniques = new Map();
        this.experiments = new Map();
        this.successes = new Map();
        this.failures = new Map();
        this.episodicMemory = [];
        this.compressedHistory = null;
        this.lastKnowledgeUpdate = Date.now();
    }

    // Add new knowledge with relevance scoring
    addKnowledge(type, key, data, relevanceScore = 1.0) {
        const knowledgeEntry = {
            ...data,
            learnedAt: Date.now(),
            relevanceScore: relevanceScore,
            timesReferenced: 0,
            lastReferenced: Date.now()
        };

        switch (type) {
            case 'resource':
                this.resources.set(key, knowledgeEntry);
                break;
            case 'technique':
                this.techniques.set(key, knowledgeEntry);
                break;
            case 'experiment':
                this.experiments.set(key, knowledgeEntry);
                break;
            case 'success':
                this.successes.set(key, knowledgeEntry);
                break;
            case 'failure':
                this.failures.set(key, knowledgeEntry);
                break;
        }

        this.lastKnowledgeUpdate = Date.now();
    }

    // Get most relevant knowledge for current situation
    getRelevantKnowledge(situationType, maxItems = 3) {
        const allKnowledge = new Map();
        
        // Combine all knowledge types with relevance scoring
        this.experiments.forEach((data, key) => {
            const relevance = this.calculateRelevance(key, data, situationType);
            allKnowledge.set(`experiment:${key}`, { ...data, relevance, type: 'experiment' });
        });

        this.techniques.forEach((data, key) => {
            const relevance = this.calculateRelevance(key, data, situationType);
            allKnowledge.set(`technique:${key}`, { ...data, relevance, type: 'technique' });
        });

        this.resources.forEach((data, key) => {
            const relevance = this.calculateRelevance(key, data, situationType);
            allKnowledge.set(`resource:${key}`, { ...data, relevance, type: 'resource' });
        });

        // Sort by relevance and return top items
        return Array.from(allKnowledge.entries())
            .sort((a, b) => b[1].relevance - a[1].relevance)
            .slice(0, maxItems);
    }

    // Calculate knowledge relevance for current situation
    calculateRelevance(key, data, situationType) {
        let relevance = data.relevanceScore || 1.0;

        // Boost relevance based on situation type
        if (situationType === 'survival' && key.includes('food') || key.includes('water')) {
            relevance *= 2.0;
        } else if (situationType === 'creative' && key.includes('experiment')) {
            relevance *= 1.5;
        } else if (situationType === 'social' && key.includes('trade') || key.includes('social')) {
            relevance *= 1.5;
        }

        // Decay relevance over time if not used
        const daysSinceReferenced = (Date.now() - (data.lastReferenced || Date.now())) / (1000 * 60 * 60 * 24);
        const decayFactor = Math.max(0.1, 1.0 - (daysSinceReferenced * 0.05));
        relevance *= decayFactor;

        // Boost relevance based on usage frequency
        const usageBoost = Math.min(2.0, 1.0 + (data.timesReferenced || 0) * 0.1);
        relevance *= usageBoost;

        return relevance;
    }

    // Add episodic memory with automatic compression
    addMemory(thought, importance = 'normal') {
        const memory = {
            thought: thought,
            timestamp: Date.now(),
            importance: importance,
            references: 0
        };

        this.episodicMemory.unshift(memory);

        // Compress memories if too many
        if (this.episodicMemory.length > 50) {
            this.compressOldMemories();
        }
    }

    // Compress old memories to prevent unbounded growth
    async compressOldMemories() {
        if (this.episodicMemory.length > 30 && window.AIService) {
            try {
                const oldMemories = this.episodicMemory.slice(15); // Keep 15 recent memories
                const memoriesToCompress = oldMemories.map(m => m.thought).join('. ');

                const compressionPrompt = `
                Summarize this NPC's life experiences into key themes and patterns:
                ${memoriesToCompress}
                
                Extract:
                - 3 most important life lessons learned
                - 2 biggest personality-shaping events  
                - 3 key relationships and their impacts
                - 2 major failures and what they learned
                - 2 proudest achievements
                
                Create a compressed life summary (200 words max).
                `;

                const compressed = await window.AIService.makeRequest([{
                    role: 'user',
                    content: compressionPrompt
                }], 0.7, 200);

                this.compressedHistory = compressed;
                this.episodicMemory = this.episodicMemory.slice(0, 15); // Keep only recent memories

                console.log(`[KNOWLEDGE] Compressed memories for ${this.npc.name}: ${oldMemories.length} memories condensed`);
            } catch (error) {
                console.log(`[KNOWLEDGE] Memory compression failed for ${this.npc.name}:`, error);
            }
        }
    }

    // Get formatted knowledge for AI prompts
    getFormattedKnowledge(situationType = 'general') {
        const relevant = this.getRelevantKnowledge(situationType, 5);
        
        const formatted = {
            experiments: [],
            techniques: [],
            resources: [],
            successes: [],
            failures: []
        };

        relevant.forEach(([key, data]) => {
            const cleanKey = key.replace(/^(experiment|technique|resource|success|failure):/, '');
            const description = data.description || data.idea || 'learned knowledge';
            
            switch (data.type) {
                case 'experiment':
                    formatted.experiments.push(`${cleanKey} (${description})`);
                    break;
                case 'technique':
                    formatted.techniques.push(`${cleanKey}: ${description}`);
                    break;
                case 'resource':
                    formatted.resources.push(`${cleanKey}: ${description}`);
                    break;
            }
        });

        // Add recent successes and failures
        if (this.successes.size > 0) {
            Array.from(this.successes.entries()).slice(-2).forEach(([activity, data]) => {
                formatted.successes.push(`${activity}: ${data.lesson || 'positive outcome'}`);
            });
        }

        if (this.failures.size > 0) {
            Array.from(this.failures.entries()).slice(-2).forEach(([activity, data]) => {
                formatted.failures.push(`${activity}: ${data.lesson || 'learned what not to do'}`);
            });
        }

        return formatted;
    }

    // Inherit knowledge from parents (used in child growth system)
    inheritFromParents(parentNPCs) {
        parentNPCs.forEach(parent => {
            if (!parent || !parent.knowledge) return;

            // Inherit a subset of parent's knowledge
            parent.knowledge.techniques.forEach((data, name) => {
                if (Math.random() < 0.3) { // 30% chance to inherit each technique
                    this.addKnowledge('technique', name, {
                        ...data,
                        inheritedFrom: parent.name,
                        inheritedAt: Date.now()
                    });
                }
            });

            // Inherit resource knowledge
            parent.knowledge.resources.forEach((data, resource) => {
                if (Math.random() < 0.5) { // 50% chance to inherit resource knowledge
                    this.addKnowledge('resource', resource, {
                        ...data,
                        inheritedFrom: parent.name,
                        inheritedAt: Date.now()
                    });
                }
            });

            // Inherit some successful experiments
            parent.knowledge.experiments.forEach((data, experiment) => {
                if (data.attempts >= 2 && Math.random() < 0.2) { // 20% chance for proven experiments
                    this.addKnowledge('experiment', experiment, {
                        ...data,
                        attempts: Math.max(1, Math.floor(data.attempts / 2)), // Inherited knowledge is less certain
                        inheritedFrom: parent.name,
                        inheritedAt: Date.now()
                    });
                }
            });
        });

        console.log(`[KNOWLEDGE] ${this.npc.name} inherited knowledge from ${parentNPCs.length} parents`);
    }

    // Check if NPC has specific knowledge
    hasKnowledge(type, key) {
        switch (type) {
            case 'resource':
                return this.resources.has(key);
            case 'technique':
                return this.techniques.has(key);
            case 'experiment':
                return this.experiments.has(key);
            default:
                return false;
        }
    }

    // Get knowledge statistics for debugging
    getKnowledgeStats() {
        return {
            resources: this.resources.size,
            techniques: this.techniques.size,
            experiments: this.experiments.size,
            successes: this.successes.size,
            failures: this.failures.size,
            memories: this.episodicMemory.length,
            hasCompressedHistory: !!this.compressedHistory
        };
    }
}