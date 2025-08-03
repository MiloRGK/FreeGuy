# Part 8: Starting the Inventory

## Inventory System Overview

### How the System Works
Let's walk through the complete flow using a seed pack example:

1. **Player picks up seed pack** by walking over it
2. **Seed pack tells inventory** it was picked up and needs to be added
3. **Inventory checks** if we already have this item type
4. **If item exists**:
   - Check if current slot can hold more items
   - If yes: Add to existing slot and exit
   - If slot is full: Continue to step 5
5. **If item doesn't exist or slot is full**:
   - Find first available empty slot
   - Add item to that slot

This system allows for efficient item stacking and inventory management.

## Creating the Inventory Structure

### Step 1: Create Inventory Script
1. In **Scripts** folder: Create new **C# Script** called **"Inventory"**
2. Double-click to open
3. **Remove MonoBehaviour inheritance**:
   ```csharp
   public class Inventory  // Remove ": MonoBehaviour"
   ```
4. **Delete Start() and Update()** functions
   - These only work with MonoBehaviour
   - Our inventory will live on the player, not as a separate GameObject

### Why Remove MonoBehaviour?
- **Regular MonoBehaviour**: Attached to GameObjects in scene
- **Pure C# Class**: Exists only in code, perfect for data structures
- **Inventory Purpose**: Store data, not exist as scene object

## Creating the Slot System

### Step 1: Create Slot Class
Inside your Inventory class, add:

```csharp
[System.Serializable]
public class Slot
{
    public CollectibleType type;
    public int count;
    public int maxAllowed;
    
    // Constructor to set default values
    public Slot()
    {
        type = CollectibleType.NONE;
        count = 0;
        maxAllowed = 99;
    }
}
```

### What Each Variable Does
- **type**: What kind of item is in this slot
- **count**: How many of that item we have
- **maxAllowed**: Maximum items this slot can hold

## Creating Item Type System

### Step 1: Add Enum to Collectible Script
In your **Collectible.cs** script, add this **outside** the class definition:

```csharp
public enum CollectibleType
{
    NONE,
    CARROT_SEEDS
}
```

### Understanding Enums
- **Definition**: Set of named constants with numeric values
- **Default Values**: NONE = 0, CARROT_SEEDS = 1, etc.
- **Benefits**: Easy to read, type-safe, expandable
- **Usage**: Better than using strings or magic numbers

### Step 2: Add Type to Collectible
Inside the **Collectible** class, add:

```csharp
public CollectibleType type;
```

This lets each collectible specify what type of item it represents.

## Setting Up the Inventory List

### Step 1: Create Slots List
In your **Inventory** class:

```csharp
[System.Serializable]
public class Inventory
{
    public List<Slot> slots = new List<Slot>();
    
    // Constructor to initialize inventory
    public Inventory(int numSlots)
    {
        for (int i = 0; i < numSlots; i++)
        {
            slots.Add(new Slot());
        }
    }
}
```

### Understanding Constructors
- **Purpose**: Function called when object is created
- **Parameters**: Allow customization during creation
- **Our Use**: Set up inventory with specified number of slots

## Adding Items to Inventory

### Step 1: Create Add Function
Add this to your **Inventory** class:

```csharp
public void Add(CollectibleType type)
{
    // First, try to add to existing slot of same type
    foreach (Slot slot in slots)
    {
        if (slot.type == type && slot.CanAddItem())
        {
            slot.AddItem(type);
            return; // Exit early - item added successfully
        }
    }
    
    // If no existing slot found, add to first empty slot
    foreach (Slot slot in slots)
    {
        if (slot.type == CollectibleType.NONE)
        {
            slot.AddItem(type);
            return; // Exit early - item added successfully
        }
    }
}
```

### Logic Breakdown
1. **First Loop**: Look for existing items of same type
2. **Check Capacity**: Can this slot hold more items?
3. **Add & Exit**: If successful, we're done
4. **Second Loop**: Find first empty slot
5. **Add to Empty**: Place item in available space

## Creating Slot Functions

### Step 1: Add Helper Functions to Slot Class

```csharp
public bool CanAddItem()
{
    return count < maxAllowed;
}

public void AddItem(CollectibleType itemType)
{
    type = itemType;
    count++;
}
```

### Function Purposes
- **CanAddItem()**: Check if slot has room for more items
- **AddItem()**: Actually add the item and increment count

## Making Classes Serializable

### Why Serializable?
- **Unity Inspector**: Lets us see inventory data in Inspector
- **Save/Load**: Enables saving inventory to file later
- **Debugging**: Visual confirmation system is working

### Step 1: Add Serializable Attributes
```csharp
[System.Serializable]
public class Inventory
{
    // ... inventory code
}

[System.Serializable]
public class Slot
{
    // ... slot code
}
```

## Integrating with Player

### Step 1: Update Player Script
Replace the old carrot seeds system:

```csharp
using UnityEngine;

public class Player : MonoBehaviour
{
    // Remove: public int numCarrotSeeds = 0;
    public Inventory inventory;
    
    void Awake()
    {
        // Create inventory with 21 slots
        inventory = new Inventory(21);
    }
}
```

### Why Use Awake()?
- **Awake()**: Called before Start(), guaranteed to run first
- **Initialization**: Perfect for setting up essential components
- **Start()**: Can safely assume Awake() has run

## Updating the Collectible System

### Step 1: Fix Collectible Script
Replace the old player modification:

```csharp
void OnTriggerEnter2D(Collider2D collision)
{
    Player player = collision.GetComponent<Player>();
    
    if (player != null)
    {
        // Old: player.numCarrotSeeds++;
        // New: Add to inventory system
        player.inventory.Add(type);
        
        Destroy(this.gameObject);
    }
}
```

## Setting Up Collectible Types

### Step 1: Configure Collectible in Scene
1. Select your collectible in the scene
2. In Inspector, find **Collectible** component
3. Set **Type** dropdown to **"Carrot Seeds"**
4. Save the scene

## Testing the System

### Step 1: Test Inventory Functionality
1. Click **Play**
2. Walk into the collectible
3. Collectible should disappear (same as before)
4. **New**: Select Player in Hierarchy
5. **Expand Inventory** in Inspector
6. **Expand Slots** to see all slots
7. **Expand first slot** - should show:
   - Type: Carrot Seeds
   - Count: 1
   - Max Allowed: 99

## Creating Collectible Prefabs

### Step 1: Make Prefab for Reuse
1. Open **Prefabs** folder in Project view
2. **Drag collectible** from Scene into Prefabs folder
3. This creates a **prefab** (reusable template)
4. **Benefits**:
   - Easy to create multiple collectibles
   - Update all instances by modifying prefab
   - Consistent setup across all collectibles

### Understanding Prefabs
- **Definition**: Template GameObjects that can be instantiated
- **Modifications**: Changes to prefab affect all instances
- **Efficiency**: Faster than setting up each collectible individually

## Complete Code Reference

### Inventory.cs
```csharp
using System.Collections.Generic;
using UnityEngine;

[System.Serializable]
public class Inventory
{
    public List<Slot> slots = new List<Slot>();
    
    public Inventory(int numSlots)
    {
        for (int i = 0; i < numSlots; i++)
        {
            slots.Add(new Slot());
        }
    }
    
    public void Add(CollectibleType type)
    {
        // Try to add to existing slot
        foreach (Slot slot in slots)
        {
            if (slot.type == type && slot.CanAddItem())
            {
                slot.AddItem(type);
                return;
            }
        }
        
        // Add to first empty slot
        foreach (Slot slot in slots)
        {
            if (slot.type == CollectibleType.NONE)
            {
                slot.AddItem(type);
                return;
            }
        }
    }
}

[System.Serializable]
public class Slot
{
    public CollectibleType type;
    public int count;
    public int maxAllowed;
    
    public Slot()
    {
        type = CollectibleType.NONE;
        count = 0;
        maxAllowed = 99;
    }
    
    public bool CanAddItem()
    {
        return count < maxAllowed;
    }
    
    public void AddItem(CollectibleType itemType)
    {
        type = itemType;
        count++;
    }
}
```

### Updated Player.cs
```csharp
using UnityEngine;

public class Player : MonoBehaviour
{
    public Inventory inventory;
    
    void Awake()
    {
        inventory = new Inventory(21);
    }
}
```

### Updated Collectible.cs
```csharp
using UnityEngine;

public class Collectible : MonoBehaviour
{
    public CollectibleType type;
    
    void OnTriggerEnter2D(Collider2D collision)
    {
        Player player = collision.GetComponent<Player>();
        
        if (player != null)
        {
            player.inventory.Add(type);
            Destroy(this.gameObject);
        }
    }
}

public enum CollectibleType
{
    NONE,
    CARROT_SEEDS
}
```

## Key Concepts Summary

1. **Data Structures**: Using pure C# classes for data management
2. **Enums**: Type-safe way to define item categories  
3. **Constructors**: Initialize objects with default values
4. **Serialization**: Make data visible in Unity Inspector
5. **Early Exit**: Using return statements for efficient logic flow
6. **Prefabs**: Reusable GameObject templates

## Next Steps

In the next video, we'll create the inventory UI and add functionality to remove items from the inventory!

---

*This is Part 8 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*