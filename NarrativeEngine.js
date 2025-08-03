// Emergent Narrative Engine - Generates dynamic stories from NPC interactions and events
class NarrativeEngine {
    constructor(mapGenerator) {
        this.mapGenerator = mapGenerator;
        this.storyArcs = [];
        this.narrativeMemory = new Map();
        this.chroniclers = []; // NPCs who act as storytellers
        this.culturalNarratives = new Map();
        this.lastNarrativeUpdate = Date.now();
        this.significantEvents = [];
        this.mythologySystem = new MythologyGenerator();
        this.documentarySystem = new DocumentaryGenerator();
    }

    // Update narrative system - called periodically
    updateNarrativeSystem() {
        if (Date.now() - this.lastNarrativeUpdate < 60000) return; // Update every minute

        // Detect emerging story arcs
        this.detectEmergingStoryArcs();
        
        // Update ongoing narratives
        this.updateStoryArcs();
        
        // Generate cultural narratives
        this.generateCulturalNarratives();
        
        // Create mythological stories
        this.mythologySystem.updateMythology(this.mapGenerator.npcs, this.significantEvents);
        
        // Generate documentary-style records
        this.documentarySystem.recordHistory(this.mapGenerator.npcs, this.significantEvents);
        
        this.lastNarrativeUpdate = Date.now();
    }

    // Detect emerging story patterns from NPC interactions
    async detectEmergingStoryArcs() {
        const recentEvents = this.getRecentSignificantEvents();
        if (recentEvents.length < 3) return;

        // Use AI to identify narrative patterns
        if (window.AdvancedAIService || window.AIService) {
            await this.aiDetectStoryArcs(recentEvents);
        } else {
            this.heuristicDetectStoryArcs(recentEvents);
        }
    }

    // AI-powered story arc detection
    async aiDetectStoryArcs(events) {
        const aiService = window.AdvancedAIService || window.AIService;
        
        try {
            const eventSummary = events.map(event => 
                `${event.timestamp}: ${event.description} (involving: ${event.participants.join(', ')})`
            ).join('\n');

            const npcSummary = this.mapGenerator.npcs.map(npc => 
                `${npc.name}: ${npc.emergentRole}, relationships: ${Array.from(npc.socialSystems.detailedRelationships.keys()).slice(0, 3).join(', ')}`
            ).join('\n');

            const narrativePrompt = `Analyze these recent events and NPC interactions for emerging story patterns:

Recent Events:
${eventSummary}

NPCs:
${npcSummary}

Identify 2-3 emerging narrative threads such as:
- Romantic developments and relationship drama
- Leadership struggles and political conflicts  
- Innovation races and technological discoveries
- Resource competitions and economic conflicts
- Family sagas and generational changes
- Cultural evolution and belief system development

For each story arc, describe:
1. The central conflict or development
2. Key NPCs involved
3. Potential outcomes or directions
4. How it could be subtly amplified

Keep each story arc description under 100 words.`;

            const response = await aiService.makeRequest([{
                role: 'user',
                content: narrativePrompt
            }], 0.8, 300);

            this.parseAIStoryArcs(response);

        } catch (error) {
            console.log(`[NARRATIVE] AI story detection failed:`, error);
            this.heuristicDetectStoryArcs(events);
        }
    }

    // Parse AI response for story arcs
    parseAIStoryArcs(response) {
        const lines = response.split('\n');
        let currentArc = null;
        
        lines.forEach(line => {
            if (line.includes('Story Arc') || line.includes('Narrative Thread')) {
                if (currentArc) {
                    this.addStoryArc(currentArc);
                }
                currentArc = {
                    title: line.replace(/\d+\.\s*/, '').trim(),
                    description: '',
                    participants: [],
                    type: this.categorizeStoryType(line),
                    startTime: Date.now(),
                    status: 'emerging',
                    developments: []
                };
            } else if (currentArc && line.trim()) {
                currentArc.description += line + ' ';
                
                // Extract NPC names mentioned in the description
                this.mapGenerator.npcs.forEach(npc => {
                    if (line.includes(npc.name) && !currentArc.participants.includes(npc.name)) {
                        currentArc.participants.push(npc.name);
                    }
                });
            }
        });
        
        if (currentArc) {
            this.addStoryArc(currentArc);
        }
    }

    // Heuristic story arc detection (fallback)
    heuristicDetectStoryArcs(events) {
        // Look for patterns in events
        const conflicts = events.filter(e => e.type === 'conflict' || e.type === 'argument');
        const relationships = events.filter(e => e.type === 'romantic' || e.type === 'partnership');
        const discoveries = events.filter(e => e.type === 'innovation' || e.type === 'discovery');
        const leadership = events.filter(e => e.type === 'leadership_change' || e.type === 'community_decision');

        // Create story arcs for significant patterns
        if (conflicts.length >= 2) {
            this.addStoryArc({
                title: 'Rising Tensions',
                description: `Conflicts are emerging between community members, potentially threatening social stability.`,
                participants: [...new Set(conflicts.flatMap(c => c.participants))],
                type: 'conflict',
                startTime: Date.now(),
                status: 'developing',
                developments: conflicts
            });
        }

        if (relationships.length >= 1) {
            this.addStoryArc({
                title: 'Matters of the Heart',
                description: `Romantic relationships are forming, changing the social dynamics of the community.`,
                participants: [...new Set(relationships.flatMap(r => r.participants))],
                type: 'romance',
                startTime: Date.now(),
                status: 'developing',
                developments: relationships
            });
        }

        if (discoveries.length >= 2) {
            this.addStoryArc({
                title: 'Age of Innovation',
                description: `A wave of discoveries and innovations is transforming how the community lives and works.`,
                participants: [...new Set(discoveries.flatMap(d => d.participants))],
                type: 'innovation',
                startTime: Date.now(),
                status: 'developing',
                developments: discoveries
            });
        }
    }

    // Categorize story type from text
    categorizeStoryType(text) {
        const lowerText = text.toLowerCase();
        
        if (lowerText.includes('romance') || lowerText.includes('love') || lowerText.includes('relationship')) {
            return 'romance';
        }
        if (lowerText.includes('conflict') || lowerText.includes('struggle') || lowerText.includes('competition')) {
            return 'conflict';
        }
        if (lowerText.includes('innovation') || lowerText.includes('discovery') || lowerText.includes('invention')) {
            return 'innovation';
        }
        if (lowerText.includes('leadership') || lowerText.includes('political') || lowerText.includes('power')) {
            return 'leadership';
        }
        if (lowerText.includes('family') || lowerText.includes('generation') || lowerText.includes('children')) {
            return 'family';
        }
        
        return 'general';
    }

    // Add a new story arc to tracking
    addStoryArc(arc) {
        // Avoid duplicate story arcs
        const existing = this.storyArcs.find(existing => 
            existing.type === arc.type && 
            existing.participants.some(p => arc.participants.includes(p))
        );

        if (existing) {
            // Merge with existing arc
            existing.developments.push(...(arc.developments || []));
            existing.description += ` ${arc.description}`;
        } else {
            this.storyArcs.push(arc);
            console.log(`[NARRATIVE] New story arc detected: ${arc.title} (involving: ${arc.participants.join(', ')})`);
        }

        // Limit number of active story arcs
        if (this.storyArcs.length > 10) {
            this.storyArcs = this.storyArcs.slice(-10);
        }
    }

    // Update ongoing story arcs
    updateStoryArcs() {
        this.storyArcs.forEach(arc => {
            // Check for new developments
            const newEvents = this.getEventsInvolvingNPCs(arc.participants);
            newEvents.forEach(event => {
                if (!arc.developments.some(dev => dev.timestamp === event.timestamp)) {
                    arc.developments.push(event);
                    this.checkStoryProgression(arc, event);
                }
            });

            // Update story status
            this.updateStoryStatus(arc);
        });
    }

    // Check if an event progresses a story arc
    checkStoryProgression(arc, event) {
        switch (arc.type) {
            case 'romance':
                if (event.type === 'partnership' || event.type === 'marriage') {
                    arc.status = 'climax';
                    this.generateStoryUpdate(arc, `Romance reaches a new level: ${event.description}`);
                }
                break;
                
            case 'conflict':
                if (event.type === 'resolution' || event.type === 'peace') {
                    arc.status = 'resolution';
                    this.generateStoryUpdate(arc, `Conflict resolves: ${event.description}`);
                } else if (event.type === 'escalation') {
                    arc.status = 'climax';
                    this.generateStoryUpdate(arc, `Tensions escalate: ${event.description}`);
                }
                break;
                
            case 'innovation':
                if (event.type === 'breakthrough' || event.type === 'major_discovery') {
                    arc.status = 'climax';
                    this.generateStoryUpdate(arc, `Innovation breakthrough: ${event.description}`);
                }
                break;
        }
    }

    // Update story status based on developments
    updateStoryStatus(arc) {
        const daysSinceStart = (Date.now() - arc.startTime) / (1000 * 60 * 60 * 24);
        
        if (arc.status === 'emerging' && daysSinceStart > 2) {
            arc.status = 'developing';
        } else if (arc.status === 'developing' && daysSinceStart > 7) {
            arc.status = 'ongoing';
        } else if (arc.status === 'ongoing' && daysSinceStart > 30) {
            arc.status = 'legacy';
        }
    }

    // Generate story update for significant developments
    generateStoryUpdate(arc, update) {
        const storyUpdate = {
            arcTitle: arc.title,
            update: update,
            timestamp: Date.now(),
            participants: arc.participants
        };

        // Notify relevant NPCs about the story development
        arc.participants.forEach(participantName => {
            const npc = this.mapGenerator.npcs.find(n => n.name === participantName);
            if (npc) {
                npc.knowledge.addMemory(`Story development: ${update}`, 'important');
            }
        });

        // Add to cultural narratives if significant
        if (arc.status === 'climax' || arc.status === 'resolution') {
            this.addToCulturalNarratives(arc, update);
        }

        console.log(`[NARRATIVE] Story update: ${arc.title} - ${update}`);
    }

    // Add significant stories to cultural memory
    addToCulturalNarratives(arc, resolution) {
        const culturalStory = {
            title: arc.title,
            description: arc.description,
            resolution: resolution,
            participants: arc.participants,
            storyType: arc.type,
            culturalImpact: this.calculateCulturalImpact(arc),
            preservedAt: Date.now(),
            tellingStyle: this.determineTellingStyle(arc)
        };

        this.culturalNarratives.set(arc.title, culturalStory);
        
        // Some NPCs become storytellers of this tale
        this.designateStorytellers(culturalStory);
    }

    // Calculate cultural impact of a story
    calculateCulturalImpact(arc) {
        let impact = 0;
        
        // More participants = higher impact
        impact += arc.participants.length * 0.2;
        
        // Story type affects impact
        const typeImpacts = {
            'innovation': 0.8,
            'leadership': 0.7,
            'conflict': 0.6,
            'romance': 0.4,
            'family': 0.5,
            'general': 0.3
        };
        impact += typeImpacts[arc.type] || 0.3;
        
        // Duration affects impact
        const duration = (Date.now() - arc.startTime) / (1000 * 60 * 60 * 24);
        impact += Math.min(0.5, duration * 0.05);
        
        return Math.min(1.0, impact);
    }

    // Determine how this story should be told
    determineTellingStyle(arc) {
        const styles = ['epic_tale', 'cautionary_story', 'heroic_legend', 'romantic_ballad', 'wisdom_teaching'];
        
        switch (arc.type) {
            case 'innovation':
                return 'heroic_legend';
            case 'conflict':
                return 'cautionary_story';
            case 'romance':
                return 'romantic_ballad';
            case 'leadership':
                return 'epic_tale';
            default:
                return styles[Math.floor(Math.random() * styles.length)];
        }
    }

    // Designate NPCs as storytellers for cultural narratives
    designateStorytellers(story) {
        // Look for NPCs with high social attributes and involvement
        const potentialStorytellers = this.mapGenerator.npcs.filter(npc =>
            npc.attributes.social > 60 &&
            (story.participants.includes(npc.name) || 
             npc.socialSystems.leadership.followers.length > 0)
        );

        if (potentialStorytellers.length > 0) {
            const storyteller = potentialStorytellers[0];
            if (!this.chroniclers.includes(storyteller.name)) {
                this.chroniclers.push(storyteller.name);
                storyteller.knowledge.addMemory(`I have become a keeper of our cultural stories, including the tale of ${story.title}`, 'important');
                console.log(`[NARRATIVE] ${storyteller.name} has become a storyteller, keeping alive the tale of ${story.title}`);
            }
        }
    }

    // Generate cultural narratives about the community's development
    async generateCulturalNarratives() {
        const communityAge = this.calculateCommunityAge();
        if (communityAge < 7) return; // Wait for community to develop

        // Create narratives about major themes
        await this.generateOriginStory();
        await this.generateCommunityIdentityNarrative();
        await this.generateTechnologicalProgressNarrative();
    }

    // Generate origin story for the community
    async generateOriginStory() {
        if (this.culturalNarratives.has('Origin Story')) return;

        const foundingNPCs = this.mapGenerator.npcs.slice(0, 3); // First NPCs are "founders"
        const originStory = {
            title: 'Origin Story',
            description: `In the beginning, ${foundingNPCs.map(npc => npc.name).join(', ')} arrived in this land and began the great work of building our community.`,
            participants: foundingNPCs.map(npc => npc.name),
            storyType: 'origin',
            culturalImpact: 1.0,
            preservedAt: Date.now(),
            tellingStyle: 'epic_tale'
        };

        this.culturalNarratives.set('Origin Story', originStory);
        this.designateStorytellers(originStory);
    }

    // Get recent significant events
    getRecentSignificantEvents() {
        const cutoffTime = Date.now() - (7 * 24 * 60 * 60 * 1000); // Last 7 days
        return this.significantEvents.filter(event => event.timestamp > cutoffTime);
    }

    // Get events involving specific NPCs
    getEventsInvolvingNPCs(npcNames) {
        return this.significantEvents.filter(event =>
            event.participants.some(participant => npcNames.includes(participant))
        );
    }

    // Add a significant event to tracking
    addSignificantEvent(type, description, participants, importance = 'medium') {
        const event = {
            type: type,
            description: description,
            participants: participants,
            importance: importance,
            timestamp: Date.now()
        };

        this.significantEvents.push(event);

        // Limit stored events
        if (this.significantEvents.length > 200) {
            this.significantEvents = this.significantEvents.slice(-200);
        }

        console.log(`[NARRATIVE] Significant event recorded: ${description} (involving: ${participants.join(', ')})`);
    }

    // Calculate community age in days
    calculateCommunityAge() {
        if (this.mapGenerator.npcs.length === 0) return 0;
        
        const oldestNPC = this.mapGenerator.npcs.reduce((oldest, npc) => 
            npc.lifecycle.age > (oldest?.lifecycle.age || 0) ? npc : oldest
        );
        
        return oldestNPC.lifecycle.age * 0.1; // Rough approximation
    }

    // Get narrative summary for display
    getNarrativeSummary() {
        return {
            activeStoryArcs: this.storyArcs.filter(arc => arc.status !== 'legacy').length,
            culturalNarratives: this.culturalNarratives.size,
            chroniclers: this.chroniclers.length,
            significantEvents: this.significantEvents.length,
            myths: this.mythologySystem.getMythCount(),
            documentaries: this.documentarySystem.getDocumentaryCount()
        };
    }

    // Get active stories for UI display
    getActiveStories() {
        return this.storyArcs
            .filter(arc => arc.status !== 'legacy')
            .sort((a, b) => b.startTime - a.startTime)
            .slice(0, 5)
            .map(arc => ({
                title: arc.title,
                description: arc.description.substring(0, 100) + '...',
                participants: arc.participants,
                status: arc.status,
                type: arc.type
            }));
    }
}

// Mythology Generator - Creates myths and legends
class MythologyGenerator {
    constructor() {
        this.myths = new Map();
        this.lastMythGeneration = Date.now();
    }

    updateMythology(npcs, events) {
        if (Date.now() - this.lastMythGeneration < 300000) return; // Every 5 minutes

        // Generate myths to explain unexplained phenomena
        this.generateExplanationMyths(npcs, events);
        
        // Create hero myths from exceptional NPCs
        this.generateHeroMyths(npcs);
        
        this.lastMythGeneration = Date.now();
    }

    generateExplanationMyths(npcs, events) {
        // Create myths to explain natural phenomena, failed experiments, etc.
        const unexplainedEvents = events.filter(e => 
            e.type === 'strange_occurrence' || 
            e.type === 'failed_experiment' ||
            e.type === 'natural_disaster'
        );

        unexplainedEvents.forEach(event => {
            if (!this.myths.has(event.description)) {
                const myth = this.createExplanationMyth(event);
                this.myths.set(event.description, myth);
            }
        });
    }

    generateHeroMyths(npcs) {
        // Find NPCs who have accomplished great things
        const heroes = npcs.filter(npc => 
            npc.experiencePoints > 200 ||
            npc.socialSystems.leadership.followers.length > 5 ||
            npc.knowledge.techniques.size > 10
        );

        heroes.forEach(hero => {
            if (!this.myths.has(`Legend of ${hero.name}`)) {
                const myth = this.createHeroMyth(hero);
                this.myths.set(`Legend of ${hero.name}`, myth);
            }
        });
    }

    createExplanationMyth(event) {
        const mythicExplanations = [
            'the spirits of the land were displeased',
            'ancient forces stirred beneath the earth',
            'the sky gods sent a message',
            'the ancestors intervened',
            'mystical energies were disturbed'
        ];

        const explanation = mythicExplanations[Math.floor(Math.random() * mythicExplanations.length)];
        
        return {
            title: `The Tale of ${event.description}`,
            explanation: `When ${event.description} occurred, the wise ones knew that ${explanation}.`,
            participants: event.participants,
            createdAt: Date.now(),
            type: 'explanation'
        };
    }

    createHeroMyth(hero) {
        return {
            title: `Legend of ${hero.name}`,
            explanation: `${hero.name} was blessed with great wisdom and strength, achieving feats that others could only dream of.`,
            participants: [hero.name],
            createdAt: Date.now(),
            type: 'hero'
        };
    }

    getMythCount() {
        return this.myths.size;
    }
}

// Documentary Generator - Creates historical records
class DocumentaryGenerator {
    constructor() {
        this.documentaries = new Map();
        this.lastDocumentaryGeneration = Date.now();
    }

    recordHistory(npcs, events) {
        if (Date.now() - this.lastDocumentaryGeneration < 600000) return; // Every 10 minutes

        // Create documentary records of significant periods
        this.generatePeriodDocumentary(npcs, events);
        
        this.lastDocumentaryGeneration = Date.now();
    }

    generatePeriodDocumentary(npcs, events) {
        const recentEvents = events.filter(e => 
            Date.now() - e.timestamp < (30 * 24 * 60 * 60 * 1000) // Last 30 days
        );

        if (recentEvents.length > 10) {
            const title = `Chronicle of Recent Times - ${new Date().toLocaleDateString()}`;
            const documentary = {
                title: title,
                events: recentEvents.slice(0, 20),
                population: npcs.length,
                recordedAt: Date.now(),
                narrator: this.selectNarrator(npcs)
            };

            this.documentaries.set(title, documentary);
        }

        // Limit stored documentaries
        if (this.documentaries.size > 20) {
            const oldestKey = Array.from(this.documentaries.keys())[0];
            this.documentaries.delete(oldestKey);
        }
    }

    selectNarrator(npcs) {
        const historians = npcs.filter(npc => 
            npc.attributes.intelligence > 70 &&
            npc.attributes.social > 60
        );

        return historians.length > 0 ? historians[0].name : 'Unknown Chronicler';
    }

    getDocumentaryCount() {
        return this.documentaries.size;
    }
}