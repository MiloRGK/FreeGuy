// Quick Validation Script - Run in browser console
// Validates that all critical fixes are working

function validateFixes() {
    console.log('🔍 VALIDATING CRITICAL FIXES');
    console.log('='.repeat(40));
    
    let results = [];
    
    // Test 1: Check if findNearestTerrain works correctly
    console.log('\n1. Testing Water Discovery Fix');
    try {
        const testNPC = new NPC(999, 25, 25);
        const waterResult = testNPC.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator);
        
        if (waterResult) {
            console.log('   ✅ Water discovery working correctly');
            results.push('✅ Water Discovery: FIXED');
        } else {
            console.log('   ⚠️ No water found (may be normal)');
            results.push('⚠️ Water Discovery: No water on map');
        }
    } catch (error) {
        console.log('   ❌ Water discovery error:', error.message);
        results.push('❌ Water Discovery: ERROR');
    }
    
    // Test 2: Check if consumeFromInventoryAI exists
    console.log('\n2. Testing Consumption Function');
    try {
        const testNPC = new NPC(998, 30, 30);
        const hasFunction = typeof testNPC.consumeFromInventoryAI === 'function';
        
        if (hasFunction) {
            console.log('   ✅ consumeFromInventoryAI function exists');
            
            // Test consumption with water
            testNPC.inventory.push({type: 'water', quantity: 1});
            testNPC.needs.thirst = 20;
            
            try {
                const consumeResult = testNPC.consumeFromInventoryAI('water', mapGenerator);
                console.log('   ✅ Consumption function working');
                results.push('✅ Consumption Function: FIXED');
            } catch (consumeError) {
                console.log('   ⚠️ Consumption function exists but has issues');
                results.push('⚠️ Consumption Function: PARTIAL');
            }
        } else {
            console.log('   ❌ consumeFromInventoryAI function missing');
            results.push('❌ Consumption Function: MISSING');
        }
    } catch (error) {
        console.log('   ❌ Consumption test error:', error.message);
        results.push('❌ Consumption Function: ERROR');
    }
    
    // Test 3: Check material collection system
    console.log('\n3. Testing Material Collection');
    try {
        const testNPC = new NPC(997, 35, 35);
        
        // Find forest for testing
        const forestLocation = testNPC.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
        
        if (forestLocation) {
            console.log('   ✅ Can find forest for material collection');
            
            // Test material gathering action
            testNPC.currentAction = 'seeking_materials';
            testNPC.x = forestLocation.x;
            testNPC.y = forestLocation.y;
            
            // Check if enhanced collection logic exists
            const beforeInventory = testNPC.inventory.length;
            testNPC.checkIfTargetReached(mapGenerator);
            const afterInventory = testNPC.inventory.length;
            
            if (afterInventory > beforeInventory) {
                console.log('   ✅ Material collection working');
                results.push('✅ Material Collection: FUNCTIONAL');
            } else {
                console.log('   ⚠️ Material collection may need more testing');
                results.push('⚠️ Material Collection: NEEDS_TESTING');
            }
        } else {
            console.log('   ⚠️ No forest found for testing');
            results.push('⚠️ Material Collection: NO_FOREST');
        }
    } catch (error) {
        console.log('   ❌ Material collection error:', error.message);
        results.push('❌ Material Collection: ERROR');
    }
    
    // Test 4: Check AI decision making
    console.log('\n4. Testing AI Decision Making');
    try {
        const testNPC = new NPC(996, 40, 40);
        testNPC.needs.thirst = 10; // Critical thirst
        
        const decision = { action: 'seek_water', reasoning: 'Need water urgently' };
        testNPC.executeAIAction(decision, mapGenerator);
        
        const hasTarget = testNPC.targetX !== undefined && testNPC.targetY !== undefined;
        const hasAction = testNPC.currentAction === 'seeking_water';
        
        if (hasTarget && hasAction) {
            console.log('   ✅ AI decision making functional');
            results.push('✅ AI Decision Making: FUNCTIONAL');
        } else {
            console.log('   ⚠️ AI decision making may have issues');
            results.push('⚠️ AI Decision Making: PARTIAL');
        }
    } catch (error) {
        console.log('   ❌ AI decision error:', error.message);
        results.push('❌ AI Decision Making: ERROR');
    }
    
    // Test 5: Check if NPCs can survive
    console.log('\n5. Testing NPC Survival');
    try {
        const livingNPCs = mapGenerator.npcs.filter(npc => npc.health > 0);
        const averageThirst = livingNPCs.length > 0 ? 
            livingNPCs.reduce((sum, npc) => sum + npc.needs.thirst, 0) / livingNPCs.length : 0;
        const averageHunger = livingNPCs.length > 0 ? 
            livingNPCs.reduce((sum, npc) => sum + npc.needs.hunger, 0) / livingNPCs.length : 0;
        
        console.log(`   Living NPCs: ${livingNPCs.length}`);
        console.log(`   Average thirst: ${averageThirst.toFixed(1)}/100`);
        console.log(`   Average hunger: ${averageHunger.toFixed(1)}/100`);
        
        if (livingNPCs.length > 0 && averageThirst > 30 && averageHunger > 30) {
            console.log('   ✅ NPCs surviving well');
            results.push('✅ NPC Survival: GOOD');
        } else if (livingNPCs.length > 0) {
            console.log('   ⚠️ NPCs surviving but may be struggling');
            results.push('⚠️ NPC Survival: STRUGGLING');
        } else {
            console.log('   ❌ No living NPCs');
            results.push('❌ NPC Survival: FAILED');
        }
    } catch (error) {
        console.log('   ❌ Survival test error:', error.message);
        results.push('❌ NPC Survival: ERROR');
    }
    
    // Summary
    console.log('\n' + '='.repeat(40));
    console.log('📊 VALIDATION SUMMARY');
    console.log('='.repeat(40));
    
    results.forEach(result => console.log(result));
    
    const passedTests = results.filter(r => r.startsWith('✅')).length;
    const totalTests = results.length;
    
    console.log(`\n📈 Overall Status: ${passedTests}/${totalTests} tests passed`);
    
    if (passedTests === totalTests) {
        console.log('🎉 All critical fixes validated successfully!');
        console.log('🤖 NPCs should now be able to:');
        console.log('   - Find and reach water sources');
        console.log('   - Consume items from inventory');
        console.log('   - Collect materials from terrain');
        console.log('   - Make intelligent AI decisions');
        console.log('   - Survive in the simulation');
    } else {
        console.log('⚠️ Some issues still exist - see details above');
    }
    
    console.log('\n🔬 To test material experimentation workflow, run:');
    console.log('   new MaterialWorkflowTester().runCompleteWorkflowTest()');
    
    return { passed: passedTests, total: totalTests, results: results };
}

// Run validation immediately
if (typeof window !== 'undefined' && window.mapGenerator) {
    console.log('🚀 Running Fix Validation...');
    window.validationResults = validateFixes();
} else {
    console.log('⚠️ Validation script loaded - run validateFixes() manually');
}

window.validateFixes = validateFixes;