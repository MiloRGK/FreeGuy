// Multi-Agent AI Coordination System - Enables NPCs to make coordinated group decisions
class MultiAgentCoordination {
    constructor(mapGenerator) {
        this.mapGenerator = mapGenerator;
        this.activeCoordinations = new Map(); // Track ongoing group decisions
        this.coordinationHistory = [];
        this.groupDecisionMeetings = new Map(); // Track active group meetings
        this.consensusThreshold = 0.6; // 60% agreement needed for group decisions
        this.lastCoordinationUpdate = Date.now();
        
        // Coordination types
        this.coordinationTypes = {
            RESOURCE_GATHERING: 'resource_gathering',
            COMMUNITY_DEFENSE: 'community_defense', 
            SETTLEMENT_PLANNING: 'settlement_planning',
            TRADE_NEGOTIATION: 'trade_negotiation',
            CONFLICT_RESOLUTION: 'conflict_resolution',
            CULTURAL_DECISION: 'cultural_decision',
            EMERGENCY_RESPONSE: 'emergency_response',
            LEADERSHIP_SELECTION: 'leadership_selection'
        };
        
        console.log('[COORDINATION] Multi-Agent Coordination System initialized');
    }

    // Main coordination update loop
    updateCoordinationSystem() {
        if (Date.now() - this.lastCoordinationUpdate < 30000) return; // Update every 30 seconds
        
        this.detectCoordinationOpportunities();
        this.processActiveCoordinations();
        this.evaluateGroupDecisions();
        
        this.lastCoordinationUpdate = Date.now();
    }

    // Detect when NPCs should coordinate decisions
    detectCoordinationOpportunities() {
        const npcs = this.mapGenerator.npcs.filter(npc => npc.health > 0);
        
        // Check for resource scarcity requiring coordinated gathering
        this.checkResourceCoordination(npcs);
        
        // Check for community-wide decisions needed
        this.checkCommunityDecisions(npcs);
        
        // Check for conflict resolution needs
        this.checkConflictResolution(npcs);
        
        // Check for emergency situations requiring coordination
        this.checkEmergencyCoordination(npcs);
    }

    // Check if resource gathering needs coordination
    checkResourceCoordination(npcs) {
        const resourceScarcity = this.assessResourceScarcity();
        
        Object.entries(resourceScarcity).forEach(([resourceType, scarcityLevel]) => {
            if (scarcityLevel > 0.7) { // High scarcity
                const gatherers = npcs.filter(npc => 
                    npc.knowledge && 
                    npc.knowledge.techniques.has(resourceType + '_gathering') &&
                    npc.socialSystems.reputation > 0.4
                );
                
                if (gatherers.length >= 2) {
                    this.initiateCoordination(
                        this.coordinationTypes.RESOURCE_GATHERING,
                        gatherers,
                        `Coordinate ${resourceType} gathering due to scarcity`,
                        { resourceType, scarcityLevel }
                    );
                }
            }
        });
    }

    // Check for community decisions that need group input
    checkCommunityDecisions(npcs) {
        const leaders = npcs.filter(npc => 
            npc.socialSystems.leadership.followers.length > 2 ||
            npc.socialSystems.reputation > 0.7
        );
        
        if (leaders.length >= 2) {
            // Check if community needs major decisions
            const communityNeeds = this.assessCommunityNeeds(npcs);
            
            if (communityNeeds.needsSettlementPlanning) {
                this.initiateCoordination(
                    this.coordinationTypes.SETTLEMENT_PLANNING,
                    leaders,
                    'Plan community settlement and resource allocation',
                    { communitySize: npcs.length }
                );
            }
            
            if (communityNeeds.needsCulturalDecision) {
                this.initiateCoordination(
                    this.coordinationTypes.CULTURAL_DECISION,
                    leaders,
                    'Decide on community cultural practices and governance',
                    { culturalIssues: communityNeeds.culturalIssues }
                );
            }
        }
    }

    // Check for conflicts requiring mediation
    checkConflictResolution(npcs) {
        const conflicts = [];
        
        // Find NPCs with negative relationships
        npcs.forEach(npc1 => {
            npcs.forEach(npc2 => {
                if (npc1 !== npc2) {
                    const relationship = npc1.socialSystems.detailedRelationships.get(npc2.name);
                    if (relationship && relationship.trust < -0.3) {
                        conflicts.push({ npc1, npc2, severity: Math.abs(relationship.trust) });
                    }
                }
            });
        });
        
        if (conflicts.length > 0) {
            const mediators = npcs.filter(npc =>
                npc.attributes.social > 70 &&
                npc.socialSystems.reputation > 0.6 &&
                !conflicts.some(c => c.npc1 === npc || c.npc2 === npc)
            );
            
            if (mediators.length >= 1) {
                this.initiateCoordination(
                    this.coordinationTypes.CONFLICT_RESOLUTION,
                    mediators.concat(conflicts.map(c => [c.npc1, c.npc2]).flat()),
                    'Resolve community conflicts through mediation',
                    { conflicts }
                );
            }
        }
    }

    // Check for emergency situations requiring immediate coordination
    checkEmergencyCoordination(npcs) {
        const emergencies = [];
        
        // Check for health emergencies
        const criticalHealthNPCs = npcs.filter(npc => npc.health < 20 && npc.health > 0);
        if (criticalHealthNPCs.length > 0) {
            emergencies.push({
                type: 'health_crisis',
                affected: criticalHealthNPCs,
                severity: 'high'
            });
        }
        
        // Check for resource emergencies
        const resourceEmergency = this.assessResourceEmergency(npcs);
        if (resourceEmergency) {
            emergencies.push(resourceEmergency);
        }
        
        if (emergencies.length > 0) {
            const responders = npcs.filter(npc => 
                npc.health > 50 && 
                (npc.socialSystems.leadership.followers.length > 0 || npc.attributes.intelligence > 60)
            );
            
            if (responders.length >= 2) {
                this.initiateCoordination(
                    this.coordinationTypes.EMERGENCY_RESPONSE,
                    responders,
                    'Coordinate emergency response',
                    { emergencies }
                );
            }
        }
    }

    // Initiate a coordination between multiple NPCs
    initiateCoordination(type, participants, description, context) {
        const coordinationId = `coord_${Date.now()}_${type}`;
        
        // Check if similar coordination is already active
        const existingCoordination = Array.from(this.activeCoordinations.values())
            .find(coord => coord.type === type && 
                coord.participants.some(p => participants.includes(p)));
        
        if (existingCoordination) {
            console.log(`[COORDINATION] Skipping duplicate coordination: ${type}`);
            return;
        }
        
        const coordination = {
            id: coordinationId,
            type: type,
            participants: participants,
            initiator: participants[0],
            description: description,
            context: context,
            status: 'initiated',
            startTime: Date.now(),
            decisions: [],
            consensus: null,
            outcome: null
        };
        
        this.activeCoordinations.set(coordinationId, coordination);
        
        console.log(`[COORDINATION] Initiated ${type} coordination with ${participants.length} participants: ${description}`);
        
        // Notify participants about the coordination
        participants.forEach(npc => {
            npc.personalityEvolution.addSignificantExperience(
                'group_coordination',
                `Participating in ${type} coordination: ${description}`,
                'medium'
            );
        });
        
        // Start the coordination process
        this.processCoordination(coordination);
    }

    // Process an individual coordination
    async processCoordination(coordination) {
        try {
            coordination.status = 'processing';
            
            switch (coordination.type) {
                case this.coordinationTypes.RESOURCE_GATHERING:
                    await this.coordinateResourceGathering(coordination);
                    break;
                case this.coordinationTypes.SETTLEMENT_PLANNING:
                    await this.coordinateSettlementPlanning(coordination);
                    break;
                case this.coordinationTypes.CONFLICT_RESOLUTION:
                    await this.coordinateConflictResolution(coordination);
                    break;
                case this.coordinationTypes.EMERGENCY_RESPONSE:
                    await this.coordinateEmergencyResponse(coordination);
                    break;
                case this.coordinationTypes.CULTURAL_DECISION:
                    await this.coordinateCulturalDecision(coordination);
                    break;
                default:
                    await this.coordinateGenericDecision(coordination);
            }
            
            coordination.status = 'completed';
            coordination.endTime = Date.now();
            
            // Record in history
            this.coordinationHistory.push({
                ...coordination,
                duration: coordination.endTime - coordination.startTime
            });
            
            // Clean up active coordination
            this.activeCoordinations.delete(coordination.id);
            
            console.log(`[COORDINATION] Completed ${coordination.type} coordination: ${coordination.outcome}`);
            
        } catch (error) {
            console.log(`[COORDINATION] Error processing coordination ${coordination.id}:`, error);
            coordination.status = 'failed';
            coordination.error = error.message;
        }
    }

    // Coordinate resource gathering efforts
    async coordinateResourceGathering(coordination) {
        const { resourceType, scarcityLevel } = coordination.context;
        const participants = coordination.participants;
        
        if (!window.AdvancedAIService && !window.AIService) {
            // Fallback coordination
            const plan = this.fallbackResourceCoordination(resourceType, participants);
            coordination.outcome = plan.description;
            return;
        }
        
        const aiService = window.AdvancedAIService || window.AIService;
        
        // Collect input from each participant
        const participantInputs = [];
        for (const npc of participants) {
            try {
                const knowledge = npc.knowledge.getRelevantKnowledge(resourceType, 3);
                const input = await aiService.makeRequest([{
                    role: 'user',
                    content: `You are ${npc.name}. Your community faces ${resourceType} scarcity (level: ${scarcityLevel.toFixed(2)}). 
                    
Your knowledge: ${knowledge.techniques.join(', ') || 'Limited'}
Your attributes: Intelligence ${npc.attributes.intelligence}, Perception ${npc.attributes.perception}
Your reputation: ${(npc.socialSystems.reputation * 100).toFixed(0)}%

What specific strategy do you propose for coordinated ${resourceType} gathering? Consider locations, techniques, and how to organize the group effort. Keep response under 100 words.`
                }], 0.7, 120);
                
                participantInputs.push({
                    npc: npc,
                    proposal: input
                });
                
            } catch (error) {
                console.log(`[COORDINATION] Failed to get input from ${npc.name}:`, error);
            }
        }
        
        // Synthesize the proposals into a coordinated plan
        if (participantInputs.length > 0) {
            const proposals = participantInputs.map(input => 
                `${input.npc.name}: ${input.proposal}`
            ).join('\n\n');
            
            const coordinatedPlan = await aiService.makeRequest([{
                role: 'user',
                content: `Multiple community members have proposed strategies for coordinated ${resourceType} gathering:

${proposals}

Synthesize these proposals into a single, coordinated plan that:
1. Assigns specific roles to each person based on their strengths
2. Identifies the best locations and techniques
3. Coordinates timing and logistics
4. Ensures fair distribution of gathered resources

Provide a concrete plan in 150 words or less.`
            }], 0.6, 200);
            
            coordination.decisions = participantInputs;
            coordination.outcome = coordinatedPlan;
            
            // Apply the coordination effects
            this.applyResourceCoordinationEffects(coordination, coordinatedPlan);
        }
    }

    // Coordinate settlement planning
    async coordinateSettlementPlanning(coordination) {
        const participants = coordination.participants;
        const communitySize = coordination.context.communitySize;
        
        if (!window.AdvancedAIService && !window.AIService) {
            coordination.outcome = 'Community agreed on basic resource sharing and territory organization';
            return;
        }
        
        const aiService = window.AdvancedAIService || window.AIService;
        
        // Get settlement planning input from leaders
        const planningInputs = [];
        for (const leader of participants) {
            try {
                const socialContext = leader.socialSystems.getFormattedSocialContext();
                const economicContext = leader.economics.getFormattedEconomicContext();
                
                const input = await aiService.makeRequest([{
                    role: 'user',
                    content: `You are ${leader.name}, a community leader planning settlement for ${communitySize} people.
                    
Your leadership: ${leader.socialSystems.leadership.followers.length} followers
Your reputation: ${(leader.socialSystems.reputation * 100).toFixed(0)}%
Community relationships: ${socialContext.relationships.slice(0, 3).join(', ')}
Economic role: ${economicContext.economicRole}

What are your priorities for community settlement planning? Consider:
- Resource allocation and management
- Territory organization and usage
- Community governance and decision-making
- Defense and safety measures
- Cultural and social spaces

Provide your vision in 120 words or less.`
                }], 0.8, 150);
                
                planningInputs.push({
                    leader: leader,
                    vision: input
                });
                
            } catch (error) {
                console.log(`[COORDINATION] Failed to get planning input from ${leader.name}:`, error);
            }
        }
        
        // Create unified settlement plan
        if (planningInputs.length > 0) {
            const visions = planningInputs.map(input => 
                `${input.leader.name} (${input.leader.socialSystems.leadership.followers.length} followers): ${input.vision}`
            ).join('\n\n');
            
            const settlementPlan = await aiService.makeRequest([{
                role: 'user',
                content: `Community leaders have shared their visions for settlement planning:

${visions}

Create a unified settlement plan that:
1. Balances different leadership perspectives
2. Addresses resource allocation fairly
3. Establishes governance structure
4. Plans territorial organization
5. Ensures community cohesion

Provide a comprehensive but concise settlement plan in 200 words or less.`
            }], 0.7, 250);
            
            coordination.decisions = planningInputs;
            coordination.outcome = settlementPlan;
            
            // Apply settlement planning effects
            this.applySettlementPlanningEffects(coordination, settlementPlan);
        }
    }

    // Coordinate conflict resolution
    async coordinateConflictResolution(coordination) {
        const conflicts = coordination.context.conflicts;
        const mediators = coordination.participants.filter(npc => 
            !conflicts.some(c => c.npc1 === npc || c.npc2 === npc)
        );
        
        if (!window.AdvancedAIService && !window.AIService) {
            // Simple fallback resolution
            conflicts.forEach(conflict => {
                const relationship1 = conflict.npc1.socialSystems.detailedRelationships.get(conflict.npc2.name);
                const relationship2 = conflict.npc2.socialSystems.detailedRelationships.get(conflict.npc1.name);
                if (relationship1) relationship1.trust += 0.2;
                if (relationship2) relationship2.trust += 0.2;
            });
            coordination.outcome = 'Conflicts mediated through community discussion';
            return;
        }
        
        const aiService = window.AdvancedAIService || window.AIService;
        
        // Get mediation approach from each mediator
        const mediationInputs = [];
        for (const mediator of mediators) {
            try {
                const conflictDescriptions = conflicts.map(c => 
                    `${c.npc1.name} and ${c.npc2.name} (trust level: ${c.severity.toFixed(2)})`
                ).join(', ');
                
                const input = await aiService.makeRequest([{
                    role: 'user',
                    content: `You are ${mediator.name}, mediating conflicts between: ${conflictDescriptions}
                    
Your social skills: ${mediator.attributes.social}
Your reputation: ${(mediator.socialSystems.reputation * 100).toFixed(0)}%
Your mediation experience: ${mediator.governance?.mediationSkill || 0}

How do you propose to resolve these conflicts? What mediation approach will you use to restore community harmony? Consider the personalities and issues involved.

Provide your mediation strategy in 100 words or less.`
                }], 0.7, 130);
                
                mediationInputs.push({
                    mediator: mediator,
                    approach: input
                });
                
            } catch (error) {
                console.log(`[COORDINATION] Failed to get mediation input from ${mediator.name}:`, error);
            }
        }
        
        // Create unified mediation plan
        if (mediationInputs.length > 0) {
            const approaches = mediationInputs.map(input => 
                `${input.mediator.name}: ${input.approach}`
            ).join('\n\n');
            
            const mediationPlan = await aiService.makeRequest([{
                role: 'user',
                content: `Multiple mediators have proposed approaches for conflict resolution:

${approaches}

Create a unified mediation plan that:
1. Addresses the root causes of conflicts
2. Provides fair resolution for all parties
3. Restores community trust and cooperation
4. Prevents similar conflicts in the future

Provide a comprehensive mediation plan in 150 words or less.`
            }], 0.6, 200);
            
            coordination.decisions = mediationInputs;
            coordination.outcome = mediationPlan;
            
            // Apply conflict resolution effects
            this.applyConflictResolutionEffects(coordination, conflicts);
        }
    }

    // Apply effects of resource coordination
    applyResourceCoordinationEffects(coordination, plan) {
        const participants = coordination.participants;
        const resourceType = coordination.context.resourceType;
        
        // Boost cooperation between participants
        participants.forEach(npc1 => {
            participants.forEach(npc2 => {
                if (npc1 !== npc2) {
                    const relationship = npc1.socialSystems.detailedRelationships.get(npc2.name);
                    if (relationship) {
                        relationship.trust += 0.1;
                        relationship.respect += 0.05;
                    }
                }
            });
            
            // Add coordination experience
            npc1.knowledge.addMemory(`Participated in coordinated ${resourceType} gathering: ${plan.substring(0, 100)}...`, 'important');
            
            // Improve cooperation skills
            npc1.socialSystems.reputation += 0.02;
        });
        
        // Record significant event for narrative engine
        if (this.mapGenerator.narrativeEngine) {
            this.mapGenerator.narrativeEngine.addSignificantEvent(
                'community_coordination',
                `Community coordinated ${resourceType} gathering involving ${participants.length} members`,
                participants.map(npc => npc.name),
                'high'
            );
        }
    }

    // Apply effects of settlement planning
    applySettlementPlanningEffects(coordination, plan) {
        const participants = coordination.participants;
        
        participants.forEach(leader => {
            // Boost leadership experience
            leader.socialSystems.leadership.competence += 5;
            leader.governance.mediationSkill += 2;
            
            // Add planning experience
            leader.knowledge.addMemory(`Led community settlement planning: ${plan.substring(0, 100)}...`, 'important');
            
            // Personality evolution from leadership responsibility
            leader.personalityEvolution.addSignificantExperience(
                'leadership_role',
                'Led major community settlement planning coordination',
                'high'
            );
        });
        
        // Record significant event
        if (this.mapGenerator.narrativeEngine) {
            this.mapGenerator.narrativeEngine.addSignificantEvent(
                'community_planning',
                `Community leaders coordinated settlement planning for ${coordination.context.communitySize} members`,
                participants.map(npc => npc.name),
                'high'
            );
        }
    }

    // Apply effects of conflict resolution
    applyConflictResolutionEffects(coordination, conflicts) {
        const mediators = coordination.participants.filter(npc => 
            !conflicts.some(c => c.npc1 === npc || c.npc2 === npc)
        );
        
        // Improve relationships between conflicted parties
        conflicts.forEach(conflict => {
            const relationship1 = conflict.npc1.socialSystems.detailedRelationships.get(conflict.npc2.name);
            const relationship2 = conflict.npc2.socialSystems.detailedRelationships.get(conflict.npc1.name);
            
            if (relationship1) {
                relationship1.trust += 0.3;
                relationship1.respect += 0.2;
            }
            if (relationship2) {
                relationship2.trust += 0.3;
                relationship2.respect += 0.2;
            }
            
            // Add resolution experience
            conflict.npc1.personalityEvolution.addSignificantExperience(
                'conflict_resolution',
                'Participated in community mediation and conflict resolution',
                'medium'
            );
            conflict.npc2.personalityEvolution.addSignificantExperience(
                'conflict_resolution', 
                'Participated in community mediation and conflict resolution',
                'medium'
            );
        });
        
        // Boost mediator skills and reputation
        mediators.forEach(mediator => {
            mediator.governance.mediationSkill += 3;
            mediator.socialSystems.reputation += 0.05;
            mediator.personalityEvolution.addSignificantExperience(
                'leadership_role',
                'Successfully mediated community conflicts',
                'high'
            );
        });
        
        // Record significant event
        if (this.mapGenerator.narrativeEngine) {
            this.mapGenerator.narrativeEngine.addSignificantEvent(
                'conflict_resolution',
                `Community successfully resolved ${conflicts.length} major conflicts through coordinated mediation`,
                coordination.participants.map(npc => npc.name),
                'high'
            );
        }
    }

    // Assess resource scarcity levels
    assessResourceScarcity() {
        const resourceTypes = ['berries', 'herbs', 'meat', 'water', 'wood', 'stone'];
        const scarcity = {};
        
        resourceTypes.forEach(resourceType => {
            const totalAvailable = this.mapGenerator.resources.filter(r => r.type === resourceType).length;
            const totalNeeded = this.mapGenerator.npcs.filter(npc => npc.health > 0).length * 2; // Rough estimate
            
            scarcity[resourceType] = Math.max(0, 1 - (totalAvailable / totalNeeded));
        });
        
        return scarcity;
    }

    // Assess community-wide needs
    assessCommunityNeeds(npcs) {
        const needs = {
            needsSettlementPlanning: false,
            needsCulturalDecision: false,
            culturalIssues: []
        };
        
        // Check if community is large enough to need settlement planning
        if (npcs.length >= 5 && !this.hasRecentCoordination('settlement_planning')) {
            needs.needsSettlementPlanning = true;
        }
        
        // Check for cultural decision needs
        const culturalDiversity = new Set(npcs.map(npc => npc.emergentRole)).size;
        const hasLeaders = npcs.some(npc => npc.socialSystems.leadership.followers.length > 2);
        
        if (culturalDiversity >= 3 && hasLeaders && !this.hasRecentCoordination('cultural_decision')) {
            needs.needsCulturalDecision = true;
            needs.culturalIssues = ['governance', 'resource_sharing', 'cultural_practices'];
        }
        
        return needs;
    }

    // Check if coordination type has happened recently
    hasRecentCoordination(type) {
        const recentTime = Date.now() - (24 * 60 * 60 * 1000); // 24 hours
        return this.coordinationHistory.some(coord => 
            coord.type === type && coord.startTime > recentTime
        );
    }

    // Process all active coordinations
    processActiveCoordinations() {
        this.activeCoordinations.forEach(coordination => {
            // Skip if already processing
            if (coordination.status === 'processing') return;
            
            // Check for timeout (5 minutes)
            if (Date.now() - coordination.startTime > 300000) {
                coordination.status = 'timeout';
                coordination.outcome = 'Coordination timed out - no consensus reached';
                this.activeCoordinations.delete(coordination.id);
                return;
            }
            
            // Process if ready
            if (coordination.status === 'initiated') {
                this.processCoordination(coordination);
            }
        });
    }

    // Evaluate group decisions
    evaluateGroupDecisions() {
        // This method can be expanded to handle voting and consensus mechanisms
        // For now, decisions are handled within individual coordination processes
    }

    // Get coordination statistics for UI
    getCoordinationStats() {
        return {
            activeCoordinations: this.activeCoordinations.size,
            completedCoordinations: this.coordinationHistory.length,
            recentCoordinations: this.coordinationHistory.filter(coord => 
                Date.now() - coord.startTime < (24 * 60 * 60 * 1000)
            ).length,
            coordinationTypes: Object.keys(this.coordinationTypes),
            averageParticipants: this.coordinationHistory.length > 0 ? 
                this.coordinationHistory.reduce((sum, coord) => sum + coord.participants.length, 0) / this.coordinationHistory.length : 0
        };
    }

    // Fallback coordination methods for when AI is unavailable
    fallbackResourceCoordination(resourceType, participants) {
        // Simple coordination based on participant attributes
        const leader = participants.reduce((best, npc) => 
            npc.socialSystems.reputation > best.socialSystems.reputation ? npc : best
        );
        
        return {
            description: `${leader.name} organized coordinated ${resourceType} gathering with ${participants.length} participants`,
            leader: leader.name,
            participants: participants.length
        };
    }

    // Generic coordination for unspecified types
    async coordinateGenericDecision(coordination) {
        coordination.outcome = `Generic coordination completed with ${coordination.participants.length} participants`;
        
        // Apply basic cooperation boost
        coordination.participants.forEach(npc1 => {
            coordination.participants.forEach(npc2 => {
                if (npc1 !== npc2) {
                    const relationship = npc1.socialSystems.detailedRelationships.get(npc2.name);
                    if (relationship) {
                        relationship.trust += 0.05;
                    }
                }
            });
        });
    }

    // Assess resource emergency situations
    assessResourceEmergency(npcs) {
        const criticalResources = ['water', 'berries', 'herbs'];
        
        for (const resourceType of criticalResources) {
            const totalAvailable = this.mapGenerator.resources.filter(r => r.type === resourceType).length;
            const totalNPCs = npcs.length;
            
            if (totalAvailable < totalNPCs * 0.5) { // Less than 0.5 resources per NPC
                return {
                    type: 'resource_scarcity',
                    resourceType: resourceType,
                    severity: 'critical',
                    affected: npcs
                };
            }
        }
        
        return null;
    }
}