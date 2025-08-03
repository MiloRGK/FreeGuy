// Comprehensive Testing Framework - Validates AI behaviors and system interactions
class TestingFramework {
    constructor(mapGenerator) {
        this.mapGenerator = mapGenerator;
        this.testResults = new Map();
        this.activeTests = new Map();
        this.testHistory = [];
        this.testMetrics = {
            totalTests: 0,
            passedTests: 0,
            failedTests: 0,
            averageTestTime: 0
        };
        
        // Test categories
        this.testCategories = {
            AI_DECISION_QUALITY: 'ai_decision_quality',
            PERSONALITY_EVOLUTION: 'personality_evolution',
            SOCIAL_INTERACTIONS: 'social_interactions',
            ECONOMIC_BEHAVIOR: 'economic_behavior',
            NARRATIVE_GENERATION: 'narrative_generation',
            COORDINATION_SYSTEMS: 'coordination_systems',
            PERFORMANCE_BENCHMARKS: 'performance_benchmarks',
            SYSTEM_INTEGRATION: 'system_integration'
        };
        
        // Quality thresholds
        this.qualityThresholds = {
            aiDecisionRelevance: 0.7,
            personalityConsistency: 0.8,
            socialBehaviorLogic: 0.75,
            narrativeCoherence: 0.6,
            systemResponseTime: 2000, // milliseconds
            memoryUsageLimit: 100 // MB
        };
        
        console.log('[TESTING] Comprehensive Testing Framework initialized');
    }

    // Main testing update loop
    updateTestingSystems() {
        // Run continuous tests every 2 minutes
        if (Date.now() - (this.lastTestRun || 0) > 120000) {
            this.runContinuousTests();
            this.lastTestRun = Date.now();
        }
        
        // Process active tests
        this.processActiveTests();
        
        // Clean up completed tests
        this.cleanupCompletedTests();
    }

    // Run continuous background tests
    async runContinuousTests() {
        console.log('[TESTING] Running continuous test suite...');
        
        // Test AI decision quality
        await this.testAIDecisionQuality();
        
        // Test personality evolution consistency
        await this.testPersonalityEvolution();
        
        // Test social interaction logic
        await this.testSocialInteractions();
        
        // Test narrative coherence
        await this.testNarrativeGeneration();
        
        // Test system performance
        await this.testSystemPerformance();
        
        console.log('[TESTING] Continuous tests completed');
    }

    // Test AI decision quality and relevance
    async testAIDecisionQuality() {
        const testId = 'ai_decision_quality_' + Date.now();
        const test = this.createTest(testId, this.testCategories.AI_DECISION_QUALITY, 'AI Decision Quality Validation');
        
        try {
            const npcs = this.mapGenerator.npcs.filter(npc => npc.health > 0);
            if (npcs.length === 0) {
                test.result = 'skipped';
                test.reason = 'No NPCs available for testing';
                return;
            }
            
            const testSubjects = npcs.slice(0, Math.min(3, npcs.length)); // Test up to 3 NPCs
            let totalRelevanceScore = 0;
            let validDecisions = 0;
            
            for (const npc of testSubjects) {
                const beforeState = this.captureNPCState(npc);
                
                // Trigger a decision and measure quality
                const decisionStartTime = Date.now();
                npc.triggerDecision('test_decision');
                
                // Wait for decision to complete
                await this.waitForDecision(npc, 5000);
                const decisionTime = Date.now() - decisionStartTime;
                
                const afterState = this.captureNPCState(npc);
                const relevanceScore = this.evaluateDecisionRelevance(beforeState, afterState, npc);
                
                if (relevanceScore >= 0) {
                    totalRelevanceScore += relevanceScore;
                    validDecisions++;
                }
                
                test.details.decisions.push({
                    npc: npc.name,
                    relevanceScore: relevanceScore,
                    decisionTime: decisionTime,
                    action: npc.currentAction,
                    reasoning: npc.thoughtProcess.length > 0 ? npc.thoughtProcess[npc.thoughtProcess.length - 1].thought : 'No reasoning'
                });
            }
            
            const averageRelevance = validDecisions > 0 ? totalRelevanceScore / validDecisions : 0;
            test.score = averageRelevance;
            test.result = averageRelevance >= this.qualityThresholds.aiDecisionRelevance ? 'passed' : 'failed';
            test.details.averageRelevance = averageRelevance;
            test.details.validDecisions = validDecisions;
            
        } catch (error) {
            test.result = 'error';
            test.error = error.message;
        }
        
        this.completeTest(test);
    }

    // Test personality evolution consistency
    async testPersonalityEvolution() {
        const testId = 'personality_evolution_' + Date.now();
        const test = this.createTest(testId, this.testCategories.PERSONALITY_EVOLUTION, 'Personality Evolution Consistency');
        
        try {
            const npcs = this.mapGenerator.npcs.filter(npc => 
                npc.health > 0 && 
                npc.personalityEvolution && 
                npc.personalityEvolution.significantExperiences.length > 0
            );
            
            if (npcs.length === 0) {
                test.result = 'skipped';
                test.reason = 'No NPCs with personality evolution data';
                return;
            }
            
            let totalConsistency = 0;
            let validNPCs = 0;
            
            for (const npc of npcs.slice(0, 3)) {
                const consistencyScore = this.evaluatePersonalityConsistency(npc);
                if (consistencyScore >= 0) {
                    totalConsistency += consistencyScore;
                    validNPCs++;
                }
                
                test.details.personalities.push({
                    npc: npc.name,
                    consistencyScore: consistencyScore,
                    archetype: npc.personalityEvolution.determinePersonalityArchetype(),
                    experienceCount: npc.personalityEvolution.significantExperiences.length,
                    evolutionCount: npc.personalityEvolution.evolutionHistory.length
                });
            }
            
            const averageConsistency = validNPCs > 0 ? totalConsistency / validNPCs : 0;
            test.score = averageConsistency;
            test.result = averageConsistency >= this.qualityThresholds.personalityConsistency ? 'passed' : 'failed';
            test.details.averageConsistency = averageConsistency;
            
        } catch (error) {
            test.result = 'error';
            test.error = error.message;
        }
        
        this.completeTest(test);
    }

    // Test social interaction logic
    async testSocialInteractions() {
        const testId = 'social_interactions_' + Date.now();
        const test = this.createTest(testId, this.testCategories.SOCIAL_INTERACTIONS, 'Social Interaction Logic Validation');
        
        try {
            const npcs = this.mapGenerator.npcs.filter(npc => npc.health > 0);
            if (npcs.length < 2) {
                test.result = 'skipped';
                test.reason = 'Need at least 2 NPCs for social testing';
                return;
            }
            
            let validInteractions = 0;
            let logicalInteractions = 0;
            
            // Test relationships between NPCs
            for (let i = 0; i < npcs.length && i < 5; i++) {
                for (let j = i + 1; j < npcs.length && j < 5; j++) {
                    const npc1 = npcs[i];
                    const npc2 = npcs[j];
                    
                    const relationship = this.analyzeRelationship(npc1, npc2);
                    const logicScore = this.evaluateRelationshipLogic(relationship, npc1, npc2);
                    
                    if (logicScore >= 0) {
                        validInteractions++;
                        if (logicScore >= this.qualityThresholds.socialBehaviorLogic) {
                            logicalInteractions++;
                        }
                    }
                    
                    test.details.relationships.push({
                        npc1: npc1.name,
                        npc2: npc2.name,
                        logicScore: logicScore,
                        trust: relationship.trust,
                        respect: relationship.respect,
                        interactionCount: relationship.interactionCount
                    });
                }
            }
            
            const logicRatio = validInteractions > 0 ? logicalInteractions / validInteractions : 0;
            test.score = logicRatio;
            test.result = logicRatio >= this.qualityThresholds.socialBehaviorLogic ? 'passed' : 'failed';
            test.details.logicRatio = logicRatio;
            test.details.validInteractions = validInteractions;
            
        } catch (error) {
            test.result = 'error';
            test.error = error.message;
        }
        
        this.completeTest(test);
    }

    // Test narrative generation quality
    async testNarrativeGeneration() {
        const testId = 'narrative_generation_' + Date.now();
        const test = this.createTest(testId, this.testCategories.NARRATIVE_GENERATION, 'Narrative Generation Quality');
        
        try {
            if (!this.mapGenerator.narrativeEngine) {
                test.result = 'skipped';
                test.reason = 'Narrative engine not available';
                return;
            }
            
            const narrativeStats = this.mapGenerator.narrativeEngine.getNarrativeSummary();
            const activeStories = this.mapGenerator.narrativeEngine.getActiveStories();
            
            // Evaluate narrative coherence
            let coherenceScore = 0;
            let storyCount = 0;
            
            for (const story of activeStories) {
                const coherence = this.evaluateStoryCoherence(story);
                if (coherence >= 0) {
                    coherenceScore += coherence;
                    storyCount++;
                }
                
                test.details.stories.push({
                    title: story.title,
                    type: story.type,
                    participants: story.participants.length,
                    coherenceScore: coherence
                });
            }
            
            const averageCoherence = storyCount > 0 ? coherenceScore / storyCount : 0;
            test.score = averageCoherence;
            test.result = averageCoherence >= this.qualityThresholds.narrativeCoherence ? 'passed' : 'failed';
            test.details.averageCoherence = averageCoherence;
            test.details.narrativeStats = narrativeStats;
            
        } catch (error) {
            test.result = 'error';
            test.error = error.message;
        }
        
        this.completeTest(test);
    }

    // Test system performance benchmarks
    async testSystemPerformance() {
        const testId = 'system_performance_' + Date.now();
        const test = this.createTest(testId, this.testCategories.PERFORMANCE_BENCHMARKS, 'System Performance Benchmarks');
        
        try {
            const startTime = Date.now();
            const startMemory = performance.memory ? performance.memory.usedJSHeapSize : 0;
            
            // Measure AI service performance
            let aiPerformance = null;
            if (window.AdvancedAIService) {
                aiPerformance = window.AdvancedAIService.getPerformanceStats();
            }
            
            // Measure simulation update performance
            const updateStartTime = Date.now();
            this.mapGenerator.updateAI();
            const updateTime = Date.now() - updateStartTime;
            
            const endTime = Date.now();
            const endMemory = performance.memory ? performance.memory.usedJSHeapSize : 0;
            const memoryUsed = (endMemory - startMemory) / (1024 * 1024); // MB
            
            test.details.performance = {
                updateTime: updateTime,
                memoryUsed: memoryUsed,
                aiPerformance: aiPerformance,
                npcCount: this.mapGenerator.npcs.length,
                activeNPCs: this.mapGenerator.npcs.filter(npc => npc.health > 0).length
            };
            
            // Check if performance meets thresholds
            const performancePassed = updateTime < this.qualityThresholds.systemResponseTime &&
                                    memoryUsed < this.qualityThresholds.memoryUsageLimit;
            
            test.score = performancePassed ? 1.0 : 0.0;
            test.result = performancePassed ? 'passed' : 'failed';
            
        } catch (error) {
            test.result = 'error';
            test.error = error.message;
        }
        
        this.completeTest(test);
    }

    // Create a new test instance
    createTest(testId, category, description) {
        const test = {
            id: testId,
            category: category,
            description: description,
            startTime: Date.now(),
            status: 'running',
            result: null,
            score: 0,
            error: null,
            details: {
                decisions: [],
                personalities: [],
                relationships: [],
                stories: [],
                performance: {}
            }
        };
        
        this.activeTests.set(testId, test);
        return test;
    }

    // Complete a test and record results
    completeTest(test) {
        test.endTime = Date.now();
        test.duration = test.endTime - test.startTime;
        test.status = 'completed';
        
        // Update metrics
        this.testMetrics.totalTests++;
        if (test.result === 'passed') {
            this.testMetrics.passedTests++;
        } else if (test.result === 'failed') {
            this.testMetrics.failedTests++;
        }
        
        // Update average test time
        const totalTime = this.testMetrics.averageTestTime * (this.testMetrics.totalTests - 1) + test.duration;
        this.testMetrics.averageTestTime = totalTime / this.testMetrics.totalTests;
        
        // Store in results and history
        this.testResults.set(test.id, test);
        this.testHistory.push({
            id: test.id,
            category: test.category,
            result: test.result,
            score: test.score,
            duration: test.duration,
            timestamp: test.endTime
        });
        
        // Remove from active tests
        this.activeTests.delete(test.id);
        
        console.log(`[TESTING] ${test.description}: ${test.result} (score: ${test.score.toFixed(2)})`);
    }

    // Capture NPC state for before/after comparison
    captureNPCState(npc) {
        return {
            action: npc.currentAction,
            health: npc.health,
            needs: { ...npc.needs },
            inventorySize: npc.inventory.length,
            position: { x: npc.x, y: npc.y },
            attributes: { ...npc.attributes },
            reputation: npc.socialSystems.reputation
        };
    }

    // Wait for NPC decision to complete
    async waitForDecision(npc, timeout = 5000) {
        const startTime = Date.now();
        while (npc.needsDecision && Date.now() - startTime < timeout) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    // Evaluate decision relevance based on NPC state
    evaluateDecisionRelevance(beforeState, afterState, npc) {
        let relevanceScore = 0.5; // Base score
        
        // Check if decision addresses urgent needs
        const urgentNeed = npc.getMostUrgentNeed();
        if (urgentNeed.urgency > 70) {
            // Check if action is relevant to urgent need
            const actionRelevance = this.assessActionRelevance(npc.currentAction, urgentNeed.need);
            relevanceScore += actionRelevance * 0.4;
        }
        
        // Check if decision makes logical sense given attributes
        const attributeAlignment = this.assessAttributeAlignment(npc, npc.currentAction);
        relevanceScore += attributeAlignment * 0.3;
        
        // Check if reasoning is coherent
        if (npc.thoughtProcess.length > 0) {
            const reasoning = npc.thoughtProcess[npc.thoughtProcess.length - 1].thought;
            const reasoningQuality = this.assessReasoningQuality(reasoning, npc.currentAction);
            relevanceScore += reasoningQuality * 0.3;
        }
        
        return Math.max(0, Math.min(1, relevanceScore));
    }

    // Assess how relevant an action is to a specific need
    assessActionRelevance(action, need) {
        const relevanceMap = {
            hunger: {
                'seek_food': 1.0, 'consume_food': 1.0, 'gather': 0.8, 'hunt': 0.9,
                'trade': 0.6, 'explore': 0.4, 'rest': 0.1, 'idle': 0.0
            },
            thirst: {
                'seek_water': 1.0, 'consume_water': 1.0, 'gather': 0.6, 'trade': 0.5,
                'explore': 0.4, 'rest': 0.1, 'idle': 0.0
            },
            shelter: {
                'build': 1.0, 'gather': 0.7, 'explore': 0.6, 'trade': 0.5,
                'seek_shelter': 1.0, 'rest': 0.3, 'idle': 0.0
            }
        };
        
        return relevanceMap[need]?.[action] ?? 0.3; // Default moderate relevance
    }

    // Assess how well an action aligns with NPC attributes
    assessAttributeAlignment(npc, action) {
        let alignment = 0.5; // Base alignment
        
        const actionAttributes = {
            'explore': ['curiosity', 'perception'],
            'experiment': ['creativity', 'intelligence', 'curiosity'],
            'socialize': ['social'],
            'trade': ['social', 'intelligence'],
            'gather': ['perception', 'patience'],
            'rest': ['patience'],
            'build': ['dexterity', 'intelligence']
        };
        
        const relevantAttributes = actionAttributes[action] || [];
        if (relevantAttributes.length > 0) {
            const attributeSum = relevantAttributes.reduce((sum, attr) => sum + (npc.attributes[attr] || 50), 0);
            const averageAttribute = attributeSum / relevantAttributes.length;
            alignment = averageAttribute / 100; // Normalize to 0-1
        }
        
        return alignment;
    }

    // Assess quality of AI-generated reasoning
    assessReasoningQuality(reasoning, action) {
        if (!reasoning || reasoning.length < 10) return 0.2;
        
        const reasoningLower = reasoning.toLowerCase();
        const actionLower = action.toLowerCase();
        
        // Check if reasoning mentions the action
        let quality = reasoningLower.includes(actionLower) ? 0.4 : 0.2;
        
        // Check for key reasoning indicators
        const indicators = ['because', 'need', 'should', 'will', 'want', 'must', 'can'];
        const indicatorCount = indicators.filter(ind => reasoningLower.includes(ind)).length;
        quality += Math.min(0.4, indicatorCount * 0.1);
        
        // Check reasoning length (not too short, not too long)
        const length = reasoning.length;
        if (length >= 20 && length <= 200) {
            quality += 0.2;
        }
        
        return Math.min(1.0, quality);
    }

    // Evaluate personality evolution consistency
    evaluatePersonalityConsistency(npc) {
        if (!npc.personalityEvolution || npc.personalityEvolution.evolutionHistory.length === 0) {
            return 0.5; // Neutral score for no evolution data
        }
        
        const evolution = npc.personalityEvolution;
        let consistencyScore = 0.5;
        
        // Check if personality changes align with experiences
        const recentEvolution = evolution.evolutionHistory[evolution.evolutionHistory.length - 1];
        if (recentEvolution && recentEvolution.experiences) {
            const experienceTypes = recentEvolution.experiences.map(exp => exp.type);
            const personalityArchetype = evolution.determinePersonalityArchetype();
            
            // Check logical alignment between experiences and archetype
            const alignmentScore = this.assessExperiencePersonalityAlignment(experienceTypes, personalityArchetype);
            consistencyScore += alignmentScore * 0.5;
        }
        
        return Math.max(0, Math.min(1, consistencyScore));
    }

    // Assess alignment between experiences and personality archetype
    assessExperiencePersonalityAlignment(experienceTypes, archetype) {
        const archetypeExperiences = {
            'natural_leader': ['leadership_role', 'major_success', 'community_coordination'],
            'creative_innovator': ['discovery', 'creative_breakthrough', 'learning_achievement'],
            'hardy_survivor': ['survival_crisis', 'major_success', 'discovery'],
            'community_builder': ['romantic_relationship', 'trade_success', 'community_coordination'],
            'bold_explorer': ['discovery', 'learning_achievement', 'major_success'],
            'hardened_survivor': ['betrayal', 'survival_crisis', 'death_of_loved_one'],
            'cautious_loner': ['social_rejection', 'betrayal', 'survival_crisis']
        };
        
        const expectedExperiences = archetypeExperiences[archetype] || [];
        const matchingExperiences = experienceTypes.filter(exp => expectedExperiences.includes(exp));
        
        return expectedExperiences.length > 0 ? matchingExperiences.length / expectedExperiences.length : 0.5;
    }

    // Analyze relationship between two NPCs
    analyzeRelationship(npc1, npc2) {
        const relationship1 = npc1.socialSystems.detailedRelationships.get(npc2.name);
        const relationship2 = npc2.socialSystems.detailedRelationships.get(npc1.name);
        
        return {
            trust: (relationship1?.trust || 0.5 + relationship2?.trust || 0.5) / 2,
            respect: (relationship1?.respect || 0.5 + relationship2?.respect || 0.5) / 2,
            interactionCount: (relationship1?.sharedExperiences?.length || 0) + (relationship2?.sharedExperiences?.length || 0),
            conflictHistory: (relationship1?.conflictHistory?.length || 0) + (relationship2?.conflictHistory?.length || 0)
        };
    }

    // Evaluate relationship logic based on NPC attributes and history
    evaluateRelationshipLogic(relationship, npc1, npc2) {
        let logicScore = 0.5; // Base score
        
        // Check if relationship aligns with social attributes
        const avgSocial = (npc1.attributes.social + npc2.attributes.social) / 2;
        const expectedTrust = 0.3 + (avgSocial / 100) * 0.4;
        const trustDifference = Math.abs(relationship.trust - expectedTrust);
        logicScore += Math.max(0, 0.3 - trustDifference);
        
        // Check if interaction count aligns with trust level
        const expectedInteractions = Math.floor(relationship.trust * 10);
        const interactionDifference = Math.abs(relationship.interactionCount - expectedInteractions);
        logicScore += Math.max(0, 0.2 - (interactionDifference * 0.02));
        
        return Math.max(0, Math.min(1, logicScore));
    }

    // Evaluate story coherence
    evaluateStoryCoherence(story) {
        let coherenceScore = 0.5; // Base score
        
        // Check if story has clear participants
        if (story.participants && story.participants.length > 0) {
            coherenceScore += 0.2;
        }
        
        // Check if story type matches description
        if (story.type && story.description) {
            const typeKeywords = {
                'romance': ['love', 'relationship', 'partner', 'romantic'],
                'conflict': ['fight', 'argue', 'dispute', 'tension'],
                'innovation': ['discover', 'invent', 'create', 'breakthrough'],
                'leadership': ['lead', 'command', 'govern', 'authority']
            };
            
            const keywords = typeKeywords[story.type] || [];
            const descriptionLower = story.description.toLowerCase();
            const keywordMatches = keywords.filter(keyword => descriptionLower.includes(keyword));
            
            coherenceScore += Math.min(0.3, keywordMatches.length * 0.1);
        }
        
        return Math.max(0, Math.min(1, coherenceScore));
    }

    // Process active tests
    processActiveTests() {
        const currentTime = Date.now();
        this.activeTests.forEach((test, testId) => {
            // Timeout tests that have been running too long (5 minutes)
            if (currentTime - test.startTime > 300000) {
                test.result = 'timeout';
                test.error = 'Test exceeded maximum execution time';
                this.completeTest(test);
            }
        });
    }

    // Clean up old completed tests
    cleanupCompletedTests() {
        const cutoffTime = Date.now() - (24 * 60 * 60 * 1000); // 24 hours
        
        // Remove old test results
        this.testResults.forEach((test, testId) => {
            if (test.endTime < cutoffTime) {
                this.testResults.delete(testId);
            }
        });
        
        // Keep only recent test history
        this.testHistory = this.testHistory.filter(test => test.timestamp > cutoffTime);
    }

    // Get testing dashboard data
    getTestingDashboard() {
        const recentTests = this.testHistory.filter(test => 
            Date.now() - test.timestamp < (60 * 60 * 1000) // Last hour
        );
        
        const categoryStats = {};
        Object.values(this.testCategories).forEach(category => {
            const categoryTests = recentTests.filter(test => test.category === category);
            categoryStats[category] = {
                total: categoryTests.length,
                passed: categoryTests.filter(test => test.result === 'passed').length,
                failed: categoryTests.filter(test => test.result === 'failed').length,
                averageScore: categoryTests.length > 0 ? 
                    categoryTests.reduce((sum, test) => sum + test.score, 0) / categoryTests.length : 0
            };
        });
        
        return {
            metrics: this.testMetrics,
            recentTests: recentTests.slice(-10),
            categoryStats: categoryStats,
            activeTests: this.activeTests.size,
            qualityThresholds: this.qualityThresholds
        };
    }

    // Manual test trigger for specific categories
    async runTestCategory(category) {
        console.log(`[TESTING] Running manual test for category: ${category}`);
        
        switch (category) {
            case this.testCategories.AI_DECISION_QUALITY:
                await this.testAIDecisionQuality();
                break;
            case this.testCategories.PERSONALITY_EVOLUTION:
                await this.testPersonalityEvolution();
                break;
            case this.testCategories.SOCIAL_INTERACTIONS:
                await this.testSocialInteractions();
                break;
            case this.testCategories.NARRATIVE_GENERATION:
                await this.testNarrativeGeneration();
                break;
            case this.testCategories.PERFORMANCE_BENCHMARKS:
                await this.testSystemPerformance();
                break;
            default:
                console.log(`[TESTING] Unknown test category: ${category}`);
        }
    }

    // Get quality report for specific NPC
    generateNPCQualityReport(npc) {
        const report = {
            npc: npc.name,
            timestamp: Date.now(),
            scores: {}
        };
        
        // Decision quality
        const urgentNeed = npc.getMostUrgentNeed();
        const actionRelevance = this.assessActionRelevance(npc.currentAction, urgentNeed.need);
        report.scores.decisionQuality = actionRelevance;
        
        // Personality consistency
        report.scores.personalityConsistency = this.evaluatePersonalityConsistency(npc);
        
        // Social behavior
        const relationships = Array.from(npc.socialSystems.detailedRelationships.values());
        const avgRelationshipLogic = relationships.length > 0 ? 
            relationships.reduce((sum, rel) => sum + (rel.trust + 0.5), 0) / relationships.length : 0.5;
        report.scores.socialBehavior = Math.min(1, avgRelationshipLogic);
        
        // Overall quality score
        const scores = Object.values(report.scores);
        report.overallQuality = scores.length > 0 ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 0.5;
        
        return report;
    }
}