# Part 16: Moving Items with Drag & Drop

## Overview

In this tutorial, we'll complete the drag-and-drop system by allowing players to move items between inventory slots and between the inventory and toolbar. We'll create a comprehensive inventory management system with multiple inventories and a UI manager.

## Setting Up the Toolbar Backend

### Step 1: Add Toolbar Inventory to Player
The toolbar is essentially another inventory with fewer slots. In **Player.cs**:

```csharp
[Header("Inventories")]
public Inventory inventory;
public Inventory toolbar; // Add toolbar inventory

void Awake()
{
    // Create both inventories
    inventory = new Inventory(27);
    toolbar = new Inventory(9); // 9 toolbar slots
}
```

### Why Treat Toolbar as Inventory?
- **Consistent System**: Same data structure and functions
- **Easy Management**: Reuse existing inventory logic
- **Flexible Design**: Easy to add more inventories later

### Step 2: Setup Toolbar UI
1. **Select Toolbar GameObject** in Hierarchy
2. **Add Component** → **InventoryUI** script
3. **Drag Player** into Player field
4. **Lock Inspector**
5. **Select all toolbar slots**
6. **Drag into Slots list**
7. **Unlock Inspector**

### Step 3: Refresh UI on Start
In **InventoryUI.cs**, add:

```csharp
void Start()
{
    SetupSlots();
    Refresh();
}

void Refresh()
{
    // Existing inventory refresh logic
    if (slots.Count == player.inventory.slots.Count)
    {
        // ... existing code
    }
    // Add toolbar refresh logic
    else if (slots.Count == player.toolbar.slots.Count)
    {
        for (int i = 0; i < slots.Count; i++)
        {
            if (player.toolbar.slots[i].itemName != "")
            {
                slots[i].SetItem(player.toolbar.slots[i]);
            }
            else
            {
                slots[i].SetEmpty();
            }
        }
    }
}
```

### Step 4: Fix Toggle Function
Add null check to prevent errors on toolbar:

```csharp
void ToggleInventory()
{
    // Only execute if inventory panel exists (not on toolbar)
    if (inventoryPanel != null)
    {
        if (inventoryPanel.activeSelf == false)
        {
            inventoryPanel.SetActive(true);
            Refresh();
        }
        else
        {
            inventoryPanel.SetActive(false);
        }
    }
}
```

## Implementing Slot Movement

### Step 1: Add Slot Movement Function to Inventory
In **Inventory.cs**, add:

```csharp
public void MoveSlot(int fromIndex, int toIndex)
{
    // Get slots we're working with
    Slot fromSlot = slots[fromIndex];
    Slot toSlot = slots[toIndex];
    
    // Check if we can move the item
    if (toSlot.IsEmpty || toSlot.CanAddItem(fromSlot.itemName))
    {
        // Add item to destination slot
        toSlot.AddItem(fromSlot.itemName, fromSlot.icon, fromSlot.maxAllowed);
        
        // Remove item from source slot
        fromSlot.RemoveItem();
    }
}
```

### Step 2: Add IsEmpty Property to Slot
In the **Slot** class within **Inventory.cs**:

```csharp
[System.Serializable]
public class Slot
{
    public string itemName = "";
    public int count;
    public int maxAllowed;
    public Sprite icon;
    
    // Add IsEmpty property
    public bool IsEmpty
    {
        get { return itemName == "" && count == 0; }
    }
    
    // ... existing constructor and methods
}
```

### Step 3: Update CanAddItem Function
```csharp
public bool CanAddItem(string itemName)
{
    return this.itemName == itemName && count < maxAllowed;
}
```

### Step 4: Overload AddItem Function
```csharp
// Original AddItem function
public void AddItem(Item item)
{
    itemName = item.data.itemName;
    icon = item.data.icon;
    count++;
}

// Overloaded AddItem for slot-to-slot movement
public void AddItem(string itemName, Sprite icon, int maxAllowed)
{
    this.itemName = itemName;
    this.icon = icon;
    this.maxAllowed = maxAllowed;
    count++;
}
```

## Creating the Inventory Manager

### Why Create an Inventory Manager?
- **Multiple Inventories**: Player has main inventory + toolbar
- **Extensibility**: Easy to add crafting tables, chests, etc.
- **Centralized Management**: Single point for inventory operations
- **Clean Architecture**: Separates inventory logic from player logic

### Step 1: Create InventoryManager Script
Create **InventoryManager.cs** in Scripts folder:

```csharp
using System.Collections.Generic;
using UnityEngine;

public class InventoryManager : MonoBehaviour
{
    [Header("Inventory Configuration")]
    public int backpackSlotsCount = 27;
    public int toolbarSlotsCount = 9;
    
    [Header("Inventories")]
    public Inventory backpack;
    public Inventory toolbar;
    
    // Dictionary for easy access by name
    private Dictionary<string, Inventory> inventoryByName = 
        new Dictionary<string, Inventory>();
    
    void Awake()
    {
        // Create inventories
        backpack = new Inventory(backpackSlotsCount);
        toolbar = new Inventory(toolbarSlotsCount);
        
        // Add to dictionary for easy access
        inventoryByName.Add("backpack", backpack);
        inventoryByName.Add("toolbar", toolbar);
    }
    
    public Inventory GetInventoryByName(string inventoryName)
    {
        if (inventoryByName.ContainsKey(inventoryName))
        {
            return inventoryByName[inventoryName];
        }
        return null;
    }
    
    public void Add(string inventoryName, Item item)
    {
        Inventory inventory = GetInventoryByName(inventoryName);
        if (inventory != null)
        {
            inventory.Add(item);
        }
    }
}
```

### Step 2: Update Player Script
In **Player.cs**:

```csharp
[Header("Inventory System")]
public InventoryManager inventoryManager;

void Awake()
{
    // Get inventory manager component
    inventoryManager = GetComponent<InventoryManager>();
}
```

### Step 3: Add InventoryManager to Player
1. **Select Player** in Hierarchy
2. **Add Component** → **InventoryManager**
3. **Set slot counts** in Inspector (27 for backpack, 9 for toolbar)

## Updating InventoryUI System

### Step 1: Update InventoryUI to Use Manager
In **InventoryUI.cs**:

```csharp
[Header("Inventory Reference")]
public string inventoryName; // "backpack" or "toolbar"

private Inventory inventory;

void Start()
{
    // Get correct inventory from manager
    inventory = GameManager.instance.player.inventoryManager.GetInventoryByName(inventoryName);
    
    SetupSlots();
    Refresh();
}

void Refresh()
{
    if (slots.Count == inventory.slots.Count)
    {
        for (int i = 0; i < slots.Count; i++)
        {
            if (inventory.slots[i].itemName != "")
            {
                slots[i].SetItem(inventory.slots[i]);
            }
            else
            {
                slots[i].SetEmpty();
            }
        }
    }
}
```

### Step 2: Add Player Reference to GameManager
In **GameManager.cs**:

```csharp
[Header("Game References")]
public Player player;

void Awake()
{
    // ... existing singleton code ...
    
    player = FindObjectOfType<Player>();
}
```

### Step 3: Update SlotUI with Inventory Reference
In **SlotUI.cs**:

```csharp
[Header("Slot Management")]
public int slotID;
public Inventory inventory; // Reference to which inventory this slot belongs to
```

### Step 4: Auto-Setup Slot IDs
In **InventoryUI.cs**:

```csharp
private void SetupSlots()
{
    int counter = 0;
    foreach (SlotUI slot in slots)
    {
        slot.slotID = counter;
        slot.inventory = inventory; // Give slot reference to its inventory
        counter++;
    }
}
```

## Implementing Cross-Inventory Movement

### Step 1: Update MoveSlot for Cross-Inventory
In **Inventory.cs**:

```csharp
public void MoveSlot(int fromIndex, int toIndex, Inventory toInventory)
{
    Slot fromSlot = slots[fromIndex];
    Slot toSlot = toInventory.slots[toIndex];
    
    if (toSlot.IsEmpty || toSlot.CanAddItem(fromSlot.itemName))
    {
        toSlot.AddItem(fromSlot.itemName, fromSlot.icon, fromSlot.maxAllowed);
        fromSlot.RemoveItem();
    }
}
```

### Step 2: Update SlotDrop Function
In **InventoryUI.cs**:

```csharp
public void SlotDrop(SlotUI slot)
{
    if (draggedSlot != null)
    {
        // Move from dragged slot's inventory to dropped slot's inventory
        draggedSlot.inventory.MoveSlot(
            draggedSlot.slotID, 
            slot.slotID, 
            slot.inventory
        );
        
        Refresh();
    }
}
```

## Creating UI Manager for Cross-UI Communication

### The Problem
When dragging from inventory to toolbar:
- **BeginDrag** fires on inventory UI script
- **SlotDrop** fires on toolbar UI script
- **Different script instances** = draggedSlot reference is null

### The Solution: UI Manager
Create **UIManager.cs**:

```csharp
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class UIManager : MonoBehaviour
{
    [Header("UI References")]
    public List<InventoryUI> inventoryUIs = new List<InventoryUI>();
    public GameObject inventoryPanel;
    
    [Header("Drag & Drop")]
    public static SlotUI draggedSlot;
    public static Image draggedIcon;
    public static bool dragSingle = false;
    
    private Dictionary<string, InventoryUI> inventoryUIByName = 
        new Dictionary<string, InventoryUI>();
    
    void Awake()
    {
        Initialize();
    }
    
    void Update()
    {
        // Handle input
        if (Input.GetKey(KeyCode.LeftShift))
        {
            dragSingle = true;
        }
        else
        {
            dragSingle = false;
        }
        
        if (Input.GetKeyDown(KeyCode.Tab))
        {
            ToggleInventory();
        }
    }
    
    private void Initialize()
    {
        foreach (InventoryUI ui in inventoryUIs)
        {
            if (!inventoryUIByName.ContainsKey(ui.inventoryName))
            {
                inventoryUIByName.Add(ui.inventoryName, ui);
            }
        }
    }
    
    public InventoryUI GetInventoryUI(string inventoryName)
    {
        if (inventoryUIByName.ContainsKey(inventoryName))
        {
            return inventoryUIByName[inventoryName];
        }
        return null;
    }
    
    public void ToggleInventory()
    {
        if (inventoryPanel.activeSelf == false)
        {
            inventoryPanel.SetActive(true);
            RefreshInventoryUI("backpack");
        }
        else
        {
            inventoryPanel.SetActive(false);
        }
    }
    
    public void RefreshInventoryUI(string inventoryName)
    {
        InventoryUI ui = GetInventoryUI(inventoryName);
        if (ui != null)
        {
            ui.Refresh();
        }
    }
    
    public void RefreshAll()
    {
        foreach (var kvp in inventoryUIByName)
        {
            kvp.Value.Refresh();
        }
    }
}
```

### Step 2: Update InventoryUI to Use UIManager
In **InventoryUI.cs**:

```csharp
public void SlotBeginDrag(SlotUI slot)
{
    // Use static references in UIManager
    UIManager.draggedSlot = slot;
    
    UIManager.draggedIcon = Instantiate(slot.iconImage, canvas.transform);
    UIManager.draggedIcon.raycastTarget = false;
    UIManager.draggedIcon.GetComponent<RectTransform>().sizeDelta = new Vector2(50, 50);
    
    MoveToMousePosition(UIManager.draggedIcon.gameObject);
}

public void SlotDrag(SlotUI slot)
{
    if (UIManager.draggedIcon != null)
    {
        MoveToMousePosition(UIManager.draggedIcon.gameObject);
    }
}

public void SlotEndDrag(SlotUI slot)
{
    if (UIManager.draggedIcon != null)
    {
        Destroy(UIManager.draggedIcon.gameObject);
        UIManager.draggedIcon = null;
    }
    UIManager.draggedSlot = null;
}

public void SlotDrop(SlotUI slot)
{
    if (UIManager.draggedSlot != null)
    {
        if (UIManager.dragSingle)
        {
            // Move single item
            UIManager.draggedSlot.inventory.MoveSlot(
                UIManager.draggedSlot.slotID,
                slot.slotID,
                slot.inventory
            );
        }
        else
        {
            // Move entire stack
            int numToMove = UIManager.draggedSlot.inventory.slots[UIManager.draggedSlot.slotID].count;
            UIManager.draggedSlot.inventory.MoveSlot(
                UIManager.draggedSlot.slotID,
                slot.slotID,
                slot.inventory,
                numToMove
            );
        }
        
        GameManager.instance.uiManager.RefreshAll();
    }
}

public void Remove()
{
    if (UIManager.draggedSlot != null)
    {
        // ... existing remove logic using UIManager.draggedSlot
        UIManager.draggedSlot = null;
    }
}
```

### Step 3: Update MoveSlot for Variable Amounts
In **Inventory.cs**:

```csharp
public void MoveSlot(int fromIndex, int toIndex, Inventory toInventory, int numToMove = 1)
{
    Slot fromSlot = slots[fromIndex];
    Slot toSlot = toInventory.slots[toIndex];
    
    if (toSlot.IsEmpty || toSlot.CanAddItem(fromSlot.itemName))
    {
        // Move specified number of items
        for (int i = 0; i < numToMove; i++)
        {
            toSlot.AddItem(fromSlot.itemName, fromSlot.icon, fromSlot.maxAllowed);
            fromSlot.RemoveItem();
        }
    }
}
```

## Final Setup in Unity

### Step 1: Setup GameManager
1. **Select Game Manager**
2. **Add Component** → **UIManager**
3. **Add Inventory and Toolbar** to Inventory UIs list
4. **Drag Inventory Panel** into Inventory Panel field

### Step 2: Configure Inventory Names
1. **Select Inventory GameObject**
2. **Set Inventory Name**: "backpack"
3. **Select Toolbar GameObject**
4. **Set Inventory Name**: "toolbar"

### Step 3: Setup Toolbar Events
1. **Delete all toolbar slots** except first
2. **Setup Event Trigger** on remaining slot:
   - Begin Drag → InventoryUI.SlotBeginDrag
   - Drag → InventoryUI.SlotDrag
   - End Drag → InventoryUI.SlotEndDrag
   - Drop → InventoryUI.SlotDrop
3. **Duplicate to create 9 total slots**
4. **Repopulate Slots list** on Toolbar InventoryUI
5. **Reset pointer click indices** (0, 1, 2, etc.)

### Step 4: Fix Toolbar Slot Anchoring
1. **Open Toolbar_Slot prefab**
2. **Select Icon GameObject**
3. **Set Anchor** to **Center** (not Stretch)
4. This prevents oversized dragged icons

## Testing the Complete System

### Step 1: Basic Movement Test
1. **Hit Play**
2. **Collect carrot seeds**
3. **Open inventory** - items should appear
4. **Drag between inventory slots** - should work
5. **Drag to toolbar** - should work
6. **Drag back to inventory** - should work

### Step 2: Single vs Stack Test
1. **Hold Shift** and drag - moves single item
2. **Release Shift** and drag - moves entire stack
3. **Verify counts** update correctly

### Step 3: Cross-UI Test
1. **Drag from inventory to toolbar**
2. **Drag from toolbar to inventory**
3. **No console errors** should appear

## Key System Architecture

### Inventory Hierarchy
```
Player
├── InventoryManager
│   ├── Backpack (Inventory)
│   └── Toolbar (Inventory)
└── UI References

GameManager
├── UIManager
│   ├── Static drag references
│   ├── Input handling
│   └── UI refresh coordination
└── Player reference
```

### Data Flow
1. **User drags item**
2. **BeginDrag** sets static references in UIManager
3. **Drag** updates visual position
4. **Drop** uses static references to move data
5. **EndDrag** cleans up references
6. **UIManager** refreshes all affected UIs

## Performance Considerations

### Static References
- **Pros**: Easy access across UI scripts
- **Cons**: Global state, memory persistence
- **Mitigation**: Proper cleanup in EndDrag

### Refresh Optimization
- **RefreshAll**: Updates all UIs (safe but costly)
- **Selective Refresh**: Only update affected UIs (better performance)
- **Consider**: Only refresh when inventory data changes

## Common Issues and Solutions

### Null Reference Errors
- **Cause**: draggedSlot accessed from wrong UI script
- **Solution**: Use UIManager static references

### Oversized Drag Icons
- **Cause**: Icon anchor set to Stretch
- **Solution**: Set anchor to Center in prefab

### Items Not Moving
- **Cause**: Inventory references not set on slots
- **Solution**: Ensure SetupSlots() assigns inventory references

### UI Not Refreshing
- **Cause**: RefreshAll() not called after moves
- **Solution**: Call refresh in SlotDrop function

## Next Steps

With complete drag-and-drop functionality, you can now:
- Add tool requirements for ground interaction
- Implement equipment slots
- Create specialized inventory types (crafting, storage)
- Add item tooltips and descriptions

In the next video, we'll add a hoe tool and implement requirements for ground interaction!

---

*This is Part 16 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*