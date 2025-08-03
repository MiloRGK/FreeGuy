// Emergency QA Testing Script - Direct injection for immediate validation
// This script can be run in browser console to validate critical issues

class EmergencyQATests {
    constructor() {
        this.results = [];
        this.criticalIssues = [];
        this.mapGen = window.mapGenerator; // Access global map generator
    }

    async runAllTests() {
        console.log('🔍 EMERGENCY QA VALIDATION - Testing Core Issues');
        console.log('=====================================================');
        
        this.testWaterDiscoverySignature();
        this.testResourceSpawning();
        this.testMissingFunctions();
        this.testNPCWaterSeekingLoop();
        this.testMapGenerationStats();
        
        this.generateEmergencyReport();
        return this.results;
    }

    testWaterDiscoverySignature() {
        console.log('\n🔬 Test 1: Water Discovery Function Signature');
        
        try {
            // Create test NPC at position (25, 25)
            const testNPC = new NPC(1, 25, 25);
            
            // Test the BROKEN call pattern (as used in codebase)
            console.log('   Testing broken call pattern...');
            const brokenResult = testNPC.findNearestTerrain(25, 25, this.mapGen.TERRAIN.WATER);
            console.log(`   Broken call result: ${brokenResult}`);
            
            // Test the CORRECT call pattern
            console.log('   Testing correct call pattern...');
            const correctResult = testNPC.findNearestTerrain(this.mapGen.TERRAIN.WATER, this.mapGen);
            console.log(`   Correct call result: ${correctResult ? 'Found water' : 'No water'}`);
            
            // Count actual water tiles on map
            let waterCount = 0;
            for (let y = 0; y < this.mapGen.mapSize; y++) {
                for (let x = 0; x < this.mapGen.mapSize; x++) {
                    if (this.mapGen.map[y][x] === this.mapGen.TERRAIN.WATER) {
                        waterCount++;
                    }
                }
            }
            console.log(`   Water tiles on map: ${waterCount}`);
            
            if (brokenResult === null && correctResult !== null && waterCount > 0) {
                this.addCriticalIssue('Function Signature Bug', 
                    'findNearestTerrain() called with wrong parameters - returns null despite water existing');
                this.addResult('Water Discovery Signature', 'FAIL', 
                    `Broken calls: null, Correct calls: ${!!correctResult}, Water exists: ${waterCount > 0}`);
            } else if (waterCount === 0) {
                this.addResult('Water Discovery Signature', 'BLOCKED', 
                    'No water on map - cannot test discovery');
            } else {
                this.addResult('Water Discovery Signature', 'PASS', 
                    'Function calls working correctly');
            }
            
        } catch (error) {
            this.addCriticalIssue('Water Discovery Test', error.message);
            this.addResult('Water Discovery Signature', 'ERROR', error.message);
        }
    }

    testResourceSpawning() {
        console.log('\n🔬 Test 2: Resource Spawning Analysis');
        
        try {
            let waterTiles = 0, grassTiles = 0, totalResources = 0;
            let accessibleWater = 0;
            
            for (let y = 0; y < this.mapGen.mapSize; y++) {
                for (let x = 0; x < this.mapGen.mapSize; x++) {
                    const terrain = this.mapGen.map[y][x];
                    if (terrain === this.mapGen.TERRAIN.WATER) {
                        waterTiles++;
                        // Check if water is accessible (has adjacent walkable tile)
                        if (this.isWaterAccessible(x, y)) {
                            accessibleWater++;
                        }
                    } else if (terrain === this.mapGen.TERRAIN.GRASS) {
                        grassTiles++;
                    }
                    
                    const resource = this.mapGen.resources[y][x];
                    if (resource && resource.type && resource.quantity > 0) {
                        totalResources++;
                    }
                }
            }
            
            const totalTiles = this.mapGen.mapSize * this.mapGen.mapSize;
            const waterPercent = (waterTiles / totalTiles * 100).toFixed(1);
            const accessiblePercent = waterTiles > 0 ? (accessibleWater / waterTiles * 100).toFixed(1) : 0;
            
            console.log(`   Water tiles: ${waterTiles} (${waterPercent}%)`);
            console.log(`   Accessible water: ${accessibleWater} (${accessiblePercent}%)`);
            console.log(`   Total resources: ${totalResources}`);
            
            if (waterTiles === 0) {
                this.addCriticalIssue('Map Generation', 'No water generated on map');
                this.addResult('Resource Spawning', 'FAIL', 'No water tiles generated');
            } else if (accessibleWater === 0) {
                this.addCriticalIssue('Map Generation', 'Water exists but none is accessible to NPCs');
                this.addResult('Resource Spawning', 'FAIL', `${waterTiles} water tiles but none accessible`);
            } else {
                this.addResult('Resource Spawning', 'PASS', 
                    `${waterTiles} water tiles, ${accessiblePercent}% accessible`);
            }
            
        } catch (error) {
            this.addResult('Resource Spawning', 'ERROR', error.message);
        }
    }

    testMissingFunctions() {
        console.log('\n🔬 Test 3: Missing Function Detection');
        
        try {
            const testNPC = new NPC(1, 25, 25);
            
            // Check for consumeFromInventoryAI function
            const hasConsumption = typeof testNPC.consumeFromInventoryAI === 'function';
            console.log(`   consumeFromInventoryAI exists: ${hasConsumption}`);
            
            if (!hasConsumption) {
                this.addCriticalIssue('Missing Functions', 
                    'consumeFromInventoryAI() function missing - NPCs cannot consume from inventory');
                this.addResult('Missing Functions', 'FAIL', 
                    'consumeFromInventoryAI function does not exist');
            } else {
                this.addResult('Missing Functions', 'PASS', 
                    'All required functions exist');
            }
            
        } catch (error) {
            this.addResult('Missing Functions', 'ERROR', error.message);
        }
    }

    testNPCWaterSeekingLoop() {
        console.log('\n🔬 Test 4: NPC Water Seeking Loop Simulation');
        
        try {
            // Find Sarah Johnson or create a test NPC
            let sarahNPC = this.mapGen.npcs.find(npc => npc.name.includes('Sarah'));
            if (!sarahNPC) {
                sarahNPC = new NPC(999, 25, 25);
                sarahNPC.name = 'Test Sarah Johnson';
            }
            
            // Set critical thirst
            const originalThirst = sarahNPC.needs.thirst;
            sarahNPC.needs.thirst = 5; // Critical thirst
            
            console.log(`   ${sarahNPC.name} thirst: ${sarahNPC.needs.thirst}/100 (CRITICAL)`);
            
            // Simulate water seeking behavior
            const decision = { action: 'seek_water', reasoning: 'Desperately need water' };
            console.log('   Executing seek_water action...');
            
            const beforeState = {
                action: sarahNPC.currentAction,
                targetX: sarahNPC.targetX,
                targetY: sarahNPC.targetY
            };
            
            sarahNPC.executeAIAction(decision, this.mapGen);
            
            const afterState = {
                action: sarahNPC.currentAction,
                targetX: sarahNPC.targetX,
                targetY: sarahNPC.targetY
            };
            
            console.log(`   Before: ${JSON.stringify(beforeState)}`);
            console.log(`   After: ${JSON.stringify(afterState)}`);
            
            // Check if NPC got stuck in seeking_water -> exploring loop
            const hasTarget = afterState.targetX !== undefined && afterState.targetY !== undefined;
            const actionSet = afterState.action === 'seeking_water' || afterState.action === 'exploring';
            
            if (!hasTarget && afterState.action === 'exploring') {
                this.addCriticalIssue('Water Seeking Loop', 
                    'NPC enters exploring mode because water discovery fails');
                this.addResult('Water Seeking Loop', 'FAIL', 
                    'NPC cannot find water, enters broken exploring loop');
            } else if (hasTarget) {
                this.addResult('Water Seeking Loop', 'PASS', 
                    `NPC found target at (${afterState.targetX}, ${afterState.targetY})`);
            } else {
                this.addResult('Water Seeking Loop', 'WARN', 
                    'Unexpected behavior in water seeking');
            }
            
            // Restore original thirst
            sarahNPC.needs.thirst = originalThirst;
            
        } catch (error) {
            this.addResult('Water Seeking Loop', 'ERROR', error.message);
        }
    }

    testMapGenerationStats() {
        console.log('\n🔬 Test 5: Map Generation Statistics');
        
        try {
            const stats = this.analyzeMapComposition();
            
            console.log('   Map composition:');
            Object.entries(stats).forEach(([key, value]) => {
                if (key !== 'totalTiles') {
                    const percent = (value / stats.totalTiles * 100).toFixed(1);
                    console.log(`     ${key}: ${value} tiles (${percent}%)`);
                }
            });
            
            // Validate map quality
            const waterPercent = stats.water / stats.totalTiles * 100;
            const grassPercent = stats.grass / stats.totalTiles * 100;
            
            if (waterPercent < 5) {
                this.addResult('Map Generation', 'WARN', 
                    `Low water coverage: ${waterPercent.toFixed(1)}%`);
            } else if (waterPercent > 30) {
                this.addResult('Map Generation', 'WARN', 
                    `Excessive water coverage: ${waterPercent.toFixed(1)}%`);
            } else {
                this.addResult('Map Generation', 'PASS', 
                    `Good terrain distribution - ${waterPercent.toFixed(1)}% water`);
            }
            
        } catch (error) {
            this.addResult('Map Generation', 'ERROR', error.message);
        }
    }

    // Helper functions
    isWaterAccessible(x, y) {
        const directions = [[-1,0], [1,0], [0,-1], [0,1]];
        
        for (const [dx, dy] of directions) {
            const checkX = x + dx;
            const checkY = y + dy;
            
            if (checkX >= 0 && checkX < this.mapGen.mapSize && 
                checkY >= 0 && checkY < this.mapGen.mapSize) {
                const terrain = this.mapGen.map[checkY][checkX];
                if (this.mapGen.TERRAIN_PROPS[terrain]?.walkable) {
                    return true;
                }
            }
        }
        return false;
    }

    analyzeMapComposition() {
        const stats = {
            water: 0, grass: 0, forest: 0, mountain: 0, beach: 0, cave: 0,
            totalTiles: this.mapGen.mapSize * this.mapGen.mapSize
        };
        
        for (let y = 0; y < this.mapGen.mapSize; y++) {
            for (let x = 0; x < this.mapGen.mapSize; x++) {
                const terrain = this.mapGen.map[y][x];
                switch (terrain) {
                    case this.mapGen.TERRAIN.WATER: stats.water++; break;
                    case this.mapGen.TERRAIN.GRASS: stats.grass++; break;
                    case this.mapGen.TERRAIN.FOREST: stats.forest++; break;
                    case this.mapGen.TERRAIN.MOUNTAIN: stats.mountain++; break;
                    case this.mapGen.TERRAIN.BEACH: stats.beach++; break;
                    case this.mapGen.TERRAIN.CAVE: stats.cave++; break;
                }
            }
        }
        
        return stats;
    }

    addResult(test, status, details) {
        this.results.push({ test, status, details, timestamp: new Date().toISOString() });
    }

    addCriticalIssue(category, details) {
        this.criticalIssues.push({ category, details, timestamp: new Date().toISOString() });
        console.error(`🚨 CRITICAL: ${category} - ${details}`);
    }

    generateEmergencyReport() {
        console.log('\n' + '='.repeat(60));
        console.log('🔍 EMERGENCY QA TEST RESULTS');
        console.log('='.repeat(60));
        
        const passed = this.results.filter(r => r.status === 'PASS').length;
        const failed = this.results.filter(r => r.status === 'FAIL').length;
        const errors = this.results.filter(r => r.status === 'ERROR').length;
        const warnings = this.results.filter(r => r.status === 'WARN').length;
        
        console.log(`📊 SUMMARY: ${passed} passed, ${failed} failed, ${errors} errors, ${warnings} warnings`);
        console.log(`🚨 CRITICAL ISSUES: ${this.criticalIssues.length}`);
        
        if (this.criticalIssues.length > 0) {
            console.log('\n🔴 CRITICAL ISSUES:');
            this.criticalIssues.forEach((issue, i) => {
                console.log(`${i + 1}. ${issue.category}: ${issue.details}`);
            });
        }
        
        console.log('\n📋 DETAILED RESULTS:');
        this.results.forEach(result => {
            const icon = result.status === 'PASS' ? '✅' : 
                        result.status === 'FAIL' ? '❌' : 
                        result.status === 'ERROR' ? '💥' : '⚠️';
            console.log(`${icon} ${result.test}: ${result.details}`);
        });
        
        console.log('\n📝 IMMEDIATE ACTIONS:');
        if (this.criticalIssues.length > 0) {
            console.log('1. 🔧 Fix findNearestTerrain() function calls (remove x,y parameters)');
            console.log('2. 🔧 Implement missing consumeFromInventoryAI() function');
            console.log('3. 🧪 Re-run tests after fixes');
        } else {
            console.log('✅ No critical issues - system functional');
        }
        
        console.log('='.repeat(60));
        
        // Store results globally for external access
        window.emergencyQAResults = {
            summary: { passed, failed, errors, warnings },
            criticalIssues: this.criticalIssues,
            results: this.results,
            timestamp: new Date().toISOString()
        };
        
        return this.results;
    }
}

// Auto-run when script loads
if (typeof window !== 'undefined' && window.mapGenerator) {
    console.log('🚀 Auto-running Emergency QA Tests...');
    const qaTests = new EmergencyQATests();
    qaTests.runAllTests().then(results => {
        console.log('🏁 Emergency QA Tests completed');
    });
} else {
    console.log('⚠️ Emergency QA Tests loaded - run manually with: new EmergencyQATests().runAllTests()');
}

// Export for manual use
window.EmergencyQATests = EmergencyQATests;