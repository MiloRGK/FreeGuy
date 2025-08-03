# Part 10: Dropping Items

## Overview

In this tutorial, we'll complete our inventory system by allowing players to drop items back into the world. This involves UI interaction, inventory management, and spawning items with physics effects.

## How Item Dropping Should Work

### The Complete Flow
1. **Player has items** in inventory (e.g., 4 carrot seed packs)
2. **Player opens inventory** to see collected items
3. **Player clicks remove button** on a slot
4. **Remove button calls function** on InventoryUI script
5. **InventoryUI tells inventory** to remove item from specific slot
6. **Inventory removes one item** from the slot
7. **UI refreshes** to update quantity and icon if needed
8. **Item spawns back into world** near player with drop effect

This creates a complete pickup/drop cycle for inventory management.

## Important Update: Function Renaming

### Step 1: Rename Setup to Refresh
In your **InventoryUI.cs** script:

1. Find the `Setup()` function
2. **Click on function name**
3. **Press Ctrl+R twice** (Cmd+R on Mac)
4. **Rename to**: `Refresh`
5. This automatically updates all references

### Why This Change?
- **Better naming**: "Refresh" more accurately describes updating the UI
- **Consistency**: Matches the function's actual purpose

## Creating the Remove System

### Step 1: Add Remove Function to Inventory
In **Inventory.cs**, add this after the `Add` function:

```csharp
public void Remove(int index)
{
    // Remove item from specific slot by index
    slots[index].RemoveItem();
}
```

### Why Use Index?
- **Slot Identification**: Each slot has a position in the list (0, 1, 2, etc.)
- **Precise Removal**: Ensures we remove from correct slot
- **Simple Implementation**: Integer index is easy to pass around

### Step 2: Add RemoveItem Function to Slot Class
In **Inventory.cs**, add this to the Slot class:

```csharp
public void RemoveItem()
{
    // Only remove if there's something to remove
    if (count > 0)
    {
        count--; // Remove one item
        
        // Check if slot is now empty
        if (count == 0)
        {
            // Clear the slot completely
            icon = null;
            type = CollectibleType.NONE;
        }
    }
}
```

### Logic Explanation
1. **Safety Check**: Only remove if count > 0
2. **Decrement Count**: Reduce by one item
3. **Empty Check**: If count reaches 0, clear slot data
4. **Clean State**: Reset icon and type for empty slots

## Creating UI Remove Function

### Step 1: Add Remove Function to InventoryUI
In **InventoryUI.cs**, add after the `Refresh` function:

```csharp
public void Remove(int slotID)
{
    // Remove item from inventory
    player.inventory.Remove(slotID);
    
    // Update UI to reflect changes
    Refresh();
}
```

### Function Flow
1. **Call inventory remove** with specific slot ID
2. **Refresh UI** to show updated quantities/icons
3. **Public access** allows UI buttons to call this function

## Setting Up Remove Buttons

### Step 1: Edit Slot Prefab
1. Navigate to **Prefabs** folder
2. **Double-click Slot prefab** to open Prefab Editor
3. **Right-click Slot** → **UI** → **Button - TextMeshPro**
4. **Configure button**:
   - **Size**: 20 x 20 pixels
   - **Position**: Top-right corner of slot
   - **Anchor**: Top-right (hold Alt/Option while clicking anchor)
   - **Text**: "X"
   - **Auto Size**: Enabled

### Step 2: Setup Button Event (Partial)
1. In **Button** component, find **On Click** section
2. **Click +** to add event
3. **Save and exit** Prefab Editor

*Note: We'll complete the event setup in the scene*

### Step 3: Complete Button Setup in Scene
1. **Delete all slots** except the first one in Hierarchy
2. **Select first slot's Remove button**
3. **Drag Inventory GameObject** into On Click slot
4. **Select dropdown**: InventoryUI → Remove
5. **Leave Slot ID as 0** for first slot

### Step 4: Create All Slots with Events
1. **Duplicate first slot** to fill inventory (20+ slots)
2. **For each subsequent slot**:
   - Select the **Remove button**
   - **Set Slot ID** to slot number (1, 2, 3, etc.)
   - **Example**: 2nd slot = ID 1, 3rd slot = ID 2, etc.

### Step 5: Reconnect Slots List
Since we deleted and recreated slots:
1. **Select Inventory GameObject**
2. **Clear Slots list** (set size to 0)
3. **Lock Inspector**
4. **Select all slot GameObjects**
5. **Drag into Slots list**
6. **Unlock Inspector**

## Creating Item Management System

### The Problem
When we pick up items, we store their data but **destroy the prefab**. To drop items, we need to **recreate the prefab** from the stored data.

### Solution: Item Manager with Dictionary

### Step 1: Create ItemManager Script
Create **ItemManager.cs** in Scripts folder:

```csharp
using System.Collections.Generic;
using UnityEngine;

public class ItemManager : MonoBehaviour
{
    [Header("Collectible Prefabs")]
    public Collectible[] collectibleItems;
    
    // Dictionary to map types to prefabs
    private Dictionary<CollectibleType, Collectible> collectibleItemDict = 
        new Dictionary<CollectibleType, Collectible>();
    
    void Awake()
    {
        // Populate dictionary with all prefabs
        foreach (Collectible item in collectibleItems)
        {
            AddItem(item);
        }
    }
    
    private void AddItem(Collectible item)
    {
        // Only add if not already in dictionary
        if (!collectibleItemDict.ContainsKey(item.type))
        {
            collectibleItemDict.Add(item.type, item);
        }
    }
    
    public Collectible GetItemByType(CollectibleType type)
    {
        // Return prefab if found, null if not
        if (collectibleItemDict.ContainsKey(type))
        {
            return collectibleItemDict[type];
        }
        return null;
    }
}
```

### Understanding Dictionaries
- **Key-Value Pairs**: Associates one data type with another
- **Fast Lookup**: Instantly find prefab by CollectibleType
- **Example**: CollectibleType.CARROT_SEEDS → CarrotSeed prefab

## Creating Game Manager with Singleton Pattern

### Why Singleton?
- **Single Instance**: Only one GameManager exists at a time
- **Global Access**: Easy access from anywhere in code
- **Persistent**: Survives scene changes
- **Prevents Conflicts**: Avoids multiple managers interfering

### Step 1: Create GameManager
1. In Hierarchy: **Create Empty** → Name: **"Game Manager"**
2. **Set Transform** to (0, 0, 0)

### Step 2: Create GameManager Script
Create **GameManager.cs**:

```csharp
using UnityEngine;

public class GameManager : MonoBehaviour
{
    [Header("Singleton")]
    public static GameManager instance;
    
    [Header("Managers")]
    public ItemManager itemManager;
    
    void Awake()
    {
        // Singleton pattern implementation
        if (instance != null && instance != this)
        {
            // Another instance exists - destroy this one
            Destroy(this.gameObject);
        }
        else
        {
            // This is the first/only instance
            instance = this;
        }
        
        // Keep this object between scenes
        DontDestroyOnLoad(this.gameObject);
        
        // Get ItemManager component
        itemManager = GetComponent<ItemManager>();
    }
}
```

### Step 3: Setup in Unity
1. **Select Game Manager** GameObject
2. **Add Component** → **ItemManager** script
3. **Drag Collectible prefab** into Collectible Items array

## Implementing Item Dropping

### Step 1: Create Drop Function in Player
In **Player.cs**, add after `Awake()`:

```csharp
public void DropItem(Collectible itemPrefab)
{
    // Calculate spawn position near player
    Vector2 spawnLocation = transform.position;
    
    // Create random offset so item doesn't spawn inside player
    Vector2 spawnOffset = Random.insideUnitCircle * 1.25f;
    spawnOffset.Normalize();
    
    // Spawn the item in world
    Collectible droppedItem = Instantiate(itemPrefab, 
        spawnLocation + spawnOffset, 
        Quaternion.identity);
    
    // Add physics push effect
    droppedItem.rb2d.AddForce(spawnOffset * 0.2f, ForceMode2D.Impulse);
}
```

### Code Breakdown
- **spawnLocation**: Player's current position
- **spawnOffset**: Random direction away from player
- **Normalize**: Ensures consistent distance regardless of direction
- **Instantiate**: Creates new collectible in world
- **AddForce**: Gives item a "push" effect when dropped

## Adding Physics to Collectibles

### Step 1: Update Collectible Prefab
1. **Select Collectible prefab**
2. **Add Component** → **Rigidbody2D**
3. **Configure Rigidbody**:
   - **Gravity Scale**: 0 (prevents falling)
   - **Constraints**: Freeze Rotation Z
   - **Mass**: 2 (heavier feel)
   - **Linear Drag**: 0.75 (slows down naturally)

### Step 2: Add Rigidbody Reference to Collectible
In **Collectible.cs**, add:

```csharp
[Header("Physics")]
public Rigidbody2D rb2d;

void Awake()
{
    rb2d = GetComponent<Rigidbody2D>();
}
```

## Connecting the Complete System

### Step 1: Update InventoryUI Remove Function
In **InventoryUI.cs**, update the `Remove` function:

```csharp
public void Remove(int slotID)
{
    // Get the item prefab we need to drop
    Collectible itemToDrop = GameManager.instance.itemManager.GetItemByType(
        player.inventory.slots[slotID].type);
    
    // Only proceed if we found a valid item
    if (itemToDrop != null)
    {
        // Remove from inventory
        player.inventory.Remove(slotID);
        
        // Drop item into world
        player.DropItem(itemToDrop);
        
        // Update UI
        Refresh();
    }
}
```

### System Flow
1. **Get item type** from inventory slot
2. **Look up prefab** using ItemManager
3. **Remove from inventory** data
4. **Drop physical item** into world
5. **Refresh UI** to show changes

## Testing the Complete System

### Step 1: Basic Functionality Test
1. **Hit Play**
2. **Collect some items**
3. **Open inventory** (Tab key)
4. **Click X button** on a slot
5. **Verify**:
   - Item disappears from inventory
   - Item appears in world near player
   - Item has physics motion when dropped

### Step 2: Edge Cases Test
- **Drop all items** from a slot → Slot should become empty
- **Drop from different slots** → Correct items appear
- **Drop near walls** → Items shouldn't get stuck

## Physics Tuning

### Common Adjustments

**Too Slippery:**
- Increase **Linear Drag** (try 1.0 or higher)
- Increase **Mass** for heavier feel

**Not Enough Push:**
- Increase force multiplier in `DropItem` (try 0.5f instead of 0.2f)
- Adjust **spawnOffset** multiplier (try 1.5f instead of 1.25f)

**Items Spawn Inside Player:**
- Increase **spawnOffset** multiplier
- Check player **Collider** size vs offset distance

## Complete Code Summary

### Updated InventoryUI.cs
```csharp
public void Remove(int slotID)
{
    Collectible itemToDrop = GameManager.instance.itemManager.GetItemByType(
        player.inventory.slots[slotID].type);
    
    if (itemToDrop != null)
    {
        player.inventory.Remove(slotID);
        player.DropItem(itemToDrop);
        Refresh();
    }
}
```

### Updated Inventory.cs
```csharp
public void Remove(int index)
{
    slots[index].RemoveItem();
}

// In Slot class:
public void RemoveItem()
{
    if (count > 0)
    {
        count--;
        if (count == 0)
        {
            icon = null;
            type = CollectibleType.NONE;
        }
    }
}
```

### Updated Player.cs
```csharp
public void DropItem(Collectible itemPrefab)
{
    Vector2 spawnLocation = transform.position;
    Vector2 spawnOffset = Random.insideUnitCircle * 1.25f;
    spawnOffset.Normalize();
    
    Collectible droppedItem = Instantiate(itemPrefab, 
        spawnLocation + spawnOffset, Quaternion.identity);
    
    droppedItem.rb2d.AddForce(spawnOffset * 0.2f, ForceMode2D.Impulse);
}
```

## Key Concepts Learned

### Advanced Programming Patterns
1. **Singleton Pattern**: Ensures single instance of important classes
2. **Dictionary Mapping**: Fast lookup of related data
3. **Event-Driven UI**: Buttons trigger specific functions
4. **Physics Integration**: Adding realistic movement to dropped items

### Unity-Specific Features
1. **Prefab Editor**: Modifying prefabs affects all instances
2. **DontDestroyOnLoad**: Keeping objects between scenes
3. **Force Modes**: Different ways to apply physics forces
4. **Random.insideUnitCircle**: Generating random positions

### System Architecture
1. **Separation of Concerns**: UI, Data, and Physics handled separately
2. **Manager Classes**: Centralized control of game systems
3. **Component References**: Objects communicate through script references

## Troubleshooting

### Items Not Dropping
- Check GameManager has ItemManager component
- Verify Collectible prefab is in ItemManager array
- Ensure Remove buttons have correct Slot IDs

### Physics Issues  
- Verify Collectible has Rigidbody2D
- Check Gravity Scale is 0
- Ensure rb2d reference is set in Awake()

### UI Problems
- Confirm all slots have Remove buttons
- Check Slot IDs match array indices (0, 1, 2, etc.)
- Verify InventoryUI script is on Inventory GameObject

## Next Steps

Congratulations! You now have a complete inventory system with pickup, storage, display, and dropping functionality. This system can be extended with:

- Multiple item types
- Item stacking limits
- Drag-and-drop functionality
- Item tooltips and descriptions
- Save/load inventory state

---

*This is Part 10 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*