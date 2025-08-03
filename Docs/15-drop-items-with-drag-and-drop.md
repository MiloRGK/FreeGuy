# Part 15: Drop Items with Drag & Drop

## Overview

In this tutorial, we'll implement a drag-and-drop system for the inventory that allows players to remove items by dragging them outside the UI panel. We'll also add the ability to choose between dropping a single item or the entire stack using modifier keys.

## Preparing the Inventory Slot Prefab

### Step 1: Fix Icon Anchoring
1. **Open Inventory_Slot prefab** in UI/Prefabs folder
2. **Select Icon GameObject**
3. **Set Anchor** to **Center** (not Stretch)
   - Stretch causes problems with drag positioning
   - Center anchor maintains proper positioning

### Step 2: Add Event Trigger Component
1. **Select parent GameObject** in slot hierarchy
2. **Add Component** → **Event Trigger**
3. **Add 4 Event Types**:
   - **Begin Drag**: When dragging starts
   - **Drag**: While dragging (mouse moving)
   - **End Drag**: When dragging stops
   - **Drop**: When dropped onto this slot

### Why These Four Events?
- **Begin Drag**: Initialize drag, create visual feedback
- **Drag**: Update position to follow mouse
- **End Drag**: Clean up when dragging stops
- **Drop**: Handle items dropped onto this slot

## Preparing the UI for Raycast Events

### Understanding UI Raycast System
Unity's UI events use **raycasting** from the mouse position:
1. **Raycast fires** from mouse position
2. **Hits first UI element** with Raycast Target enabled
3. **Stops at first hit** - events trigger on that element
4. **Blocked elements** behind don't receive events

### Step 1: Fix Raycast Blocking
1. **Select Inventory_Frame GameObject**
2. **Uncheck "Raycast Target"** in Image component
3. This prevents the frame from blocking slot events

### Step 2: Simplify Scene for Setup
1. **Delete all inventory slots** except the first one
2. We'll set up the first slot, then duplicate it
3. Easier than configuring each slot individually

## Creating Drag & Drop Functions

### Step 1: Create InventoryUI Functions
In **InventoryUI.cs**, add these functions:

```csharp
[Header("Drag & Drop")]
[SerializeField] private Canvas canvas;
private SlotUI draggedSlot;
private Image draggedIcon;
private bool dragSingle = false;

void Awake()
{
    canvas = FindObjectOfType<Canvas>();
}

void Update()
{
    // Check for shift key to drag single items
    if (Input.GetKey(KeyCode.LeftShift))
    {
        dragSingle = true;
    }
    else
    {
        dragSingle = false;
    }
}

public void SlotBeginDrag(SlotUI slot)
{
    // Store reference to slot being dragged
    draggedSlot = slot;
    Debug.Log("Dragging slot: " + slot.name);
    
    // Create visual feedback - instantiate icon
    draggedIcon = Instantiate(slot.iconImage, canvas.transform);
    draggedIcon.raycastTarget = false; // Don't block raycasts
    
    // Resize icon for dragging
    draggedIcon.GetComponent<RectTransform>().sizeDelta = new Vector2(50, 50);
    
    // Move to mouse position
    MoveToMousePosition(draggedIcon.gameObject);
}

public void SlotDrag(SlotUI slot)
{
    Debug.Log("Dragging...");
    
    // Move icon to follow mouse
    if (draggedIcon != null)
    {
        MoveToMousePosition(draggedIcon.gameObject);
    }
}

public void SlotEndDrag(SlotUI slot)
{
    Debug.Log("Dragging finished");
    
    // Clean up - destroy dragged icon
    if (draggedIcon != null)
    {
        Destroy(draggedIcon.gameObject);
        draggedIcon = null;
    }
    
    draggedSlot = null;
}

public void SlotDrop(SlotUI slot)
{
    Debug.Log("Dropped on slot: " + slot.name);
    // Future: Handle moving items between slots
}

private void MoveToMousePosition(GameObject toMove)
{
    if (canvas != null)
    {
        Vector2 position;
        
        // Convert mouse position to local canvas position
        RectTransformUtility.ScreenPointToLocalPointInRectangle(
            canvas.GetComponent<RectTransform>(),
            Input.mousePosition,
            null, // Camera (null for Screen Space Overlay)
            out position
        );
        
        // Set world position using canvas transform
        toMove.transform.position = canvas.transform.TransformPoint(position);
    }
}
```

### Understanding the Drag System

#### Visual Feedback Process
1. **BeginDrag**: Create dragged icon at mouse position
2. **Drag**: Move icon to follow mouse cursor
3. **EndDrag**: Destroy icon and clean up references

#### Position Conversion
```csharp
RectTransformUtility.ScreenPointToLocalPointInRectangle()
```
- **Converts**: Screen space (mouse) → Local canvas space
- **Parameters**: Canvas RectTransform, mouse position, camera, output position
- **Result**: Position within canvas coordinate system

## Setting Up Event Connections

### Step 1: Connect Events to Functions
1. **Select remaining inventory slot** in Hierarchy
2. **For each Event Type** in Event Trigger:
   - **Drag Inventory GameObject** into Object field
   - **Select corresponding function** from InventoryUI dropdown:
     - Begin Drag → SlotBeginDrag
     - Drag → SlotDrag  
     - End Drag → SlotEndDrag
     - Drop → SlotDrop
   - **Drag the slot GameObject** into the parameter field

### Step 2: Duplicate and Rebuild Slots
1. **Duplicate the configured slot** until inventory is full (27 slots)
2. **Select Inventory GameObject**
3. **Lock Inspector**
4. **Clear Slots list** (set size to 0)
5. **Select all slot GameObjects**
6. **Drag into Slots list** to repopulate
7. **Unlock Inspector**

## Testing Basic Drag Functionality

### Step 1: Test Event Firing
1. **Hit Play**
2. **Click and drag** on inventory slot
3. **Check Console** for debug messages:
   - "Dragging slot: [SlotName]" on start
   - Multiple "Dragging..." messages while moving
   - "Dragging finished" when releasing

### Step 2: Test Visual Feedback
1. **Drag a slot** - icon should appear at mouse position
2. **Move mouse while dragging** - icon should follow
3. **Release mouse** - icon should disappear

## Implementing Item Removal

### Step 1: Create Remove Area
1. **Right-click Canvas** → **UI** → **Image**
2. **Name**: "Remove_Item_Inventory"
3. **Set Anchor**: Stretch (Alt+click stretch anchor)
4. **Set Alpha** to 0 (invisible background)
5. **Move to first child** of Canvas (renders behind other UI)

### Step 2: Add Drop Event to Remove Area
1. **Select Remove_Item_Inventory**
2. **Add Component** → **Event Trigger**
3. **Add Event Type**: Drop
4. **Drag Inventory GameObject** into Object field
5. **Select Function**: InventoryUI → Remove (we'll create this)

### Step 3: Update SlotUI with Index Tracking
In **SlotUI.cs**, add:

```csharp
[Header("Slot Management")]
public int slotID; // Track this slot's index
```

### Step 4: Create Enhanced Remove Function
In **InventoryUI.cs**, update the Remove function:

```csharp
public void Remove()
{
    if (draggedSlot != null)
    {
        // Get item to drop
        Item itemToDrop = GameManager.instance.itemManager.GetItemByName(
            player.inventory.slots[draggedSlot.slotID].itemName);
        
        if (itemToDrop != null)
        {
            if (dragSingle)
            {
                // Drop single item
                player.inventory.Remove(draggedSlot.slotID);
                player.DropItem(itemToDrop);
            }
            else
            {
                // Drop entire stack
                int itemCount = player.inventory.slots[draggedSlot.slotID].count;
                player.inventory.Remove(draggedSlot.slotID, itemCount);
                player.DropItem(itemToDrop, itemCount);
            }
            
            Refresh();
        }
        
        draggedSlot = null;
    }
}
```

## Implementing Function Overloading

### Understanding Polymorphism
**Function Overloading** is a form of polymorphism:
- **Same function name**, different parameters
- **Compiler chooses** correct version based on parameters used
- **Example**: `Remove(int index)` vs `Remove(int index, int count)`

### Step 1: Overload Inventory Remove Function
In **Inventory.cs**, add:

```csharp
// Original function - removes 1 item
public void Remove(int index)
{
    slots[index].RemoveItem();
}

// Overloaded function - removes multiple items
public void Remove(int index, int numToRemove)
{
    // Check if slot has enough items
    if (slots[index].count >= numToRemove)
    {
        // Remove items one by one
        for (int i = 0; i < numToRemove; i++)
        {
            Remove(index); // Call the single-item version
        }
    }
}
```

### Step 2: Overload Player DropItem Function  
In **Player.cs**, add:

```csharp
// Original function - drops 1 item
public void DropItem(Item itemPrefab)
{
    Vector2 spawnLocation = transform.position;
    Vector2 spawnOffset = Random.insideUnitCircle * 1.25f;
    spawnOffset.Normalize();
    
    Item droppedItem = Instantiate(itemPrefab, 
        spawnLocation + spawnOffset, 
        Quaternion.identity);
    
    droppedItem.rb2d.AddForce(spawnOffset * 0.2f, ForceMode2D.Impulse);
}

// Overloaded function - drops multiple items
public void DropItem(Item itemPrefab, int numToDrop)
{
    // Drop items one by one
    for (int i = 0; i < numToDrop; i++)
    {
        DropItem(itemPrefab); // Call single-item version
    }
}
```

## Setting Up Slot IDs

### Step 1: Assign Slot IDs Manually
For each inventory slot in the scene:
1. **Select slot GameObject**
2. **Set SlotID** in SlotUI component (0, 1, 2, etc.)
3. **First slot** = 0, **Second slot** = 1, etc.

### Why Manual Assignment?
- **Unique Identification**: Each slot needs a unique index
- **Inventory Correspondence**: SlotID matches inventory slot index
- **Event Communication**: Allows UI to reference correct data slot

## Testing Complete System

### Step 1: Test Single Item Drop
1. **Hit Play** and **collect carrot seeds**
2. **Open inventory**
3. **Hold Shift** and **drag item outside UI**
4. **Result**: One item removed, one spawned in world

### Step 2: Test Stack Drop
1. **Ensure multiple items** in a slot
2. **Drag without Shift** outside UI
3. **Result**: All items removed, all spawned in world

### Step 3: Verify Pickup
1. **Pick up dropped items**
2. **Check inventory**: Should match what was dropped

## Key Programming Concepts

### Event-Driven Programming
- **UI Events**: Respond to user interactions
- **Callback Functions**: Execute when events occur
- **Decoupled Systems**: UI events trigger game logic

### Object References and Cleanup
```csharp
// Good practice - always clean up references
draggedSlot = null;
if (draggedIcon != null)
{
    Destroy(draggedIcon.gameObject);
    draggedIcon = null;
}
```

### Coordinate System Conversion
- **Screen Space**: Mouse coordinates
- **World Space**: Game object positions  
- **Canvas Space**: UI element positions
- **Conversion Required**: Between different coordinate systems

## User Experience Considerations

### Visual Feedback
- **Immediate Response**: Icon appears when dragging starts
- **Continuous Update**: Icon follows mouse smoothly
- **Clear Indication**: User knows they're dragging something

### Input Modifiers
- **Shift Key**: Modifier for single-item behavior
- **Default Behavior**: Stack dropping (more common use case)
- **Clear Logic**: Hold Shift = single, release = stack

### Error Prevention
- **Raycast Target**: Prevents UI blocking
- **Null Checks**: Prevents crashes from missing references
- **Validation**: Check item exists before operations

## Performance Considerations

### Efficient Updates
- **Mouse Position**: Only update during drag events
- **Icon Creation**: Only create when needed
- **Reference Cleanup**: Destroy objects when done

### Memory Management
- **Temporary Objects**: Destroy dragged icons
- **Reference Nulling**: Clear unused references
- **Event Optimization**: Events only fire when needed

## Common Issues and Solutions

### Events Not Firing
- **Check Raycast Target**: Ensure blocking elements are disabled
- **Verify Event Setup**: Correct functions assigned to events
- **Parameter Assignment**: Slot GameObject passed to event

### Visual Issues
- **Icon Size**: Adjust dragged icon dimensions
- **Layer Order**: Ensure icons render above other UI
- **Position Conversion**: Verify coordinate system conversion

### Functional Problems
- **Slot ID Mismatch**: Check SlotID values match array indices
- **Reference Errors**: Ensure proper null checking
- **Stack Logic**: Verify single vs. multiple item handling

## Next Steps

With drag-and-drop removal complete, we can now:
- Implement drag-and-drop between inventory and toolbar
- Add item swapping between slots
- Create equipment slots for tools and armor
- Implement drag-and-drop crafting systems

In the next video, we'll extend this system to allow moving items between the inventory and toolbar!

---

*This is Part 15 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*