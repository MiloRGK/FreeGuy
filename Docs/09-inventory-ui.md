# Part 9: Inventory UI

## Overview

In this tutorial, we'll create the visual UI system that displays our inventory to the player. This includes creating the interface, connecting it to our inventory data, and making it interactive.

## Setting up the UI Canvas

### Step 1: Create Canvas
1. In Hierarchy: Right-click → **UI** → **Canvas**
2. Select **Canvas** and configure in Inspector:
   - **Order in Layer**: 1000 (ensures UI appears on top)
   - **UI Scale Mode**: Scale With Screen Size
   - **Reference Resolution**: 1920 x 1080
   - **Match**: 0.5 (center point)

### Why These Settings?
- **High Order**: UI renders above all game objects
- **Screen Size Scaling**: UI adapts to different screen sizes
- **Reference Resolution**: Standard HD resolution as baseline

## Creating the Inventory Panel

### Step 1: Create Main Structure
1. Right-click **Canvas** → **Create Empty** → Name: **"Inventory"**
2. Right-click **Inventory** → **UI** → **Panel** → Name: **"Background"**
3. Configure **Background Panel**:
   - **Resize** to desired inventory size
   - **Color**: Light gray with **Alpha 255** (fully opaque)

### Step 2: Create Slots Container
1. Right-click **Background** → **Create Empty** → Name: **"Slots"**
2. **Resize Slots** GameObject to fit nicely within background
3. **Add Component** → **Grid Layout Group**
   - This automatically arranges child objects in a grid

## Creating Individual Inventory Slots

### Step 1: Create Base Slot
1. Right-click **Slots** → **UI** → **Image** → Name: **"Slot"**
2. Configure **Slot Image**:
   - **Color**: Dark gray (contrasts with background)

### Step 2: Add Icon Display
1. Right-click **Slot** → **UI** → **Image** → Name: **"Icon"**
2. **Resize Icon** to about 70% of slot size
3. This will display the item sprite

### Step 3: Add Quantity Text
1. Right-click **Slot** → **UI** → **Text - TextMeshPro**
2. If prompted, **import TextMeshPro Essentials**
3. Configure **Text**:
   - Position: **Bottom-right corner** of slot
   - **Resize** to be smaller
   - **Alignment**: Right
   - **Color**: Black (for visibility)

### Step 4: Adjust Grid Layout
Configure **Grid Layout Group** on Slots:
- **Cell Size**: 130 x 130 (or preferred size)
- **Spacing**: 20 x 20
- **Padding**: Adjust to center slots nicely

## Adding Inventory Title and Close Button

### Step 1: Add Title
1. Right-click **Background** → **UI** → **Text - TextMeshPro**
2. Configure:
   - Position: **Top** of panel
   - Text: "Inventory"
   - **Color**: Black
   - **Vertical Alignment**: Center
   - **Anchor**: Top Left

### Step 2: Add Close Button
1. Right-click **Background** → **UI** → **Button - TextMeshPro**
2. Configure:
   - **Size**: 60 x 60 (or preferred)
   - Position: **Top-right corner**
   - **Anchor**: Top Right
   - **Text**: "X"
   - Adjust **font size** for readability

## Creating the Inventory UI Script

### Step 1: Create UI Scripts Folder
1. In **Scripts** folder: Create new folder called **"UI"**
2. This keeps UI scripts organized

### Step 2: Create Main UI Script
Create **InventoryUI.cs** in the UI folder:

```csharp
using System.Collections.Generic;
using UnityEngine;

public class InventoryUI : MonoBehaviour
{
    public GameObject inventoryPanel;
    public Player player;
    public List<SlotUI> slots;
    
    void Update()
    {
        // Listen for Tab key to toggle inventory
        if (Input.GetKeyDown(KeyCode.Tab))
        {
            ToggleInventory();
        }
    }
    
    void ToggleInventory()
    {
        if (inventoryPanel.activeSelf == false)
        {
            // Turn on inventory
            inventoryPanel.SetActive(true);
            Setup(); // Update UI when opened
        }
        else
        {
            // Turn off inventory
            inventoryPanel.SetActive(false);
        }
    }
    
    void Setup()
    {
        // Check if UI slots match inventory slots
        if (slots.Count == player.inventory.slots.Count)
        {
            // Update each slot UI
            for (int i = 0; i < slots.Count; i++)
            {
                if (player.inventory.slots[i].type != CollectibleType.NONE)
                {
                    // Slot has an item - show it
                    slots[i].SetItem(player.inventory.slots[i]);
                }
                else
                {
                    // Slot is empty - clear it
                    slots[i].SetEmpty();
                }
            }
        }
    }
}
```

## Creating the Slot UI Script

### Step 1: Create SlotUI Script
Create **SlotUI.cs** in the UI folder:

```csharp
using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class SlotUI : MonoBehaviour
{
    public Image iconImage;
    public TextMeshProUGUI quantityText;
    
    public void SetItem(Inventory.Slot slot)
    {
        // Show the item icon
        iconImage.sprite = slot.icon;
        iconImage.color = new Color(1, 1, 1, 1); // Fully visible
        
        // Show the quantity
        quantityText.text = slot.count.ToString();
    }
    
    public void SetEmpty()
    {
        // Hide the icon
        iconImage.sprite = null;
        iconImage.color = new Color(1, 1, 1, 0); // Transparent
        
        // Hide the quantity text
        quantityText.text = "";
    }
}
```

### Why Set Color to Transparent?
- **Unity Default**: null sprite shows as white square
- **Transparency Fix**: Alpha = 0 makes it invisible
- **Better UX**: Empty slots look truly empty

## Updating Inventory System for Icons

### Step 1: Add Icon to Collectible
In **Collectible.cs**:

```csharp
public class Collectible : MonoBehaviour
{
    public CollectibleType type;
    public Sprite icon; // New: icon for this collectible
    
    // ... rest of existing code
}
```

### Step 2: Update Slot Class
In **Inventory.cs**, update the Slot class:

```csharp
[System.Serializable]
public class Slot
{
    public CollectibleType type;
    public int count;
    public int maxAllowed;
    public Sprite icon; // New: store item icon
    
    // ... existing constructor
    
    public void AddItem(Collectible item) // Changed parameter
    {
        type = item.type;
        icon = item.icon; // Store the icon
        count++;
    }
}
```

### Step 3: Update Inventory Add Function
In **Inventory.cs**:

```csharp
public void Add(Collectible item) // Changed parameter
{
    // Try to add to existing slot
    foreach (Slot slot in slots)
    {
        if (slot.type == item.type && slot.CanAddItem())
        {
            slot.AddItem(item);
            return;
        }
    }
    
    // Add to first empty slot
    foreach (Slot slot in slots)
    {
        if (slot.type == CollectibleType.NONE)
        {
            slot.AddItem(item);
            return;
        }
    }
}
```

### Step 4: Update Collectible Trigger
In **Collectible.cs**:

```csharp
void OnTriggerEnter2D(Collider2D collision)
{
    Player player = collision.GetComponent<Player>();
    
    if (player != null)
    {
        player.inventory.Add(this); // Pass entire collectible object
        Destroy(this.gameObject);
    }
}
```

## Setting Up the Complete System

### Step 1: Prepare Slot Prefab
1. **Delete extra slots** in hierarchy (keep only first one)
2. Select remaining **Slot** GameObject
3. **Add Component** → **SlotUI** script
4. **Drag Icon image** into **Icon Image** field
5. **Drag quantity text** into **Quantity Text** field
6. **Create Prefab**: Drag slot into Prefabs folder

### Step 2: Create Multiple Slots
1. **Duplicate the slot** to fill your inventory (20+ slots)
2. All duplicates will have the SlotUI script configured

### Step 3: Connect Everything
1. Select **Inventory** GameObject on Canvas
2. **Add Component** → **InventoryUI** script
3. **Lock Inspector** (click lock icon)
4. **Drag Background panel** into **Inventory Panel** field
5. **Drag Player** from Hierarchy into **Player** field
6. **Select all slot GameObjects**
7. **Drag them into Slots list** (adds all at once)

### Step 4: Setup Close Button
1. Select the **Close Button**
2. In **On Click** event:
   - **Click +** to add event
   - **Drag Inventory GameObject** into slot
   - Select **InventoryUI** → **ToggleInventory**

### Step 5: Add Icons to Collectibles
1. **Select collectibles** in scene
2. **Lock Inspector**
3. **Drag appropriate sprite** into **Icon** field
4. **Unlock Inspector** when done

## Testing the Complete System

### Step 1: Test Basic Functionality
1. **Hit Play**
2. **Press Tab** → Inventory should open/close
3. **Click X button** → Should also close inventory

### Step 2: Test Item Collection
1. **Collect items** by walking into them
2. **Open inventory** with Tab
3. **Verify**:
   - Item icon appears in slot
   - Quantity shows in bottom-right
   - Multiple items stack in same slot

### Step 3: Test Multiple Items
1. **Collect several items** of same type
2. **Check inventory** → Number should increase
3. **Collect different item types** → Should use different slots

## Key UI Concepts

### Canvas Setup
- **Order in Layer**: Controls rendering order
- **Screen Size Scaling**: Adapts to different resolutions
- **Reference Resolution**: Baseline for UI scaling

### Grid Layout Group
- **Automatic Arrangement**: Handles slot positioning
- **Cell Size**: Individual slot dimensions
- **Spacing**: Gaps between slots
- **Padding**: Border around entire grid

### UI Event System
- **Input.GetKeyDown**: Detects key presses
- **SetActive**: Shows/hides UI elements
- **Button Events**: Connect UI buttons to script functions

### Data Binding
- **Setup Function**: Updates UI to match data
- **Slot Synchronization**: UI slots mirror inventory slots
- **Real-time Updates**: UI reflects current inventory state

## Troubleshooting

### Common Issues

**Icons not showing:**
- Check sprite is assigned to collectible
- Verify SlotUI script references are connected
- Ensure icon isn't transparent (alpha = 0)

**Inventory won't open:**
- Check InventoryUI script is on Inventory GameObject
- Verify inventoryPanel reference is set
- Make sure Tab key isn't being used elsewhere

**Quantities wrong:**
- Check inventory Add function passes entire collectible
- Verify slot counting logic
- Ensure UI Setup function is called when opened

**Grid layout issues:**
- Adjust Cell Size and Spacing values
- Check Grid Layout Group is on Slots GameObject
- Verify slots are children of Slots GameObject

## Next Steps

In the next video, we'll add functionality to remove and drop items from our inventory back into the world!

---

*This is Part 9 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*