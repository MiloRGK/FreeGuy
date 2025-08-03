# Part 12: Refactoring Items

## Overview

In this tutorial, we'll refactor our item system to make it more flexible and expandable. This will allow us to easily create new items like hoes, watering cans, axes, and more without constantly modifying enums and core systems.

## What We're Building

### Current System Problems
- **Rigid Enum System**: Adding new items requires modifying CollectibleType enum
- **Scattered Data**: Item information spread across multiple scripts
- **Hard to Extend**: Each new item type needs code changes in multiple places

### New System Benefits
- **Scriptable Objects**: Data-driven item creation
- **Easy Expansion**: New items created without code changes
- **Centralized Data**: All item info in one place
- **Flexible Architecture**: Separate pickup logic from item data

### System Architecture Changes

**Before:**
```
Collectible Script
├── CollectibleType enum
├── Sprite icon
├── Rigidbody setup
└── Pickup logic
```

**After:**
```
ItemData (ScriptableObject)
├── Item name
├── Icon sprite
└── Future: stats, descriptions, etc.

Item Script
├── ItemData reference
├── Rigidbody setup
└── Item-specific functionality

Collectible Script
└── Pickup logic only
```

## Creating Item Data System

### Step 1: Create ScriptableObjects Folder
1. In **Scripts** folder: Create new folder **"ScriptableObjects"**
2. This keeps data objects organized

### Step 2: Create ItemData ScriptableObject
Create **ItemData.cs** in ScriptableObjects folder:

```csharp
using UnityEngine;

[CreateAssetMenu(fileName = "ItemData", menuName = "ItemData", order = 50)]
public class ItemData : ScriptableObject
{
    [Header("Basic Info")]
    public string itemName = "Item Name";
    public Sprite icon;
    
    // Future expansion: stats, descriptions, crafting recipes, etc.
}
```

### Understanding ScriptableObjects

#### What are ScriptableObjects?
- **Data Containers**: Store data that doesn't need to be in a scene
- **Asset Files**: Saved as .asset files in project
- **Memory Efficient**: Multiple objects can reference same data
- **Inspector Editable**: Modify data without code changes

#### CreateAssetMenu Attribute
```csharp
[CreateAssetMenu(fileName = "ItemData", menuName = "ItemData", order = 50)]
```
- **fileName**: Default name for new assets
- **menuName**: What appears in Create menu
- **order**: Position in Create menu (lower = higher)

## Creating the Item Script

### Step 1: Create Item Script
Create **Item.cs** in Scripts folder:

```csharp
using UnityEngine;

[RequireComponent(typeof(Rigidbody2D))]
public class Item : MonoBehaviour
{
    [Header("Item Data")]
    public ItemData data;
    
    [Header("Physics")]
    [HideInInspector] public Rigidbody2D rb2d;
    
    void Awake()
    {
        rb2d = GetComponent<Rigidbody2D>();
    }
}
```

### Understanding the Changes

#### Data Separation
- **ItemData**: What the item IS (name, icon, stats)
- **Item**: How the item BEHAVES (physics, interactions)
- **Clean Architecture**: Data separate from behavior

#### RequireComponent Attribute
```csharp
[RequireComponent(typeof(Rigidbody2D))]
```
- **Automatic Addition**: Unity adds Rigidbody2D if missing
- **Dependency Management**: Ensures required components exist
- **Error Prevention**: Avoids null reference exceptions

#### HideInInspector
```csharp
[HideInInspector] public Rigidbody2D rb2d;
```
- **Public Access**: Other scripts can access
- **Hidden UI**: Doesn't clutter Inspector
- **Auto-Setup**: Set in Awake(), no manual assignment needed

## Refactoring the Collectible Script

### Step 1: Update Collectible Script
Update **Collectible.cs**:

```csharp
using UnityEngine;

[RequireComponent(typeof(Item))]
public class Collectible : MonoBehaviour
{
    void OnTriggerEnter2D(Collider2D collision)
    {
        Player player = collision.GetComponent<Player>();
        
        if (player != null)
        {
            // Get the Item component from this GameObject
            Item item = GetComponent<Item>();
            
            // Safety check
            if (item != null)
            {
                // Add item to inventory
                player.inventory.Add(item);
                
                // Remove from world
                Destroy(this.gameObject);
            }
        }
    }
}

// Remove the CollectibleType enum - no longer needed
```

### Key Changes Explained

#### Single Responsibility
- **Before**: Collectible handled data, physics, and pickup
- **After**: Collectible only handles pickup logic
- **Cleaner Code**: Each script has one clear purpose

#### Component Requirement
- **RequireComponent(typeof(Item))**: Every collectible must have Item component
- **Safety**: Ensures we can always get Item component
- **Architecture**: Enforces proper component setup

## Updating the Item Manager

### Step 1: Refactor ItemManager
Update **ItemManager.cs**:

```csharp
using System.Collections.Generic;
using UnityEngine;

public class ItemManager : MonoBehaviour
{
    [Header("Item Prefabs")]
    public Item[] items; // Changed from Collectible[] to Item[]
    
    // Changed dictionary to use string keys instead of enum
    private Dictionary<string, Item> nameToItemDict = 
        new Dictionary<string, Item>();
    
    void Awake()
    {
        // Populate dictionary with all items
        foreach (Item item in items)
        {
            AddItem(item);
        }
    }
    
    private void AddItem(Item item)
    {
        // Use item name as key instead of enum type
        if (!nameToItemDict.ContainsKey(item.data.itemName))
        {
            nameToItemDict.Add(item.data.itemName, item);
        }
    }
    
    public Item GetItemByName(string itemName) // Renamed from GetItemByType
    {
        // Return item if found, null if not
        if (nameToItemDict.ContainsKey(itemName))
        {
            return nameToItemDict[itemName];
        }
        return null;
    }
}
```

### Benefits of String-Based System
- **No Enum Maintenance**: Don't need to modify enum for each new item
- **Flexible Naming**: Use descriptive names like "Iron Sword" 
- **Easy Expansion**: Just create new ItemData with unique name
- **User Friendly**: Names are readable in Inspector

## Updating the Inventory System

### Step 1: Update Slot Class
In **Inventory.cs**, update the Slot class:

```csharp
[System.Serializable]
public class Slot
{
    public string itemName = ""; // Changed from CollectibleType type
    public int count;
    public int maxAllowed;
    public Sprite icon;
    
    public Slot()
    {
        itemName = ""; // Changed from CollectibleType.NONE
        count = 0;
        maxAllowed = 99;
    }
    
    public bool CanAddItem()
    {
        return count < maxAllowed;
    }
    
    public void AddItem(Item item) // Changed parameter from CollectibleType to Item
    {
        itemName = item.data.itemName;
        icon = item.data.icon;
        count++;
    }
    
    public void RemoveItem()
    {
        if (count > 0)
        {
            count--;
            if (count == 0)
            {
                icon = null;
                itemName = ""; // Changed from CollectibleType.NONE
            }
        }
    }
}
```

### Step 2: Update Inventory Class
In **Inventory.cs**, update the main class:

```csharp
public void Add(Item item) // Changed parameter from CollectibleType to Item
{
    // Try to add to existing slot of same type
    foreach (Slot slot in slots)
    {
        if (slot.itemName == item.data.itemName && slot.CanAddItem())
        {
            slot.AddItem(item);
            return;
        }
    }
    
    // Add to first empty slot
    foreach (Slot slot in slots)
    {
        if (slot.itemName == "") // Changed from CollectibleType.NONE
        {
            slot.AddItem(item);
            return;
        }
    }
}

public void Remove(int index)
{
    slots[index].RemoveItem();
}
```

## Updating the UI System

### Step 1: Update InventoryUI
In **InventoryUI.cs**:

```csharp
void Refresh()
{
    if (slots.Count == player.inventory.slots.Count)
    {
        for (int i = 0; i < slots.Count; i++)
        {
            if (player.inventory.slots[i].itemName != "") // Changed comparison
            {
                slots[i].SetItem(player.inventory.slots[i]);
            }
            else
            {
                slots[i].SetEmpty();
            }
        }
    }
}

public void Remove(int slotID)
{
    // Get item by name instead of type
    Item itemToDrop = GameManager.instance.itemManager.GetItemByName(
        player.inventory.slots[slotID].itemName);
    
    if (itemToDrop != null)
    {
        player.inventory.Remove(slotID);
        player.DropItem(itemToDrop);
        Refresh();
    }
}
```

## Updating the Player System

### Step 1: Update Player DropItem Function
In **Player.cs**:

```csharp
public void DropItem(Item itemPrefab) // Changed parameter from Collectible to Item
{
    Vector2 spawnLocation = transform.position;
    Vector2 spawnOffset = Random.insideUnitCircle * 1.25f;
    spawnOffset.Normalize();
    
    // Changed return type
    Item droppedItem = Instantiate(itemPrefab, 
        spawnLocation + spawnOffset, 
        Quaternion.identity);
    
    droppedItem.rb2d.AddForce(spawnOffset * 0.2f, ForceMode2D.Impulse);
}
```

## Creating Item Data Assets

### Step 1: Create Items Folder
1. In **Assets** folder: Create new folder **"Items"**
2. This will store all our ItemData assets

### Step 2: Create Carrot Seeds ItemData
1. **Right-click** in Items folder
2. **Create** → **ItemData** (should appear at top of menu)
3. **Name**: "Carrot_Seeds"
4. **Configure in Inspector**:
   - **Item Name**: "Carrot Seeds"
   - **Icon**: Drag carrot seeds sprite from Sprites folder

### Why Scriptable Object Assets?
- **Reusable**: Multiple prefabs can reference same data
- **Editable**: Modify without touching code
- **Organized**: All item data in one place
- **Version Control Friendly**: Text-based asset files

## Setting Up the Prefabs

### Step 1: Update Collectible Prefab
1. **Open Prefabs folder**
2. **Select Collectible prefab**
3. **Item Script**: Should be automatically added (due to RequireComponent)
4. **Set Item Data**: 
   - Click circle icon next to Data field
   - Select "Carrot_Seeds" from popup
5. **Save prefab**

### Step 2: Update Item Manager References
1. **Select Game Manager** in Hierarchy
2. **Item Manager component**:
   - **Items array**: Drag Collectible prefab into array
   - This replaces the old Collectible Items array

## Testing the Refactored System

### Step 1: Functionality Test
1. **Hit Play**
2. **Test movement**: Camera should follow player
3. **Test pickup**: Walk into carrot seeds - should disappear
4. **Test inventory**: Open inventory (Tab) - should show carrot seeds with correct icon
5. **Test dropping**: Click X button - item should drop back into world
6. **Test plowing**: Walk to interactable area, press Space - ground should change

### Step 2: Console Check
- **No errors**: Console should be clean
- **If errors**: Double-click to go to problematic line
- **Common issues**: Missing references, incorrect component types

## Benefits of the Refactored System

### For Developers
1. **Easy Item Creation**: Just create ItemData asset, no code changes
2. **Clean Architecture**: Clear separation of concerns
3. **Maintainable**: Changes in one place don't break everything
4. **Extensible**: Easy to add new item properties later

### For Designers
1. **Data-Driven**: Create items without programmer help
2. **Visual Editor**: All item properties in Inspector
3. **Quick Iteration**: Modify items and test immediately
4. **Asset Organization**: Items clearly organized in folders

### System Flexibility
```csharp
// Future expansion is easy:
public class ItemData : ScriptableObject
{
    public string itemName;
    public Sprite icon;
    
    // Easy to add later:
    public int durability;
    public ItemType type;
    public string description;
    public int value;
    public AudioClip useSound;
    // etc...
}
```

## Common Refactoring Issues

### Missing References
- **Prefab Issues**: ItemData not assigned to Item component
- **Manager Issues**: Items array not populated
- **Solution**: Check all Inspector references

### Type Mismatches
- **Old enum references**: Change to string comparisons
- **Parameter types**: Update function signatures
- **Return types**: Match new Item/ItemData types

### Component Dependencies
- **RequireComponent**: Ensures components exist
- **GetComponent**: May return null if component missing
- **Solution**: Always null-check when using GetComponent

## Key Programming Concepts

### ScriptableObjects
- **Data Assets**: Store data outside of scenes
- **Memory Efficient**: Reference same data multiple times
- **Editor Integration**: Built-in Inspector support

### Component Architecture
- **Single Responsibility**: Each component has one job
- **Composition**: Combine components for complex behavior
- **Dependency Injection**: Components reference what they need

### String vs Enum Trade-offs
**Enums:**
- Type-safe, compile-time checking
- Performance benefits
- Limited to predefined values

**Strings:**
- Flexible, easy to expand
- Runtime errors if misspelled
- More memory usage

For this item system, strings provide better flexibility for expansion.

## Next Steps

With this refactored system, we can now easily:
- Create new ItemData assets for different items
- Add new properties to ItemData without breaking existing items
- Implement tool-specific functionality (hoes, watering cans, etc.)
- Create complex item systems (weapons, armor, consumables)

In the next video, we'll create a hoe item and require it to be equipped for plowing!

---

*This is Part 12 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*