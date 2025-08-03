// Social System - Manages NPC relationships, reputation, and social dynamics
class SocialSystem {
    constructor(npc) {
        this.npc = npc;
        this.reputation = 0.5; // 0-1 scale
        this.detailedRelationships = new Map();
        this.communityRoles = [];
        this.leadership = {
            followers: [],
            influence: 0,
            charisma: 0
        };
        this.socialMemory = new Map(); // Remember past interactions
        this.personalityArchetype = null;
        this.socialPreferences = this.initializeSocialPreferences();
    }

    // Initialize social preferences based on personality
    initializeSocialPreferences() {
        const preferences = {
            groupSize: 'medium', // small, medium, large
            conflictStyle: 'collaborative', // aggressive, competitive, collaborative, avoidant
            trustingNature: 0.5, // 0-1 scale
            leadershipDesire: 0.3, // 0-1 scale
            socialEnergyLevel: 0.5 // 0-1 scale (introvert vs extrovert)
        };

        // Adjust based on NPC attributes
        if (this.npc.attributes.social > 70) {
            preferences.socialEnergyLevel = 0.7;
            preferences.groupSize = 'large';
            preferences.leadershipDesire = 0.6;
        }

        if (this.npc.attributes.intelligence > 70) {
            preferences.conflictStyle = 'collaborative';
            preferences.trustingNature = 0.6;
        }

        return preferences;
    }

    // Add or update relationship with another NPC
    updateRelationship(otherNPC, interactionType, intensity = 0.1) {
        if (!this.detailedRelationships.has(otherNPC.name)) {
            this.detailedRelationships.set(otherNPC.name, {
                trust: 0.5,
                emotionalBond: 0.3,
                respect: 0.5,
                sharedExperiences: [],
                conflictHistory: [],
                lastInteraction: Date.now(),
                relationshipType: 'acquaintance' // acquaintance, friend, close_friend, rival, enemy, romantic
            });
        }

        const relationship = this.detailedRelationships.get(otherNPC.name);
        
        // Update based on interaction type
        switch (interactionType) {
            case 'positive_trade':
                relationship.trust += intensity;
                relationship.respect += intensity * 0.5;
                break;
            case 'knowledge_sharing':
                relationship.emotionalBond += intensity;
                relationship.respect += intensity;
                break;
            case 'conflict':
                relationship.trust -= intensity;
                relationship.conflictHistory.push({
                    type: 'argument',
                    timestamp: Date.now(),
                    severity: intensity
                });
                break;
            case 'cooperation':
                relationship.trust += intensity;
                relationship.emotionalBond += intensity;
                relationship.sharedExperiences.push({
                    type: 'cooperation',
                    timestamp: Date.now(),
                    outcome: 'positive'
                });
                break;
            case 'romantic':
                relationship.emotionalBond += intensity * 2;
                relationship.trust += intensity;
                break;
        }

        // Cap values at 0-1 range
        relationship.trust = Math.max(0, Math.min(1, relationship.trust));
        relationship.emotionalBond = Math.max(0, Math.min(1, relationship.emotionalBond));
        relationship.respect = Math.max(0, Math.min(1, relationship.respect));
        relationship.lastInteraction = Date.now();

        // Update relationship type based on levels
        this.updateRelationshipType(otherNPC.name, relationship);

        // Store interaction in social memory
        this.addSocialMemory(otherNPC.name, interactionType, intensity);
    }

    // Update relationship type based on trust/bond levels
    updateRelationshipType(npcName, relationship) {
        const avgConnection = (relationship.trust + relationship.emotionalBond + relationship.respect) / 3;

        if (relationship.trust < 0.3 && relationship.conflictHistory.length > 2) {
            relationship.relationshipType = 'rival';
        } else if (relationship.trust < 0.2) {
            relationship.relationshipType = 'enemy';
        } else if (avgConnection > 0.8 && relationship.emotionalBond > 0.7) {
            relationship.relationshipType = 'close_friend';
        } else if (avgConnection > 0.6) {
            relationship.relationshipType = 'friend';
        } else {
            relationship.relationshipType = 'acquaintance';
        }

        // Special romantic relationship logic
        if (relationship.emotionalBond > 0.8 && relationship.trust > 0.7) {
            const otherNPC = this.findNPCByName(npcName);
            if (otherNPC && this.isRomanticCompatible(otherNPC)) {
                relationship.relationshipType = 'romantic_interest';
            }
        }
    }

    // Check romantic compatibility
    isRomanticCompatible(otherNPC) {
        // Simple compatibility check based on attributes and preferences
        const personalityMatch = this.calculatePersonalityCompatibility(otherNPC);
        const ageAppropriate = Math.abs(this.npc.lifecycle.age - otherNPC.lifecycle.age) < 15;
        const notRelated = !this.isRelated(otherNPC);
        
        return personalityMatch > 0.5 && ageAppropriate && notRelated;
    }

    // Calculate personality compatibility
    calculatePersonalityCompatibility(otherNPC) {
        const myAttr = this.npc.attributes;
        const theirAttr = otherNPC.attributes;

        // Opposites attract for some traits, similarity for others
        const creativityMatch = 1 - Math.abs(myAttr.creativity - theirAttr.creativity) / 100;
        const intelligenceMatch = 1 - Math.abs(myAttr.intelligence - theirAttr.intelligence) / 100;
        const socialMatch = 1 - Math.abs(myAttr.social - theirAttr.social) / 100;

        return (creativityMatch + intelligenceMatch + socialMatch) / 3;
    }

    // Check if two NPCs are related
    isRelated(otherNPC) {
        return this.npc.family.parents.includes(otherNPC.name) ||
               this.npc.family.children.includes(otherNPC.name) ||
               otherNPC.family.parents.includes(this.npc.name) ||
               otherNPC.family.children.includes(this.npc.name);
    }

    // Add social memory
    addSocialMemory(npcName, interactionType, intensity) {
        if (!this.socialMemory.has(npcName)) {
            this.socialMemory.set(npcName, []);
        }

        const memories = this.socialMemory.get(npcName);
        memories.push({
            type: interactionType,
            intensity: intensity,
            timestamp: Date.now()
        });

        // Keep only recent memories (last 20 interactions)
        if (memories.length > 20) {
            memories.splice(0, memories.length - 20);
        }
    }

    // Evaluate leadership potential and followers
    evaluateLeadership(allNPCs) {
        let influence = 0;
        const potentialFollowers = [];

        allNPCs.forEach(npc => {
            if (npc === this.npc) return;

            const relationship = this.detailedRelationships.get(npc.name);
            if (relationship) {
                const leadershipScore = (relationship.trust * 0.4 + 
                                       relationship.respect * 0.6) * 
                                       this.npc.attributes.social / 100;

                if (leadershipScore > 0.6) {
                    potentialFollowers.push(npc.name);
                    influence += leadershipScore;
                }
            }
        });

        this.leadership.followers = potentialFollowers;
        this.leadership.influence = influence;
        this.leadership.charisma = this.npc.attributes.social / 100 * 
                                  (this.reputation + 0.5); // Reputation affects charisma

        // Update NPC's emergent role based on leadership
        if (this.leadership.followers.length >= 3 && this.npc.emergentRole === 'survivor') {
            this.npc.emergentRole = 'leader';
        }
    }

    // Get social context for AI prompts
    getFormattedSocialContext() {
        const social = {
            relationships: [],
            family: [],
            community: [],
            reputation: `${Math.round(this.reputation * 100)}% respected`,
            leadership: this.leadership.followers.length > 0
        };

        // Format close relationships
        if (this.detailedRelationships.size > 0) {
            Array.from(this.detailedRelationships.entries()).slice(0, 3).forEach(([name, data]) => {
                const trust = Math.round(data.trust * 100);
                const bond = Math.round(data.emotionalBond * 100);
                social.relationships.push(`${name} (${data.relationshipType}, trust: ${trust}%, bond: ${bond}%)`);
            });
        }

        // Format family relationships
        if (this.npc.family.partner) {
            social.family.push(`Partner: ${this.npc.family.partner}`);
        }
        if (this.npc.family.children && this.npc.family.children.length > 0) {
            social.family.push(`Children: ${this.npc.family.children.join(', ')}`);
        }
        if (this.npc.family.parents && this.npc.family.parents.length > 0) {
            social.family.push(`Parents: ${this.npc.family.parents.join(', ')}`);
        }

        // Format community status
        if (this.npc.emergentRole && this.npc.emergentRole !== 'survivor') {
            social.community.push(`Role: ${this.npc.emergentRole}`);
        }
        if (this.leadership.followers.length > 0) {
            social.community.push(`Leader of ${this.leadership.followers.length} people`);
        }
        if (this.communityRoles.length > 0) {
            social.community.push(`Community roles: ${this.communityRoles.join(', ')}`);
        }

        return social;
    }

    // Find nearby NPCs for social interactions
    findNearbyNPCs(allNPCs, maxDistance = 5) {
        return allNPCs.filter(npc => 
            npc !== this.npc && 
            npc.health > 0 &&
            Math.abs(npc.x - this.npc.x) <= maxDistance &&
            Math.abs(npc.y - this.npc.y) <= maxDistance
        );
    }

    // Utility method to find NPC by name
    findNPCByName(name) {
        // This would typically be provided by the map generator
        if (window.mapGenerator && window.mapGenerator.npcs) {
            return window.mapGenerator.npcs.find(npc => npc.name === name);
        }
        return null;
    }

    // Get relationship summary for AI decision making
    getRelationshipSummary(otherNPCName) {
        const relationship = this.detailedRelationships.get(otherNPCName);
        if (!relationship) return 'unknown person';

        const trust = Math.round(relationship.trust * 100);
        const bond = Math.round(relationship.emotionalBond * 100);
        
        return `${relationship.relationshipType} (trust: ${trust}%, bond: ${bond}%)`;
    }

    // Calculate overall social satisfaction
    getSocialSatisfaction() {
        if (this.detailedRelationships.size === 0) return 0.3;

        const totalSatisfaction = Array.from(this.detailedRelationships.values())
            .reduce((sum, rel) => sum + (rel.trust + rel.emotionalBond) / 2, 0);

        return Math.min(1.0, totalSatisfaction / this.detailedRelationships.size);
    }

    // Get social system statistics
    getSocialStats() {
        return {
            reputation: Math.round(this.reputation * 100),
            relationships: this.detailedRelationships.size,
            followers: this.leadership.followers.length,
            influence: Math.round(this.leadership.influence * 100),
            socialSatisfaction: Math.round(this.getSocialSatisfaction() * 100),
            personalityArchetype: this.personalityArchetype || 'developing'
        };
    }
}