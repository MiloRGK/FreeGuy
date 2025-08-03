// System Integration Coordinator - Improves interactions between all modular systems
class SystemIntegration {
    constructor(mapGenerator) {
        this.mapGenerator = mapGenerator;
        this.integrationEvents = [];
        this.crossSystemEffects = new Map();
        this.lastIntegrationUpdate = Date.now();
        
        // Integration event types
        this.eventTypes = {
            NARRATIVE_TO_PERSONALITY: 'narrative_to_personality',
            PERSONALITY_TO_SOCIAL: 'personality_to_social',
            SOCIAL_TO_ECONOMIC: 'social_to_economic',
            COORDINATION_TO_NARRATIVE: 'coordination_to_narrative',
            TESTING_TO_PERFORMANCE: 'testing_to_performance',
            ECONOMIC_TO_COORDINATION: 'economic_to_coordination'
        };
        
        // Integration strength multipliers
        this.integrationStrength = {
            personality_narrative: 0.8,
            social_economic: 0.7,
            coordination_all: 0.9,
            testing_optimization: 0.6
        };
        
        console.log('[INTEGRATION] System Integration Coordinator initialized');
    }

    // Main integration update loop
    updateSystemIntegration() {
        if (Date.now() - this.lastIntegrationUpdate < 60000) return; // Update every minute
        
        // Process cross-system interactions
        this.processNarrativePersonalityIntegration();
        this.processPersonalitySocialIntegration();
        this.processSocialEconomicIntegration();
        this.processCoordinationNarrativeIntegration();
        this.processTestingPerformanceIntegration();
        
        // Clean up old integration events
        this.cleanupIntegrationEvents();
        
        this.lastIntegrationUpdate = Date.now();
    }

    // Process narrative events affecting personality evolution
    processNarrativePersonalityIntegration() {
        if (!this.mapGenerator.narrativeEngine) return;
        
        const narrativeEngine = this.mapGenerator.narrativeEngine;
        const recentEvents = narrativeEngine.significantEvents.filter(event => 
            Date.now() - event.timestamp < 300000 // Last 5 minutes
        );
        
        recentEvents.forEach(event => {
            event.participants.forEach(participantName => {
                const npc = this.mapGenerator.npcs.find(n => n.name === participantName);
                if (npc && npc.personalityEvolution) {
                    this.applyNarrativeToPersonality(npc, event);
                }
            });
        });
    }

    // Apply narrative event effects to personality evolution
    applyNarrativeToPersonality(npc, narrativeEvent) {
        // Check if this event has already been processed for this NPC
        const eventKey = `${npc.name}_${narrativeEvent.timestamp}_${narrativeEvent.type}`;
        if (this.crossSystemEffects.has(eventKey)) return;
        
        // Map narrative event types to personality experiences
        const experienceMapping = {
            'community_coordination': {
                type: 'leadership_role',
                impact: 'medium',
                description: `Participated in community coordination: ${narrativeEvent.description}`
            },
            'conflict_resolution': {
                type: 'community_conflict',
                impact: 'high',
                description: `Involved in conflict resolution: ${narrativeEvent.description}`
            },
            'innovation': {
                type: 'creative_breakthrough',
                impact: 'high',
                description: `Part of innovation story: ${narrativeEvent.description}`
            },
            'romance': {
                type: 'romantic_relationship',
                impact: 'medium',
                description: `Romantic development: ${narrativeEvent.description}`
            },
            'community_planning': {
                type: 'leadership_role',
                impact: 'high',
                description: `Community planning participation: ${narrativeEvent.description}`
            }
        };
        
        const experience = experienceMapping[narrativeEvent.type];
        if (experience) {
            // Apply enhanced impact based on narrative importance
            const enhancedImpact = narrativeEvent.importance === 'high' ? 'high' : experience.impact;
            
            npc.personalityEvolution.addSignificantExperience(
                experience.type,
                experience.description,
                enhancedImpact
            );
            
            this.recordIntegrationEvent(
                this.eventTypes.NARRATIVE_TO_PERSONALITY,
                `Narrative event "${narrativeEvent.type}" triggered personality evolution for ${npc.name}`,
                [npc.name],
                { narrativeEvent, personalityImpact: enhancedImpact }
            );
            
            this.crossSystemEffects.set(eventKey, Date.now());
        }
    }

    // Process personality changes affecting social systems
    processPersonalitySocialIntegration() {
        const npcs = this.mapGenerator.npcs.filter(npc => npc.health > 0 && npc.personalityEvolution);
        
        npcs.forEach(npc => {
            const recentEvolutions = npc.personalityEvolution.evolutionHistory.filter(evolution =>
                Date.now() - evolution.timestamp < 600000 // Last 10 minutes
            );
            
            recentEvolutions.forEach(evolution => {
                this.applyPersonalityToSocial(npc, evolution);
            });
        });
    }

    // Apply personality evolution effects to social systems
    applyPersonalityToSocial(npc, evolution) {
        const evolutionKey = `${npc.name}_social_${evolution.timestamp}`;
        if (this.crossSystemEffects.has(evolutionKey)) return;
        
        const archetype = npc.personalityEvolution.determinePersonalityArchetype();
        const traits = npc.personalityEvolution.getDominantTraits();
        
        // Apply social effects based on personality archetype
        switch (archetype) {
            case 'natural_leader':
                npc.socialSystems.leadership.charisma += 5;
                npc.socialSystems.reputation += 0.05;
                this.influenceNearbyNPCs(npc, 'leadership_inspiration', 0.1);
                break;
                
            case 'community_builder':
                npc.socialSystems.reputation += 0.08;
                this.strengthenNearbyRelationships(npc, 0.1);
                break;
                
            case 'creative_innovator':
                npc.attributes.creativity += 2;
                this.influenceNearbyNPCs(npc, 'innovation_inspiration', 0.05);
                break;
                
            case 'hardened_survivor':
                npc.socialSystems.reputation += 0.03;
                this.influenceNearbyNPCs(npc, 'survival_wisdom', 0.08);
                break;
                
            case 'cautious_loner':
                // Reduce social connections but increase self-reliance
                this.weakenSomeRelationships(npc, 0.05);
                npc.attributes.perception += 1;
                break;
        }
        
        // Apply trait-specific effects
        traits.forEach(trait => {
            this.applyTraitToSocialSystem(npc, trait);
        });
        
        this.recordIntegrationEvent(
            this.eventTypes.PERSONALITY_TO_SOCIAL,
            `Personality evolution (${archetype}) affected ${npc.name}'s social standing`,
            [npc.name],
            { archetype, evolution }
        );
        
        this.crossSystemEffects.set(evolutionKey, Date.now());
    }

    // Apply specific personality trait effects to social systems
    applyTraitToSocialSystem(npc, trait) {
        const traitEffects = {
            'adaptive_cooperativeness': () => {
                if (trait.value > 0.7) {
                    this.strengthenNearbyRelationships(npc, 0.05);
                }
            },
            'contextual_leadership_confidence': () => {
                if (trait.value > 0.7) {
                    npc.socialSystems.leadership.competence += 2;
                }
            },
            'adaptive_trustingness': () => {
                if (trait.value < 0.3) {
                    this.influenceNearbyNPCs(npc, 'trust_caution', 0.02);
                }
            },
            'core_empathy': () => {
                if (trait.value > 0.7) {
                    this.influenceNearbyNPCs(npc, 'empathy_boost', 0.03);
                }
            }
        };
        
        const effectFunction = traitEffects[trait.trait];
        if (effectFunction) {
            effectFunction();
        }
    }

    // Process social changes affecting economic systems
    processSocialEconomicIntegration() {
        const npcs = this.mapGenerator.npcs.filter(npc => npc.health > 0);
        
        npcs.forEach(npc => {
            // Check for recent social changes that should affect economics
            const recentSocialChanges = this.getRecentSocialChanges(npc);
            
            recentSocialChanges.forEach(change => {
                this.applySocialToEconomic(npc, change);
            });
        });
    }

    // Apply social system changes to economic behavior
    applySocialToEconomic(npc, socialChange) {
        const changeKey = `${npc.name}_economic_${socialChange.timestamp}`;
        if (this.crossSystemEffects.has(changeKey)) return;
        
        switch (socialChange.type) {
            case 'reputation_increase':
                // Higher reputation leads to better trade terms
                npc.economics.barterSkill += 1;
                npc.economics.personalValueMap.forEach((value, item) => {
                    npc.economics.personalValueMap.set(item, value * 1.05);
                });
                break;
                
            case 'leadership_gain':
                // Leaders can coordinate trade and set community economic policies
                npc.economics.barterSkill += 2;
                this.influenceNearbyEconomics(npc, 'leadership_trade_boost', 0.1);
                break;
                
            case 'relationship_strengthened':
                // Strong relationships enable better trade partnerships
                const partner = socialChange.partner;
                if (partner) {
                    this.createTradePartnership(npc, partner);
                }
                break;
                
            case 'conflict_resolved':
                // Conflict resolution enables new trade opportunities
                npc.economics.barterSkill += 1;
                break;
        }
        
        this.recordIntegrationEvent(
            this.eventTypes.SOCIAL_TO_ECONOMIC,
            `Social change "${socialChange.type}" affected ${npc.name}'s economic behavior`,
            [npc.name],
            { socialChange }
        );
        
        this.crossSystemEffects.set(changeKey, Date.now());
    }

    // Process coordination events affecting narrative generation
    processCoordinationNarrativeIntegration() {
        if (!this.mapGenerator.multiAgentCoordination || !this.mapGenerator.narrativeEngine) return;
        
        const coordination = this.mapGenerator.multiAgentCoordination;
        const narrativeEngine = this.mapGenerator.narrativeEngine;
        
        // Check for recent coordination completions
        const recentCoordinations = coordination.coordinationHistory.filter(coord =>
            Date.now() - coord.endTime < 300000 // Last 5 minutes
        );
        
        recentCoordinations.forEach(coord => {
            this.applyCoordinationToNarrative(coord, narrativeEngine);
        });
    }

    // Apply coordination events to narrative generation
    applyCoordinationToNarrative(coordination, narrativeEngine) {
        const coordKey = `narrative_${coordination.id}`;
        if (this.crossSystemEffects.has(coordKey)) return;
        
        // Map coordination types to narrative events
        const narrativeMapping = {
            'resource_gathering': {
                type: 'community_coordination',
                description: `Community successfully coordinated ${coordination.context.resourceType} gathering`,
                importance: 'medium'
            },
            'settlement_planning': {
                type: 'community_planning',
                description: `Leaders coordinated settlement planning for community development`,
                importance: 'high'
            },
            'conflict_resolution': {
                type: 'conflict_resolution',
                description: `Community resolved conflicts through coordinated mediation`,
                importance: 'high'
            },
            'emergency_response': {
                type: 'emergency_coordination',
                description: `Community responded to emergency through coordinated action`,
                importance: 'high'
            }
        };
        
        const narrativeEvent = narrativeMapping[coordination.type];
        if (narrativeEvent) {
            narrativeEngine.addSignificantEvent(
                narrativeEvent.type,
                narrativeEvent.description,
                coordination.participants.map(p => p.name || p),
                narrativeEvent.importance
            );
            
            // Trigger story arc detection for significant coordinations
            if (narrativeEvent.importance === 'high') {
                setTimeout(() => {
                    narrativeEngine.detectEmergingStoryArcs();
                }, 5000);
            }
        }
        
        this.recordIntegrationEvent(
            this.eventTypes.COORDINATION_TO_NARRATIVE,
            `Coordination "${coordination.type}" generated narrative event`,
            coordination.participants.map(p => p.name || p),
            { coordination, narrativeEvent }
        );
        
        this.crossSystemEffects.set(coordKey, Date.now());
    }

    // Process testing results affecting performance optimization
    processTestingPerformanceIntegration() {
        if (!this.mapGenerator.testingFramework) return;
        
        const testing = this.mapGenerator.testingFramework;
        const dashboard = testing.getTestingDashboard();
        
        // Apply performance optimizations based on test results
        this.optimizeBasedOnTestResults(dashboard);
    }

    // Apply performance optimizations based on testing results
    optimizeBasedOnTestResults(dashboard) {
        const recentFailures = dashboard.recentTests.filter(test => 
            test.result === 'failed' || test.score < 0.5
        );
        
        recentFailures.forEach(failure => {
            this.applyPerformanceOptimization(failure);
        });
        
        // Record overall system health
        const systemHealth = this.calculateSystemHealth(dashboard);
        this.recordIntegrationEvent(
            this.eventTypes.TESTING_TO_PERFORMANCE,
            `System health assessment: ${(systemHealth * 100).toFixed(0)}%`,
            [],
            { systemHealth, dashboard }
        );
    }

    // Apply specific performance optimization based on test failure
    applyPerformanceOptimization(failure) {
        switch (failure.category) {
            case 'ai_decision_quality':
                // Increase AI service cache time to improve consistency
                if (window.AdvancedAIService) {
                    window.AdvancedAIService.cacheExpiry = Math.min(600000, window.AdvancedAIService.cacheExpiry * 1.2);
                }
                break;
                
            case 'personality_evolution':
                // Reduce personality evolution frequency if inconsistent
                this.mapGenerator.npcs.forEach(npc => {
                    if (npc.personalityEvolution) {
                        npc.personalityEvolution.evolutionThreshold += 1;
                    }
                });
                break;
                
            case 'performance_benchmarks':
                // Apply performance preset based on current performance
                Config.applyPerformancePreset('low');
                break;
        }
    }

    // Helper methods for integration effects

    // Influence nearby NPCs with specific effects
    influenceNearbyNPCs(sourceNPC, influenceType, strength) {
        const nearbyNPCs = this.mapGenerator.npcs.filter(npc =>
            npc !== sourceNPC &&
            npc.health > 0 &&
            Math.abs(npc.x - sourceNPC.x) <= 5 &&
            Math.abs(npc.y - sourceNPC.y) <= 5
        );
        
        nearbyNPCs.forEach(npc => {
            switch (influenceType) {
                case 'leadership_inspiration':
                    npc.socialSystems.leadership.competence += strength * 5;
                    break;
                case 'innovation_inspiration':
                    npc.attributes.creativity += strength * 10;
                    break;
                case 'survival_wisdom':
                    npc.attributes.perception += strength * 10;
                    break;
                case 'empathy_boost':
                    npc.socialSystems.reputation += strength;
                    break;
            }
        });
    }

    // Strengthen relationships with nearby NPCs
    strengthenNearbyRelationships(sourceNPC, strength) {
        const nearbyNPCs = this.mapGenerator.npcs.filter(npc =>
            npc !== sourceNPC &&
            npc.health > 0 &&
            Math.abs(npc.x - sourceNPC.x) <= 3 &&
            Math.abs(npc.y - sourceNPC.y) <= 3
        );
        
        nearbyNPCs.forEach(npc => {
            const relationship = sourceNPC.socialSystems.detailedRelationships.get(npc.name);
            if (relationship) {
                relationship.trust += strength;
                relationship.respect += strength * 0.5;
            }
        });
    }

    // Weaken some relationships (for loner personality types)
    weakenSomeRelationships(npc, strength) {
        npc.socialSystems.detailedRelationships.forEach((relationship, name) => {
            if (Math.random() < 0.3) { // 30% chance to weaken each relationship
                relationship.trust -= strength;
                relationship.emotionalBond -= strength * 0.5;
            }
        });
    }

    // Create trade partnership between NPCs
    createTradePartnership(npc1, npc2) {
        // Add trade preference for each other
        const npc1Items = npc1.inventory.map(item => item.type);
        const npc2Items = npc2.inventory.map(item => item.type);
        
        npc1Items.forEach(item => {
            if (!npc2.economics.wantedItems.includes(item)) {
                npc2.economics.wantedItems.push(item);
            }
        });
        
        npc2Items.forEach(item => {
            if (!npc1.economics.wantedItems.includes(item)) {
                npc1.economics.wantedItems.push(item);
            }
        });
    }

    // Influence nearby economics
    influenceNearbyEconomics(sourceNPC, influenceType, strength) {
        const nearbyNPCs = this.mapGenerator.npcs.filter(npc =>
            npc !== sourceNPC &&
            npc.health > 0 &&
            Math.abs(npc.x - sourceNPC.x) <= 4 &&
            Math.abs(npc.y - sourceNPC.y) <= 4
        );
        
        nearbyNPCs.forEach(npc => {
            switch (influenceType) {
                case 'leadership_trade_boost':
                    npc.economics.barterSkill += strength * 5;
                    break;
            }
        });
    }

    // Get recent social changes for an NPC
    getRecentSocialChanges(npc) {
        const changes = [];
        const cutoffTime = Date.now() - 300000; // Last 5 minutes
        
        // Check for reputation changes
        if (npc.socialSystems.lastReputationChange && npc.socialSystems.lastReputationChange > cutoffTime) {
            changes.push({
                type: 'reputation_increase',
                timestamp: npc.socialSystems.lastReputationChange,
                strength: npc.socialSystems.reputation
            });
        }
        
        // Check for leadership changes
        if (npc.socialSystems.leadership.followers.length > 0 && 
            (!npc.socialSystems.lastLeadershipCheck || npc.socialSystems.lastLeadershipCheck > cutoffTime)) {
            changes.push({
                type: 'leadership_gain',
                timestamp: Date.now(),
                followers: npc.socialSystems.leadership.followers.length
            });
            npc.socialSystems.lastLeadershipCheck = Date.now();
        }
        
        return changes;
    }

    // Calculate overall system health
    calculateSystemHealth(dashboard) {
        const passRate = dashboard.metrics.totalTests > 0 ? 
            dashboard.metrics.passedTests / dashboard.metrics.totalTests : 0.5;
        
        const performanceScore = dashboard.metrics.averageTestTime < 2000 ? 1.0 : 
                               dashboard.metrics.averageTestTime < 5000 ? 0.7 : 0.3;
        
        const errorRate = dashboard.metrics.totalTests > 0 ?
            1 - (dashboard.metrics.failedTests / dashboard.metrics.totalTests) : 0.5;
        
        return (passRate * 0.5 + performanceScore * 0.3 + errorRate * 0.2);
    }

    // Record integration event
    recordIntegrationEvent(type, description, participants, details) {
        const event = {
            type: type,
            description: description,
            participants: participants,
            details: details,
            timestamp: Date.now()
        };
        
        this.integrationEvents.push(event);
        
        // Limit stored events
        if (this.integrationEvents.length > 100) {
            this.integrationEvents = this.integrationEvents.slice(-100);
        }
        
        console.log(`[INTEGRATION] ${description}`);
    }

    // Clean up old integration events
    cleanupIntegrationEvents() {
        const cutoffTime = Date.now() - (60 * 60 * 1000); // 1 hour
        
        this.integrationEvents = this.integrationEvents.filter(event => 
            event.timestamp > cutoffTime
        );
        
        // Clean up cross-system effects tracking
        this.crossSystemEffects.forEach((timestamp, key) => {
            if (timestamp < cutoffTime) {
                this.crossSystemEffects.delete(key);
            }
        });
    }

    // Get integration statistics for monitoring
    getIntegrationStats() {
        const recentEvents = this.integrationEvents.filter(event =>
            Date.now() - event.timestamp < (60 * 60 * 1000) // Last hour
        );
        
        const eventsByType = {};
        Object.values(this.eventTypes).forEach(type => {
            eventsByType[type] = recentEvents.filter(event => event.type === type).length;
        });
        
        return {
            totalIntegrationEvents: this.integrationEvents.length,
            recentEvents: recentEvents.length,
            eventsByType: eventsByType,
            crossSystemEffectsActive: this.crossSystemEffects.size,
            integrationHealth: this.calculateIntegrationHealth()
        };
    }

    // Calculate integration system health
    calculateIntegrationHealth() {
        const recentEvents = this.integrationEvents.filter(event =>
            Date.now() - event.timestamp < (60 * 60 * 1000)
        );
        
        // More integration events = healthier system interaction
        const eventScore = Math.min(1.0, recentEvents.length / 20);
        
        // Variety of integration types = better system connectivity
        const typeVariety = new Set(recentEvents.map(event => event.type)).size;
        const varietyScore = Math.min(1.0, typeVariety / Object.keys(this.eventTypes).length);
        
        return (eventScore * 0.6 + varietyScore * 0.4);
    }

    // Manual trigger for specific integration type
    triggerIntegration(type) {
        console.log(`[INTEGRATION] Manually triggering integration: ${type}`);
        
        switch (type) {
            case this.eventTypes.NARRATIVE_TO_PERSONALITY:
                this.processNarrativePersonalityIntegration();
                break;
            case this.eventTypes.PERSONALITY_TO_SOCIAL:
                this.processPersonalitySocialIntegration();
                break;
            case this.eventTypes.SOCIAL_TO_ECONOMIC:
                this.processSocialEconomicIntegration();
                break;
            case this.eventTypes.COORDINATION_TO_NARRATIVE:
                this.processCoordinationNarrativeIntegration();
                break;
            case this.eventTypes.TESTING_TO_PERFORMANCE:
                this.processTestingPerformanceIntegration();
                break;
        }
    }
}