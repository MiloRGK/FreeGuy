// Personality Evolution System - NPCs' personalities evolve based on experiences
class PersonalityEvolution {
    constructor(npc) {
        this.npc = npc;
        this.significantExperiences = [];
        this.personalityTraits = this.initializeTraits();
        this.evolutionHistory = [];
        this.lastEvolutionCheck = Date.now();
        this.evolutionThreshold = 3; // Number of significant experiences before evolution
    }

    // Initialize personality traits for tracking evolution
    initializeTraits() {
        return {
            core: {
                // Core traits that change slowly
                resilience: Math.random() * 0.4 + 0.3, // 0.3-0.7
                empathy: Math.random() * 0.6 + 0.2, // 0.2-0.8
                ambition: Math.random() * 0.8 + 0.1, // 0.1-0.9
                traditionalism: Math.random() * 0.7 + 0.15, // 0.15-0.85
                riskTaking: Math.random() * 0.6 + 0.2 // 0.2-0.8
            },
            adaptive: {
                // Traits that adapt more quickly to experiences
                trustingness: 0.5,
                optimism: 0.6,
                aggressiveness: 0.3,
                cooperativeness: 0.7,
                innovation: this.npc.attributes.creativity / 100
            },
            contextual: {
                // Situation-specific traits
                leadership_confidence: 0.4,
                social_anxiety: 0.3,
                survival_focus: 0.5,
                creative_expression: 0.5
            }
        };
    }

    // Add a significant experience that might trigger personality evolution
    addSignificantExperience(experienceType, details, impact = 'medium') {
        const experience = {
            type: experienceType,
            details: details,
            impact: impact, // 'low', 'medium', 'high', 'traumatic'
            timestamp: Date.now(),
            processed: false,
            emotionalWeight: this.calculateEmotionalWeight(experienceType, impact)
        };

        this.significantExperiences.push(experience);

        // Trigger immediate evolution for traumatic experiences
        if (impact === 'traumatic') {
            this.processTraumaticExperience(experience);
        }

        // Check if ready for general personality evolution
        if (this.significantExperiences.filter(exp => !exp.processed).length >= this.evolutionThreshold) {
            this.triggerPersonalityEvolution();
        }

        console.log(`[PERSONALITY] ${this.npc.name} experienced: ${experienceType} (${impact} impact)`);
    }

    // Calculate emotional weight of an experience
    calculateEmotionalWeight(experienceType, impact) {
        const baseWeights = {
            'death_of_loved_one': 1.0,
            'betrayal': 0.8,
            'major_success': 0.7,
            'discovery': 0.6,
            'leadership_role': 0.6,
            'romantic_relationship': 0.7,
            'community_conflict': 0.5,
            'survival_crisis': 0.8,
            'creative_breakthrough': 0.6,
            'trade_success': 0.4,
            'social_rejection': 0.6,
            'learning_achievement': 0.5
        };

        const baseWeight = baseWeights[experienceType] || 0.3;
        
        const impactMultipliers = {
            'low': 0.5,
            'medium': 1.0,
            'high': 1.5,
            'traumatic': 2.5
        };

        return baseWeight * (impactMultipliers[impact] || 1.0);
    }

    // Process traumatic experiences immediately
    processTraumaticExperience(experience) {
        switch (experience.type) {
            case 'death_of_loved_one':
                this.personalityTraits.adaptive.optimism -= 0.3;
                this.personalityTraits.adaptive.trustingness -= 0.2;
                this.personalityTraits.core.resilience += 0.1; // Trauma can build resilience
                this.personalityTraits.contextual.social_anxiety += 0.2;
                break;
                
            case 'betrayal':
                this.personalityTraits.adaptive.trustingness -= 0.4;
                this.personalityTraits.adaptive.aggressiveness += 0.2;
                this.personalityTraits.adaptive.cooperativeness -= 0.3;
                break;
                
            case 'survival_crisis':
                this.personalityTraits.core.resilience += 0.2;
                this.personalityTraits.contextual.survival_focus += 0.3;
                this.personalityTraits.core.riskTaking -= 0.2;
                break;
        }

        this.capTraitValues();
        experience.processed = true;
        
        console.log(`[PERSONALITY] ${this.npc.name} processed traumatic experience: ${experience.type}`);
    }

    // Trigger comprehensive personality evolution
    async triggerPersonalityEvolution() {
        const unprocessedExperiences = this.significantExperiences.filter(exp => !exp.processed);
        
        if (unprocessedExperiences.length === 0) return;

        // Use AI to determine personality evolution if available
        if (window.AdvancedAIService || window.AIService) {
            await this.aiDrivenEvolution(unprocessedExperiences);
        } else {
            this.heuristicEvolution(unprocessedExperiences);
        }

        // Mark experiences as processed
        unprocessedExperiences.forEach(exp => exp.processed = true);
        
        // Update NPC attributes based on personality changes
        this.updateNPCAttributes();
        
        // Record evolution in history
        this.recordEvolution(unprocessedExperiences);
        
        console.log(`[PERSONALITY] ${this.npc.name} underwent personality evolution based on ${unprocessedExperiences.length} experiences`);
    }

    // AI-driven personality evolution
    async aiDrivenEvolution(experiences) {
        const aiService = window.AdvancedAIService || window.AIService;
        
        try {
            const experienceSummary = experiences.map(exp => 
                `${exp.type} (${exp.impact}): ${exp.details}`
            ).join('\n');

            const currentTraits = this.formatTraitsForAI();

            const evolutionPrompt = `${this.npc.name} has experienced significant events that might change their personality:

Recent experiences:
${experienceSummary}

Current personality traits (0.0-1.0 scale):
${currentTraits}

Past experiences summary: ${this.npc.knowledge.compressedHistory || 'Limited history available'}

How might these experiences realistically change their personality? Consider:
1. Core traits change slowly and require major experiences
2. Adaptive traits respond to patterns of experience
3. Contextual traits shift based on recent events
4. People adapt gradually, not dramatically

Suggest small adjustments (+/-0.1 to 0.3 points) to relevant traits and explain the psychological reasoning.
Format: "trait_name: +0.2 because [reasoning]"`;

            const response = await aiService.makeRequest([{
                role: 'user',
                content: evolutionPrompt
            }], 0.7, 200);

            this.parseAIEvolutionResponse(response, experiences);

        } catch (error) {
            console.log(`[PERSONALITY] AI evolution failed for ${this.npc.name}:`, error);
            this.heuristicEvolution(experiences);
        }
    }

    // Format current traits for AI prompt
    formatTraitsForAI() {
        const traits = [];
        
        Object.entries(this.personalityTraits.core).forEach(([trait, value]) => {
            traits.push(`Core ${trait}: ${value.toFixed(2)}`);
        });
        
        Object.entries(this.personalityTraits.adaptive).forEach(([trait, value]) => {
            traits.push(`Adaptive ${trait}: ${value.toFixed(2)}`);
        });
        
        Object.entries(this.personalityTraits.contextual).forEach(([trait, value]) => {
            traits.push(`Contextual ${trait}: ${value.toFixed(2)}`);
        });
        
        return traits.join('\n');
    }

    // Parse AI response for personality changes
    parseAIEvolutionResponse(response, experiences) {
        const changes = [];
        const lines = response.split('\n');
        
        lines.forEach(line => {
            // Look for pattern: "trait_name: +/-X.X because reason"
            const match = line.match(/(\w+):\s*([+-]?\d*\.?\d+)\s*because\s*(.+)/i);
            if (match) {
                const traitName = match[1].toLowerCase();
                const change = parseFloat(match[2]);
                const reason = match[3];
                
                if (this.applyTraitChange(traitName, change)) {
                    changes.push({ trait: traitName, change, reason });
                }
            }
        });

        if (changes.length > 0) {
            this.npc.knowledge.addMemory(
                `My personality has evolved through recent experiences: ${changes.map(c => 
                    `${c.trait} ${c.change > 0 ? 'increased' : 'decreased'} because ${c.reason}`
                ).join('; ')}`, 
                'important'
            );
        }
    }

    // Apply a change to a specific trait
    applyTraitChange(traitName, change) {
        // Search through all trait categories
        for (const category of ['core', 'adaptive', 'contextual']) {
            if (this.personalityTraits[category].hasOwnProperty(traitName)) {
                const oldValue = this.personalityTraits[category][traitName];
                this.personalityTraits[category][traitName] = Math.max(0, Math.min(1, oldValue + change));
                return true;
            }
        }
        
        // Handle trait name variations
        const traitMappings = {
            'trust': 'trustingness',
            'aggressive': 'aggressiveness',
            'cooperative': 'cooperativeness',
            'risk': 'riskTaking',
            'leadership': 'leadership_confidence',
            'anxiety': 'social_anxiety',
            'survival': 'survival_focus',
            'creative': 'creative_expression'
        };
        
        if (traitMappings[traitName]) {
            return this.applyTraitChange(traitMappings[traitName], change);
        }
        
        return false;
    }

    // Heuristic personality evolution (fallback when AI unavailable)
    heuristicEvolution(experiences) {
        const typeFrequency = new Map();
        let totalEmotionalWeight = 0;

        // Analyze experience patterns
        experiences.forEach(exp => {
            typeFrequency.set(exp.type, (typeFrequency.get(exp.type) || 0) + 1);
            totalEmotionalWeight += exp.emotionalWeight;
        });

        // Apply changes based on experience patterns
        typeFrequency.forEach((count, type) => {
            const intensity = count / experiences.length; // 0-1 scale
            this.applyHeuristicChanges(type, intensity, totalEmotionalWeight);
        });

        this.capTraitValues();
    }

    // Apply heuristic changes based on experience type
    applyHeuristicChanges(experienceType, intensity, totalWeight) {
        const changeScale = Math.min(0.3, totalWeight * 0.1 * intensity);

        switch (experienceType) {
            case 'major_success':
                this.personalityTraits.adaptive.optimism += changeScale;
                this.personalityTraits.contextual.leadership_confidence += changeScale;
                this.personalityTraits.core.ambition += changeScale * 0.5;
                break;
                
            case 'discovery':
                this.personalityTraits.adaptive.innovation += changeScale;
                this.personalityTraits.contextual.creative_expression += changeScale;
                this.personalityTraits.core.riskTaking += changeScale * 0.3;
                break;
                
            case 'leadership_role':
                this.personalityTraits.contextual.leadership_confidence += changeScale;
                this.personalityTraits.adaptive.cooperativeness += changeScale * 0.7;
                this.personalityTraits.core.ambition += changeScale * 0.4;
                break;
                
            case 'romantic_relationship':
                this.personalityTraits.adaptive.empathy += changeScale;
                this.personalityTraits.adaptive.trustingness += changeScale * 0.5;
                this.personalityTraits.contextual.social_anxiety -= changeScale * 0.5;
                break;
                
            case 'community_conflict':
                this.personalityTraits.adaptive.aggressiveness += changeScale * 0.5;
                this.personalityTraits.adaptive.cooperativeness -= changeScale * 0.3;
                this.personalityTraits.contextual.social_anxiety += changeScale * 0.3;
                break;
                
            case 'social_rejection':
                this.personalityTraits.contextual.social_anxiety += changeScale;
                this.personalityTraits.adaptive.trustingness -= changeScale * 0.5;
                this.personalityTraits.adaptive.optimism -= changeScale * 0.3;
                break;
                
            case 'trade_success':
                this.personalityTraits.adaptive.cooperativeness += changeScale * 0.3;
                this.personalityTraits.contextual.leadership_confidence += changeScale * 0.2;
                break;
        }
    }

    // Ensure all trait values stay within 0-1 range
    capTraitValues() {
        Object.keys(this.personalityTraits).forEach(category => {
            Object.keys(this.personalityTraits[category]).forEach(trait => {
                this.personalityTraits[category][trait] = Math.max(0, Math.min(1, this.personalityTraits[category][trait]));
            });
        });
    }

    // Update NPC attributes based on personality changes
    updateNPCAttributes() {
        // Core attributes influence based on personality
        this.npc.attributes.social = Math.round(
            this.npc.attributes.social * 0.8 + 
            (this.personalityTraits.adaptive.cooperativeness + 
             (1 - this.personalityTraits.contextual.social_anxiety)) * 100 * 0.2
        );

        this.npc.attributes.creativity = Math.round(
            this.npc.attributes.creativity * 0.9 + 
            (this.personalityTraits.adaptive.innovation + 
             this.personalityTraits.contextual.creative_expression) * 50 * 0.1
        );

        this.npc.attributes.patience = Math.round(
            this.npc.attributes.patience * 0.9 + 
            (this.personalityTraits.core.resilience + 
             (1 - this.personalityTraits.adaptive.aggressiveness)) * 50 * 0.1
        );

        this.npc.attributes.curiosity = Math.round(
            this.npc.attributes.curiosity * 0.9 + 
            (this.personalityTraits.adaptive.innovation + 
             this.personalityTraits.core.riskTaking) * 50 * 0.1
        );

        // Cap attributes at 0-100
        Object.keys(this.npc.attributes).forEach(attr => {
            this.npc.attributes[attr] = Math.max(0, Math.min(100, this.npc.attributes[attr]));
        });
    }

    // Record evolution in history
    recordEvolution(experiences) {
        const evolution = {
            timestamp: Date.now(),
            experiences: experiences.map(exp => ({
                type: exp.type,
                impact: exp.impact,
                emotionalWeight: exp.emotionalWeight
            })),
            traitsBefore: JSON.parse(JSON.stringify(this.personalityTraits)), // Deep copy
            personalityArchetype: this.determinePersonalityArchetype()
        };

        this.evolutionHistory.push(evolution);

        // Limit evolution history
        if (this.evolutionHistory.length > 10) {
            this.evolutionHistory.splice(0, this.evolutionHistory.length - 10);
        }
    }

    // Determine personality archetype based on current traits
    determinePersonalityArchetype() {
        const traits = this.personalityTraits;
        
        if (traits.contextual.leadership_confidence > 0.7 && traits.adaptive.cooperativeness > 0.6) {
            return 'natural_leader';
        }
        if (traits.adaptive.innovation > 0.7 && traits.contextual.creative_expression > 0.6) {
            return 'creative_innovator';
        }
        if (traits.core.resilience > 0.7 && traits.contextual.survival_focus > 0.6) {
            return 'hardy_survivor';
        }
        if (traits.adaptive.empathy > 0.7 && traits.adaptive.cooperativeness > 0.7) {
            return 'community_builder';
        }
        if (traits.core.riskTaking > 0.7 && traits.adaptive.innovation > 0.5) {
            return 'bold_explorer';
        }
        if (traits.adaptive.trustingness < 0.3 && traits.adaptive.aggressiveness > 0.6) {
            return 'hardened_survivor';
        }
        if (traits.contextual.social_anxiety > 0.7 && traits.adaptive.trustingness < 0.4) {
            return 'cautious_loner';
        }
        
        return 'balanced_individual';
    }

    // Get personality summary for AI prompts
    getPersonalitySummary() {
        const archetype = this.determinePersonalityArchetype();
        const dominantTraits = this.getDominantTraits();
        
        return {
            archetype: archetype,
            dominantTraits: dominantTraits,
            evolutionStage: this.evolutionHistory.length,
            recentChanges: this.getRecentPersonalityChanges()
        };
    }

    // Get dominant personality traits
    getDominantTraits() {
        const allTraits = [];
        
        Object.entries(this.personalityTraits.core).forEach(([trait, value]) => {
            allTraits.push({ trait: `core_${trait}`, value });
        });
        Object.entries(this.personalityTraits.adaptive).forEach(([trait, value]) => {
            allTraits.push({ trait: `adaptive_${trait}`, value });
        });
        Object.entries(this.personalityTraits.contextual).forEach(([trait, value]) => {
            allTraits.push({ trait: `contextual_${trait}`, value });
        });
        
        return allTraits
            .filter(t => t.value > 0.6 || t.value < 0.4) // Strong traits (high or low)
            .sort((a, b) => Math.abs(b.value - 0.5) - Math.abs(a.value - 0.5))
            .slice(0, 5);
    }

    // Get recent personality changes
    getRecentPersonalityChanges() {
        if (this.evolutionHistory.length < 2) return [];
        
        const recent = this.evolutionHistory[this.evolutionHistory.length - 1];
        const previous = this.evolutionHistory[this.evolutionHistory.length - 2];
        
        const changes = [];
        Object.keys(recent.traitsBefore).forEach(category => {
            Object.keys(recent.traitsBefore[category]).forEach(trait => {
                const oldValue = previous.traitsBefore[category][trait];
                const newValue = recent.traitsBefore[category][trait];
                const change = newValue - oldValue;
                
                if (Math.abs(change) > 0.1) {
                    changes.push({
                        trait: `${category}_${trait}`,
                        change: change,
                        direction: change > 0 ? 'increased' : 'decreased'
                    });
                }
            });
        });
        
        return changes;
    }

    // Get personality statistics
    getPersonalityStats() {
        return {
            archetype: this.determinePersonalityArchetype(),
            evolutionEvents: this.evolutionHistory.length,
            significantExperiences: this.significantExperiences.length,
            unprocessedExperiences: this.significantExperiences.filter(exp => !exp.processed).length,
            coreStability: this.calculateCoreStability(),
            adaptability: this.calculateAdaptability()
        };
    }

    // Calculate core personality stability
    calculateCoreStability() {
        if (this.evolutionHistory.length < 2) return 1.0;
        
        let totalChange = 0;
        const recent = this.evolutionHistory[this.evolutionHistory.length - 1];
        const previous = this.evolutionHistory[this.evolutionHistory.length - 2];
        
        Object.keys(recent.traitsBefore.core).forEach(trait => {
            const change = Math.abs(recent.traitsBefore.core[trait] - previous.traitsBefore.core[trait]);
            totalChange += change;
        });
        
        return Math.max(0, 1 - totalChange); // Higher values = more stable
    }

    // Calculate personality adaptability
    calculateAdaptability() {
        if (this.evolutionHistory.length === 0) return 0.5;
        
        let totalAdaptiveChange = 0;
        this.evolutionHistory.forEach(evolution => {
            evolution.experiences.forEach(exp => {
                totalAdaptiveChange += exp.emotionalWeight;
            });
        });
        
        return Math.min(1.0, totalAdaptiveChange / 10); // Higher values = more adaptive
    }
}