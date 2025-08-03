# Part 7: Collectables

## Overview

In this tutorial, we'll create collectible items that the player can pick up by walking into them. This system will form the foundation for gathering resources in our RPG.

## Importing Collectible Sprites

### Step 1: Import Assets
1. In **Sprites** folder: Right-click → **Import New Asset**
2. Navigate to your collectible sprite sheet
3. Select and import the sprite sheet

### Step 2: Configure Sprite Settings
1. Select the imported sprite sheet
2. Configure in Inspector:
   - **Sprite Mode**: Multiple
   - **Pixels Per Unit**: 32 (or match your sprite size)
   - **Filter Mode**: Point (no filter)
   - **Compression**: None
3. Click **Apply**

### Step 3: Slice Sprite Sheet
1. Click **Sprite Editor**
2. Click **Slice** button
3. Set **Type**: Grid By Cell Size
4. Set **Pixel Size**: 16 x 16 (match your sprites)
5. Click **Slice**
6. Verify all sprites are correctly separated
7. Click **Apply** and close Sprite Editor

## Setting Up Collectible in Scene

### Step 1: Add Sprite to Scene
1. Expand your sprite sheet to see individual sprites
2. **Drag your desired collectible sprite** into the Scene
3. Position it where you want players to find it

### Step 2: Add Trigger Collider
1. Select the collectible sprite in Hierarchy
2. **Add Component** → **Box Collider 2D**
3. **Edit the collider bounds**:
   - Click **Edit Collider** button
   - Drag edges to properly fit the sprite
4. **Make it a trigger**:
   - Check **"Is Trigger"** checkbox
   - This allows player to walk through instead of being blocked

### Why Use Triggers?
- **Regular Collider**: Player gets stopped/blocked
- **Trigger Collider**: Player can walk through, but we detect the collision
- Perfect for pickups that shouldn't block movement

## Creating the Collectible Script

### Step 1: Create Script
1. In **Scripts** folder: Right-click → **Create** → **C# Script**
2. Name it **"Collectible"**
3. Double-click to open in code editor
4. Delete the default `Start()` and `Update()` functions

### Step 2: Add Script to Collectible
1. Select your collectible sprite in the Scene
2. **Add Component** → **Scripts** → **Collectible**

## Understanding Trigger Detection

### The Challenge
We need to detect when:
1. **Player walks into** the collectible trigger
2. **Only the player** (not other objects) triggers collection
3. **Add item to player's inventory**
4. **Remove collectible from world**

### Unity's OnTriggerEnter2D Function
Unity provides a built-in function that automatically runs when something enters a trigger:

```csharp
void OnTriggerEnter2D(Collider2D collision)
{
    // This runs when any collider enters our trigger
    // 'collision' parameter is the collider that entered
}
```

## Creating the Player Identification System

### Step 1: Create Player Script
1. In **Scripts** folder: Create new **C# Script** called **"Player"**
2. Open the script
3. Delete `Start()` and `Update()` functions
4. Add inventory tracking:

```csharp
using UnityEngine;

public class Player : MonoBehaviour
{
    public int numCarrotSeeds = 0;
}
```

### Step 2: Why We Need a Player Script
- **Identification**: Lets us check if the colliding object is the player
- **Inventory Storage**: Tracks collected items
- **Expandability**: Easy to add more player-specific data later

## Implementing the Collectible Logic

### Complete Collectible Script

```csharp
using UnityEngine;

public class Collectible : MonoBehaviour
{
    void OnTriggerEnter2D(Collider2D collision)
    {
        // Try to get Player component from the colliding object
        Player player = collision.GetComponent<Player>();
        
        // Check if the colliding object is actually the player
        if (player != null)
        {
            // Add to player's inventory
            player.numCarrotSeeds++;
            
            // Remove collectible from world
            Destroy(this.gameObject);
        }
    }
}
```

### Code Explanation

#### Step 1: Detect Collision
```csharp
void OnTriggerEnter2D(Collider2D collision)
```
- **Automatic**: Unity calls this when any collider enters our trigger
- **Parameter**: `collision` is the collider that entered

#### Step 2: Check if Player
```csharp
Player player = collision.GetComponent<Player>();
```
- **GetComponent**: Tries to find Player script on the colliding object
- **Returns**: Player script if found, `null` if not found

#### Step 3: Verify Player Found
```csharp
if (player != null)
```
- **Null Check**: Only proceed if we found a Player script
- **Safety**: Prevents errors if other objects enter trigger

#### Step 4: Add to Inventory
```csharp
player.numCarrotSeeds++;
```
- **Increment**: Adds 1 to the player's carrot seed count
- **Access**: Uses the player reference to modify inventory

#### Step 5: Remove Collectible
```csharp
Destroy(this.gameObject);
```
- **Destroy**: Unity function to remove objects from scene
- **this.gameObject**: References the collectible we want to destroy

## Setting Up the Complete System

### Step 1: Add Player Script to Player
1. Select **Player** GameObject in Hierarchy
2. **Add Component** → **Scripts** → **Player**
3. Verify **Num Carrot Seeds** shows as 0 in Inspector

### Step 2: Test the System
*[Note: The original transcript appears to cut off here, but the remaining steps would be:]*
1. Click **Play** to test
2. Move player over the collectible
3. Watch the collectible disappear
4. Check Player's **Num Carrot Seeds** value increase

## Key Concepts Summary

### Trigger Colliders
- **Purpose**: Detect when objects enter an area without blocking movement
- **Setup**: Add Collider2D component and check "Is Trigger"
- **Detection**: Use OnTriggerEnter2D function

### Component-Based Identification
- **Problem**: How to identify specific object types
- **Solution**: Check for specific script components
- **Method**: `GetComponent<ScriptName>()`

### Inventory Systems
- **Storage**: Use variables in Player script
- **Access**: Reference player script from other scripts
- **Modification**: Directly change values through script references

### Object Destruction
- **Function**: `Destroy(gameObject)`
- **Timing**: Object is removed at end of current frame
- **Cleanup**: Automatically removes from hierarchy and memory

## Expanding the System

### Multiple Collectible Types
You could extend this system by:
1. Creating different collectible scripts for different items
2. Using tags to identify collectible types
3. Adding more inventory variables to Player script

### Visual/Audio Feedback
Consider adding:
- Pickup sound effects
- Particle effects
- UI notifications
- Inventory display

## Next Steps

This collectible system provides the foundation for resource gathering in your RPG. In future videos, we'll likely expand this to include more complex inventory management and crafting systems.

---

*This is Part 7 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*

**Note**: This transcript appears to be incomplete. The tutorial likely continues with testing the system and may include additional collectible types or inventory management features.