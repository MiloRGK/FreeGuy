// Material Collection and Experimentation Workflow Test
// Run this in browser console after the game loads

class MaterialWorkflowTester {
    constructor() {
        this.testResults = [];
        this.mapGen = window.mapGenerator;
    }

    async runCompleteWorkflowTest() {
        console.log('🧪 TESTING COMPLETE MATERIAL & EXPERIMENTATION WORKFLOW');
        console.log('='.repeat(60));

        // Test 1: Material Discovery
        await this.testMaterialDiscovery();
        
        // Test 2: Material Collection
        await this.testMaterialCollection();
        
        // Test 3: AI Material Seeking
        await this.testAIMaterialSeeking();
        
        // Test 4: Experimentation Access
        await this.testExperimentationAccess();
        
        // Test 5: Complete Workflow
        await this.testCompleteWorkflow();
        
        this.generateWorkflowReport();
        return this.testResults;
    }

    async testMaterialDiscovery() {
        console.log('\n🔍 Test 1: Material Discovery System');
        
        try {
            // Count available materials on map
            let materialCounts = {
                wood: 0, stone: 0, iron: 0, flint: 0, 
                clay: 0, sand: 0, copper: 0, tin: 0, coal: 0
            };
            
            for (let y = 0; y < this.mapGen.mapSize; y++) {
                for (let x = 0; x < this.mapGen.mapSize; x++) {
                    const terrain = this.mapGen.map[y][x];
                    const resource = this.mapGen.resources[y][x];
                    
                    // Check terrain-based resources
                    if (terrain === this.mapGen.TERRAIN.FOREST) {
                        materialCounts.wood++;
                    } else if (terrain === this.mapGen.TERRAIN.MOUNTAIN) {
                        materialCounts.stone++;
                        materialCounts.iron++;
                    } else if (terrain === this.mapGen.TERRAIN.BEACH) {
                        materialCounts.sand++;
                    }
                    
                    // Check explicit resources
                    if (resource && resource.type) {
                        if (materialCounts.hasOwnProperty(resource.type)) {
                            materialCounts[resource.type]++;
                        }
                    }
                }
            }
            
            console.log('   Material availability:');
            Object.entries(materialCounts).forEach(([material, count]) => {
                console.log(`     ${material}: ${count} sources`);
            });
            
            const totalMaterials = Object.values(materialCounts).reduce((sum, count) => sum + count, 0);
            
            this.addTestResult('Material Discovery', 
                totalMaterials > 0 ? 'PASS' : 'FAIL',
                `${totalMaterials} total material sources found`);
                
        } catch (error) {
            this.addTestResult('Material Discovery', 'ERROR', error.message);
        }
    }

    async testMaterialCollection() {
        console.log('\n⛏️ Test 2: Material Collection Mechanics');
        
        try {
            // Create test NPC
            const testNPC = new NPC(999, 50, 50);
            testNPC.name = 'Material Tester';
            
            // Find forest for wood collection
            const forestLocation = testNPC.findNearestTerrain(this.mapGen.TERRAIN.FOREST, this.mapGen);
            
            if (forestLocation) {
                console.log(`   Found forest at (${forestLocation.x}, ${forestLocation.y})`);
                
                // Move NPC to forest
                testNPC.x = forestLocation.x;
                testNPC.y = forestLocation.y;
                
                // Test wood collection
                const beforeInventory = testNPC.inventory.length;
                
                // Simulate material gathering
                testNPC.currentAction = 'seeking_materials';
                
                // Call the enhanced target reaching logic that handles material collection
                testNPC.checkIfTargetReached(this.mapGen);
                
                const afterInventory = testNPC.inventory.length;
                const collectedMaterials = testNPC.inventory.filter(item => 
                    ['wood', 'stone', 'iron', 'flint', 'clay', 'sand', 'copper', 'tin', 'coal'].includes(item.type)
                );
                
                console.log(`   Inventory before: ${beforeInventory}, after: ${afterInventory}`);
                console.log(`   Materials collected: ${collectedMaterials.length}`);
                
                if (collectedMaterials.length > 0) {
                    console.log(`   Collected items:`, collectedMaterials.map(item => `${item.type} (${item.quantity})`));
                }
                
                this.addTestResult('Material Collection', 
                    collectedMaterials.length > 0 ? 'PASS' : 'FAIL',
                    `Collected ${collectedMaterials.length} different materials`);
                    
            } else {
                this.addTestResult('Material Collection', 'BLOCKED', 'No forest found for testing');
            }
            
        } catch (error) {
            this.addTestResult('Material Collection', 'ERROR', error.message);
        }
    }

    async testAIMaterialSeeking() {
        console.log('\n🤖 Test 3: AI Material Seeking Behavior');
        
        try {
            // Find an NPC that needs materials
            let testNPC = this.mapGen.npcs.find(npc => 
                npc.health > 0 && 
                npc.currentAction !== 'dead' &&
                npc.inventory.length < 10
            );
            
            if (!testNPC) {
                testNPC = new NPC(888, 30, 30);
                testNPC.name = 'AI Material Seeker';
                this.mapGen.npcs.push(testNPC);
            }
            
            console.log(`   Testing with ${testNPC.name} at (${testNPC.x}, ${testNPC.y})`);
            
            // Clear current action and trigger AI decision
            const beforeAction = testNPC.currentAction;
            testNPC.currentAction = null;
            testNPC.needsDecision = true;
            
            // Test AI decision for material seeking
            const decision = { action: 'seek_materials', reasoning: 'Need materials for experimentation' };
            testNPC.executeAIAction(decision, this.mapGen);
            
            const afterAction = testNPC.currentAction;
            const hasTarget = testNPC.targetX !== undefined && testNPC.targetY !== undefined;
            
            console.log(`   Action before: ${beforeAction}, after: ${afterAction}`);
            console.log(`   Has target: ${hasTarget}`);
            
            if (hasTarget) {
                console.log(`   Target location: (${testNPC.targetX}, ${testNPC.targetY})`);
            }
            
            // Check if AI chose appropriate material-seeking actions
            const materialActions = ['seeking_materials', 'gather_wood', 'gather_stone', 'exploring'];
            const isSeekingMaterials = materialActions.includes(afterAction);
            
            this.addTestResult('AI Material Seeking', 
                isSeekingMaterials && hasTarget ? 'PASS' : 'FAIL',
                `AI chose action: ${afterAction}, has target: ${hasTarget}`);
                
        } catch (error) {
            this.addTestResult('AI Material Seeking', 'ERROR', error.message);
        }
    }

    async testExperimentationAccess() {
        console.log('\n🔬 Test 4: Experimentation System Access');
        
        try {
            // Create NPC with materials
            const testNPC = new NPC(777, 40, 40);
            testNPC.name = 'Experimenter';
            
            // Give NPC various materials
            testNPC.inventory.push({type: 'wood', quantity: 3});
            testNPC.inventory.push({type: 'stone', quantity: 2});
            testNPC.inventory.push({type: 'iron', quantity: 1});
            
            console.log(`   ${testNPC.name} inventory:`, testNPC.inventory.map(item => `${item.type}(${item.quantity})`));
            
            // Test if NPC can access experiment action
            const decision = { action: 'experiment', reasoning: 'Testing material combinations' };
            
            try {
                testNPC.executeAIAction(decision, this.mapGen);
                
                // Check if action was set correctly
                const hasExperimentAction = testNPC.currentAction === 'experimenting' || 
                                          testNPC.currentAction === 'experiment';
                
                console.log(`   Experiment action result: ${testNPC.currentAction}`);
                
                // Test if experiment function exists and can be called
                let canExperiment = false;
                if (typeof testNPC.experiment === 'function') {
                    canExperiment = true;
                    console.log('   experiment() function exists on NPC');
                } else {
                    console.log('   experiment() function missing on NPC');
                }
                
                this.addTestResult('Experimentation Access', 
                    canExperiment ? 'PASS' : 'FAIL',
                    `Experiment function exists: ${canExperiment}, Action set: ${hasExperimentAction}`);
                    
            } catch (expError) {
                this.addTestResult('Experimentation Access', 'FAIL', 
                    `Experiment action failed: ${expError.message}`);
            }
            
        } catch (error) {
            this.addTestResult('Experimentation Access', 'ERROR', error.message);
        }
    }

    async testCompleteWorkflow() {
        console.log('\n🔄 Test 5: Complete Material-to-Experimentation Workflow');
        
        try {
            // Find an NPC or create one
            let workflowNPC = this.mapGen.npcs.find(npc => 
                npc.health > 0 && npc.currentAction !== 'dead'
            );
            
            if (!workflowNPC) {
                workflowNPC = new NPC(666, 35, 35);
                workflowNPC.name = 'Workflow Tester';
                this.mapGen.npcs.push(workflowNPC);
            }
            
            console.log(`   Testing complete workflow with ${workflowNPC.name}`);
            
            // Step 1: Clear inventory and trigger material seeking
            workflowNPC.inventory = [];
            workflowNPC.currentAction = null;
            
            const materialSeekDecision = { action: 'seek_materials', reasoning: 'Need materials for experiments' };
            workflowNPC.executeAIAction(materialSeekDecision, this.mapGen);
            
            console.log(`   Step 1 - Material seeking: ${workflowNPC.currentAction}`);
            
            // Step 2: Simulate reaching material source and collecting
            if (workflowNPC.targetX && workflowNPC.targetY) {
                workflowNPC.x = workflowNPC.targetX;
                workflowNPC.y = workflowNPC.targetY;
                workflowNPC.currentAction = 'seeking_materials';
                
                // Trigger material collection
                workflowNPC.checkIfTargetReached(this.mapGen);
                
                console.log(`   Step 2 - After collection: ${workflowNPC.inventory.length} items`);
            }
            
            // Step 3: Try to experiment with collected materials
            if (workflowNPC.inventory.length >= 2) {
                const experimentDecision = { action: 'experiment', reasoning: 'Have materials to experiment with' };
                workflowNPC.executeAIAction(experimentDecision, this.mapGen);
                
                console.log(`   Step 3 - Experimentation: ${workflowNPC.currentAction}`);
                
                // Step 4: Check if experimentation actually works
                let experimentationWorked = false;
                if (typeof workflowNPC.experiment === 'function') {
                    try {
                        const expResult = workflowNPC.experiment(this.mapGen);
                        experimentationWorked = true;
                        console.log(`   Step 4 - Experiment result: ${expResult || 'Completed'}`);
                    } catch (expError) {
                        console.log(`   Step 4 - Experiment error: ${expError.message}`);
                    }
                }
                
                const workflowComplete = workflowNPC.inventory.length > 0 && experimentationWorked;
                
                this.addTestResult('Complete Workflow', 
                    workflowComplete ? 'PASS' : 'PARTIAL',
                    `Materials collected: ${workflowNPC.inventory.length}, Experimentation: ${experimentationWorked}`);
                    
            } else {
                this.addTestResult('Complete Workflow', 'FAIL', 
                    'Could not collect sufficient materials for experimentation');
            }
            
        } catch (error) {
            this.addTestResult('Complete Workflow', 'ERROR', error.message);
        }
    }

    addTestResult(test, status, details) {
        this.testResults.push({
            test: test,
            status: status,
            details: details,
            timestamp: new Date().toISOString()
        });
        
        const icon = status === 'PASS' ? '✅' : 
                    status === 'FAIL' ? '❌' : 
                    status === 'PARTIAL' ? '🟡' : 
                    status === 'BLOCKED' ? '⚠️' : '💥';
                    
        console.log(`${icon} ${test}: ${details}`);
    }

    generateWorkflowReport() {
        console.log('\n' + '='.repeat(60));
        console.log('🧪 MATERIAL & EXPERIMENTATION WORKFLOW TEST RESULTS');
        console.log('='.repeat(60));
        
        const passed = this.testResults.filter(r => r.status === 'PASS').length;
        const failed = this.testResults.filter(r => r.status === 'FAIL').length;
        const partial = this.testResults.filter(r => r.status === 'PARTIAL').length;
        const blocked = this.testResults.filter(r => r.status === 'BLOCKED').length;
        const errors = this.testResults.filter(r => r.status === 'ERROR').length;
        
        console.log(`📊 SUMMARY: ${passed} passed, ${failed} failed, ${partial} partial, ${blocked} blocked, ${errors} errors`);
        
        // Detailed results
        console.log('\n📋 DETAILED RESULTS:');
        this.testResults.forEach(result => {
            const icon = result.status === 'PASS' ? '✅' : 
                        result.status === 'FAIL' ? '❌' : 
                        result.status === 'PARTIAL' ? '🟡' : 
                        result.status === 'BLOCKED' ? '⚠️' : '💥';
            console.log(`${icon} ${result.test}: ${result.details}`);
        });
        
        // Key findings
        console.log('\n🔑 KEY FINDINGS:');
        
        const materialDiscovery = this.testResults.find(r => r.test === 'Material Discovery');
        if (materialDiscovery?.status === 'PASS') {
            console.log('✅ Materials are available on the map for collection');
        }
        
        const materialCollection = this.testResults.find(r => r.test === 'Material Collection');
        if (materialCollection?.status === 'PASS') {
            console.log('✅ NPCs can successfully collect materials from terrain');
        }
        
        const aiSeeking = this.testResults.find(r => r.test === 'AI Material Seeking');
        if (aiSeeking?.status === 'PASS') {
            console.log('✅ AI can make intelligent decisions to seek materials');
        }
        
        const experimentAccess = this.testResults.find(r => r.test === 'Experimentation Access');
        if (experimentAccess?.status === 'PASS') {
            console.log('✅ NPCs can access and use the experimentation system');
        }
        
        const completeWorkflow = this.testResults.find(r => r.test === 'Complete Workflow');
        if (completeWorkflow?.status === 'PASS') {
            console.log('✅ Complete material-to-experimentation workflow is functional');
        } else if (completeWorkflow?.status === 'PARTIAL') {
            console.log('🟡 Workflow partially functional - some components working');
        }
        
        // Next steps
        console.log('\n📝 NEXT STEPS:');
        if (passed === this.testResults.length) {
            console.log('🎉 All tests passed! Material collection and experimentation workflow is fully functional.');
            console.log('🧪 NPCs can now:');
            console.log('   - Discover and seek materials from different terrain types');
            console.log('   - Collect wood, stone, iron, and other resources');
            console.log('   - Use AI to make intelligent material-seeking decisions');
            console.log('   - Access and use the experimentation system');
            console.log('   - Complete the full civilization-building workflow');
        } else {
            console.log('🔧 Issues found that need addressing:');
            this.testResults.filter(r => r.status !== 'PASS').forEach(result => {
                console.log(`   - ${result.test}: ${result.details}`);
            });
        }
        
        console.log('='.repeat(60));
        
        // Store results globally
        window.materialWorkflowTestResults = {
            summary: { passed, failed, partial, blocked, errors },
            results: this.testResults,
            timestamp: new Date().toISOString()
        };
        
        return this.testResults;
    }
}

// Auto-run when loaded
if (typeof window !== 'undefined' && window.mapGenerator) {
    console.log('🚀 Auto-running Material Workflow Tests...');
    const workflowTester = new MaterialWorkflowTester();
    workflowTester.runCompleteWorkflowTest().then(results => {
        console.log('🏁 Material Workflow Tests completed');
    });
} else {
    console.log('⚠️ Material Workflow Tests loaded - run manually with: new MaterialWorkflowTester().runCompleteWorkflowTest()');
}

// Export for manual use
window.MaterialWorkflowTester = MaterialWorkflowTester;