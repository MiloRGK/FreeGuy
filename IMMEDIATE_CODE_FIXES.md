# IMMEDIATE CODE FIXES - Copy-Paste Ready

## Fix #1: Replace Broken Function Calls (5 locations)

### Location 1: Line 8571
**FIND:**
```javascript
const waterLocation = this.findNearestTerrain(this.x, this.y, mapGenerator.TERRAIN.WATER);
```

**REPLACE WITH:**
```javascript
const waterLocation = this.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator);
```

### Location 2: Line 8589-8590
**FIND:**
```javascript
const forestLocation = this.findNearestTerrain(this.x, this.y, mapGenerator.TERRAIN.FOREST);
const mountainLocation = this.findNearestTerrain(this.x, this.y, mapGenerator.TERRAIN.MOUNTAIN);
```

**REPLACE WITH:**
```javascript
const forestLocation = this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
const mountainLocation = this.findNearestTerrain(mapGenerator.TERRAIN.MOUNTAIN, mapGenerator);
```

### Location 3: Line 8612
**FIND:**
```javascript
const shelterLocation = this.findNearestTerrain(this.x, this.y, mapGenerator.TERRAIN.FOREST);
```

**REPLACE WITH:**
```javascript
const shelterLocation = this.findNearestTerrain(mapGenerator.TERRAIN.FOREST, mapGenerator);
```

### Location 4: Line 11550
**FIND:**
```javascript
const waterLocation = this.findNearestTerrain(this.x, this.y, mapGenerator.TERRAIN.WATER, 15);
```

**REPLACE WITH:**
```javascript
const waterLocation = this.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator);
```

### Location 5: Line 11626
**FIND:**
```javascript
if (this.findNearestTerrain(x, y, mapGenerator.TERRAIN.WATER, checkRadius)) {
```

**REPLACE WITH:**
```javascript
if (this.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator)) {
```

## Fix #2: Add Missing consumeFromInventoryAI Function

**ADD THIS FUNCTION TO NPC CLASS (around line 10000):**

```javascript
    consumeFromInventoryAI(itemType, mapGenerator) {
        console.log(`[DEBUG] ${this.name} attempting to consume ${itemType} from inventory`);
        
        // Find suitable items in inventory
        const suitableItems = this.inventory.filter(item => {
            if (itemType === 'food') {
                return item.type === 'berries' || item.type === 'herbs' || item.type === 'meat';
            } else if (itemType === 'water') {
                return item.type === 'water';
            }
            return false;
        });
        
        if (suitableItems.length === 0) {
            console.log(`[DEBUG] ${this.name} has no ${itemType} in inventory`);
            this.addThought(`I don't have any ${itemType} in my inventory...`);
            return false;
        }
        
        // Consume the first suitable item
        const itemToConsume = suitableItems[0];
        console.log(`[DEBUG] ${this.name} consuming ${itemToConsume.type} from inventory`);
        
        // Update needs based on item type
        if (itemType === 'food') {
            const nutritionValue = itemToConsume.type === 'berries' ? 30 : 
                                 itemToConsume.type === 'herbs' ? 20 : 
                                 itemToConsume.type === 'meat' ? 50 : 20;
            
            this.needs.hunger = Math.min(100, this.needs.hunger + nutritionValue);
            this.addThought(`I feel much better after eating the ${itemToConsume.type}.`);
            
        } else if (itemType === 'water') {
            const hydrationValue = 40;
            this.needs.thirst = Math.min(100, this.needs.thirst + hydrationValue);
            this.addThought("Ahh, that water was exactly what I needed!");
        }
        
        // Remove consumed item from inventory
        const itemIndex = this.inventory.indexOf(itemToConsume);
        if (itemIndex > -1) {
            if (itemToConsume.quantity > 1) {
                itemToConsume.quantity--;
            } else {
                this.inventory.splice(itemIndex, 1);
            }
        }
        
        // Update current action
        this.currentAction = 'consuming';
        this.experiencePoints += 5;
        
        console.log(`[DEBUG] ${this.name} successfully consumed ${itemToConsume.type}, new ${itemType === 'food' ? 'hunger' : 'thirst'}: ${itemType === 'food' ? this.needs.hunger : this.needs.thirst}/100`);
        
        return true;
    }
```

## Fix #3: Add Emergency Resource Creation Function

**ADD THIS FUNCTION TO NPC CLASS (after consumeFromInventoryAI):**

```javascript
    createEmergencyResource(resourceType, mapGenerator) {
        console.warn(`[EMERGENCY] ${this.name} creating emergency ${resourceType} resource`);
        
        // Find suitable location near NPC
        const searchRadius = 5;
        let bestX = this.x, bestY = this.y;
        
        // Look for walkable adjacent tiles
        for (let radius = 1; radius <= searchRadius; radius++) {
            for (let dx = -radius; dx <= radius; dx++) {
                for (let dy = -radius; dy <= radius; dy++) {
                    const checkX = this.x + dx;
                    const checkY = this.y + dy;
                    
                    if (checkX >= 0 && checkX < mapGenerator.mapSize && 
                        checkY >= 0 && checkY < mapGenerator.mapSize) {
                        const terrain = mapGenerator.map[checkY][checkX];
                        
                        if (resourceType === 'water' && terrain === mapGenerator.TERRAIN.WATER) {
                            bestX = checkX;
                            bestY = checkY;
                            break;
                        } else if (resourceType !== 'water' && mapGenerator.TERRAIN_PROPS[terrain]?.walkable) {
                            bestX = checkX;
                            bestY = checkY;
                            break;
                        }
                    }
                }
            }
        }
        
        // Create emergency resource
        if (resourceType === 'water') {
            mapGenerator.addResource(bestX, bestY, 'water');
            this.addThought("I remember there was a water source around here somewhere...");
        } else if (resourceType === 'food') {
            mapGenerator.addResource(bestX, bestY, 'berries');
            this.addThought("Maybe I can find some berries in this area...");
        }
        
        console.log(`[EMERGENCY] Created ${resourceType} resource at (${bestX}, ${bestY})`);
        return { x: bestX, y: bestY };
    }
```

## Fix #4: Enhanced Error Handling in executeAIAction

**FIND this section in executeAIAction (around line 8567-8583):**

```javascript
case 'seek_water':
    console.log(`[DEBUG] ${this.name} executing seek_water case`);
    this.currentAction = 'seeking_water';
    // Direct implementation - find and move toward water
    const waterLocation = this.findNearestTerrain(this.x, this.y, mapGenerator.TERRAIN.WATER);
    console.log(`[DEBUG] ${this.name} water search result:`, waterLocation);
    if (waterLocation) {
        this.targetX = waterLocation.x;
        this.targetY = waterLocation.y;
        console.log(`[DEBUG] ${this.name} set water target: (${this.targetX}, ${this.targetY})`);
        // No hardcoded thoughts - AI already provided reasoning
    } else {
        // No water visible - explore to find some
        this.currentAction = 'exploring';
        console.log(`[DEBUG] ${this.name} no water found, switching to exploring`);
        // No hardcoded thoughts - AI already provided reasoning
    }
    break;
```

**REPLACE WITH:**

```javascript
case 'seek_water':
    console.log(`[DEBUG] ${this.name} executing seek_water case`);
    this.currentAction = 'seeking_water';
    // FIXED: Use correct function signature
    const waterLocation = this.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator);
    console.log(`[DEBUG] ${this.name} water search result:`, waterLocation);
    if (waterLocation) {
        this.targetX = waterLocation.x;
        this.targetY = waterLocation.y;
        console.log(`[DEBUG] ${this.name} set water target: (${this.targetX}, ${this.targetY})`);
    } else {
        // ENHANCED: Better fallback handling
        console.warn(`[DEBUG] ${this.name} no water found - creating emergency resource`);
        const emergencyWater = this.createEmergencyResource('water', mapGenerator);
        if (emergencyWater) {
            this.targetX = emergencyWater.x;
            this.targetY = emergencyWater.y;
            console.log(`[DEBUG] ${this.name} using emergency water at (${this.targetX}, ${this.targetY})`);
        } else {
            // Last resort - explore
            this.currentAction = 'exploring';
            console.log(`[DEBUG] ${this.name} emergency resource creation failed, exploring`);
        }
    }
    break;
```

## Testing Commands

**After applying fixes, run these in browser console:**

```javascript
// Test 1: Verify function call fixes
const testNPC = new NPC(999, 25, 25);
const result = testNPC.findNearestTerrain(mapGenerator.TERRAIN.WATER, mapGenerator);
console.log('Water discovery test:', result ? 'SUCCESS' : 'FAILED');

// Test 2: Verify consumption function exists
console.log('Consumption function exists:', typeof testNPC.consumeFromInventoryAI === 'function');

// Test 3: Test consumption
testNPC.inventory.push({type: 'water', quantity: 1});
testNPC.needs.thirst = 20;
const consumeResult = testNPC.consumeFromInventoryAI('water', mapGenerator);
console.log('Consumption test:', consumeResult ? 'SUCCESS' : 'FAILED');
console.log('Thirst after consumption:', testNPC.needs.thirst);

// Test 4: Run emergency QA tests
if (window.EmergencyQATests) {
    const qa = new EmergencyQATests();
    qa.runAllTests();
}
```

## Expected Results After Fixes

- ✅ NPCs should successfully find water sources
- ✅ NPCs should consume items from inventory
- ✅ Emergency resources should be created when needed
- ✅ No more infinite seek_water -> exploring loops
- ✅ NPCs should survive longer without manual intervention

## File Backup Recommendation

Before applying fixes, backup the current map.js file:
```bash
cp map.js map.js.backup
```

## Deployment Order

1. Apply Fix #1 (function call signatures) - 5 minutes
2. Apply Fix #2 (consumption function) - 10 minutes  
3. Apply Fix #3 (emergency resources) - 10 minutes
4. Apply Fix #4 (error handling) - 5 minutes
5. Test all fixes - 10 minutes
6. Deploy to production - 5 minutes

**Total Time: 45 minutes**