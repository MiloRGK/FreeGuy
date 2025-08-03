# Part 13: Setting up the Toolbar UI

## Overview

In this tutorial, we'll create a toolbar UI that allows players to equip and select tools/items for quick access. The toolbar will feature 9 slots, keyboard shortcuts (1-9), mouse selection, and visual feedback.

## Asset Setup

### Step 1: Import UI Sprites
1. In **Sprites** folder: Create new folder **"UI"**
2. **Right-click** → **Import New Asset**
3. Import UI sprites from your asset pack
4. **Configure all UI sprites**:
   - **Sprite Mode**: Multiple
   - **Pixels Per Unit**: 16
   - **Filter Mode**: Point (no filter)
   - **Compression**: None
   - **Apply** changes

### Step 2: Slice Toolbar Sprite
1. **Locate toolbar sprite sheet** (usually labeled "UI")
2. **Open Sprite Editor**
3. **Click Slice** → Automatic slicing
4. **Manual adjustment**: Ensure toolbar slice doesn't include extra elements
5. **Apply** and close Sprite Editor

### Using Asset Packs
This tutorial uses the **Cozy Farm Asset Pack by Shoebee Boobie** on itch.io. All UI elements come from this pack, but you can adapt the tutorial to any UI assets.

## Creating the Toolbar Structure

### Step 1: Create Toolbar GameObject
1. **Right-click Canvas** → **Create Empty** → Name: **"Toolbar"**
2. **Select Toolbar** → Set **Anchor**: Bottom Stretch
   - This positions toolbar at bottom of screen
   - Width automatically matches screen width
   - Responsive to different screen sizes

### Step 2: Add Toolbar Background
1. **Right-click Toolbar** → **UI** → **Image** → Name: **"Background"**
2. **Set Background sprite**: Drag toolbar sprite into Source Image
3. **Click "Set Native Size"** to use original sprite dimensions
4. **Adjust size** if needed (example: 1220 x 164)
5. **Set Anchor**: Center (hold Alt/Option while clicking)

### Step 3: Adjust Parent Size
1. **Select Toolbar GameObject**
2. **Set height** to match Background height
3. **Reposition** if toolbar moves off-screen (use Bottom Stretch anchor again)

## Creating Slot Container

### Step 1: Setup Slots GameObject
1. **Right-click Background** → **Create Empty** → Name: **"Slots"**
2. **Position Slots** to align with toolbar slot areas on background
3. **Set Anchor**: Stretch (without Alt/Option - don't move position)
4. **Add Component**: **Horizontal Layout Group**

### Step 2: Configure Layout Group
The Horizontal Layout Group automatically organizes child objects:

```
Properties to adjust:
- Child Alignment: Middle Left (centers vertically)
- Padding Left: 3 (centers leftmost slot)
- Spacing: 30 (space between slots)
- Padding Right: 3 (centers rightmost slots)
```

### Step 3: Add Placeholder Images
1. **Add 9 Image objects** as children of Slots
2. These are temporary - used to test layout alignment
3. **Adjust Layout Group** until images center in background slots
4. **Delete placeholders** when layout is correct

## Creating Toolbar Slot Prefabs

### Step 1: Organize Existing Prefabs
1. **Create "UI" folder** in Prefabs folder
2. **Move existing Slot prefab** to UI folder
3. **Rename to "Inventory_Slot"**
4. **Duplicate** → Name: **"Toolbar_Slot"**

### Step 2: Slice Additional UI Sprites
Before customizing the toolbar slot, slice needed sprites:
1. **Find inventory items sprite sheet**
2. **Slice all needed UI elements**:
   - Slot backgrounds
   - Item icons
   - UI elements
3. **Apply** when finished

### Step 3: Customize Toolbar Slot Prefab
**Open Toolbar_Slot prefab for editing:**

#### Update Background
1. **Select Slot GameObject**
2. **Change sprite** to inventory slot background
3. **Reset color** to White (remove gray tint)

#### Update Icon
1. **Select Icon child**
2. **Change sprite** to an inventory icon (for visual testing)
3. **Change Anchor** from Stretch to Center (hold Alt/Option)
4. **Resize** to 75 x 75 pixels
5. **Set Anchor back** to Stretch

#### Add Key Number Display
1. **Duplicate Quantity Text** → Rename: **"Key_Text"**
2. **Reset text** to "1"
3. **Move to top-left** corner of slot
4. **Set Alignment**: Left and Top
5. **Resize** to 25 x 25 pixels
6. **Position** just inside slot border

#### Remove Unnecessary Elements
- **Delete Remove Button** (we'll change inventory interaction later)

## Adding Selection Highlight

### Step 1: Import Highlight Sprite
1. **Import highlight sprite** (download link in video description)
2. **Configure sprite**:
   - **Pixels Per Unit**: 16
   - **Filter Mode**: Point
   - **Compression**: None

### Step 2: Add Highlight to Slot
1. **In Toolbar_Slot prefab**: Add **Image** child → Name: **"Highlight"**
2. **Set sprite** to highlight sprite
3. **Position and size** to match slot borders
4. **Turn OFF** by default (uncheck GameObject in hierarchy)

## Implementing Toolbar Functionality

### Step 1: Create ToolbarUI Script
Create **ToolbarUI.cs** in Scripts/UI folder:

```csharp
using System.Collections.Generic;
using UnityEngine;

public class ToolbarUI : MonoBehaviour
{
    [Header("Toolbar Slots")]
    [SerializeField] private List<SlotUI> toolbarSlots = new List<SlotUI>();
    
    [Header("Selection")]
    private SlotUI selectedSlot;
    
    void Start()
    {
        // Select first slot by default
        SelectSlot(0);
    }
    
    void Update()
    {
        CheckAlphanumericKeys();
    }
    
    public void SelectSlot(int index)
    {
        // Validate slot list and index
        if (toolbarSlots.Count != 9)
        {
            Debug.LogError("Toolbar must have exactly 9 slots!");
            return;
        }
        
        if (index < 0 || index >= toolbarSlots.Count)
        {
            Debug.LogError("Invalid slot index: " + index);
            return;
        }
        
        // Turn off previous selection highlight
        if (selectedSlot != null)
        {
            selectedSlot.SetHighlight(false);
        }
        
        // Select new slot
        selectedSlot = toolbarSlots[index];
        selectedSlot.SetHighlight(true);
        
        Debug.Log("Selected slot: " + selectedSlot.name);
    }
    
    private void CheckAlphanumericKeys()
    {
        // Check for number key presses (1-9)
        if (Input.GetKeyDown(KeyCode.Alpha1)) SelectSlot(0);
        if (Input.GetKeyDown(KeyCode.Alpha2)) SelectSlot(1);
        if (Input.GetKeyDown(KeyCode.Alpha3)) SelectSlot(2);
        if (Input.GetKeyDown(KeyCode.Alpha4)) SelectSlot(3);
        if (Input.GetKeyDown(KeyCode.Alpha5)) SelectSlot(4);
        if (Input.GetKeyDown(KeyCode.Alpha6)) SelectSlot(5);
        if (Input.GetKeyDown(KeyCode.Alpha7)) SelectSlot(6);
        if (Input.GetKeyDown(KeyCode.Alpha8)) SelectSlot(7);
        if (Input.GetKeyDown(KeyCode.Alpha9)) SelectSlot(8);
    }
}
```

### Understanding the Code

#### Slot Management
```csharp
[SerializeField] private List<SlotUI> toolbarSlots = new List<SlotUI>();
```
- **SerializeField**: Visible in Inspector but protected access
- **List<SlotUI>**: Collection of all toolbar slots
- **Type Safety**: Ensures only SlotUI components

#### Selection Logic
```csharp
public void SelectSlot(int index)
```
- **Validation**: Checks for valid slot count and index
- **Previous Selection**: Turns off old highlight before new selection
- **New Selection**: Updates selectedSlot and enables highlight
- **Debug Output**: Confirms correct slot selection

## Updating SlotUI for Highlights

### Step 1: Add Highlight Support to SlotUI
In **SlotUI.cs**, add highlight functionality:

```csharp
using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class SlotUI : MonoBehaviour
{
    [Header("UI Elements")]
    public Image iconImage;
    public TextMeshProUGUI quantityText;
    public GameObject highlight; // Add this
    
    public void SetItem(Inventory.Slot slot)
    {
        iconImage.sprite = slot.icon;
        iconImage.color = new Color(1, 1, 1, 1);
        quantityText.text = slot.count.ToString();
    }
    
    public void SetEmpty()
    {
        iconImage.sprite = null;
        iconImage.color = new Color(1, 1, 1, 0);
        quantityText.text = "";
    }
    
    // Add this function
    public void SetHighlight(bool isOn)
    {
        highlight.SetActive(isOn);
    }
}
```

### Why Add to SlotUI?
- **Reusability**: Both toolbar and inventory can use highlights
- **Encapsulation**: Slot manages its own visual state
- **Consistency**: Same interface for all slot types

## Setting Up Mouse Click Events

### Step 1: Add Event Trigger to Toolbar Slot
1. **Open Toolbar_Slot prefab**
2. **Select parent GameObject**
3. **Add Component**: **Event Trigger**
4. **Add Event Type**: **Pointer Click**
5. **Close prefab editor** (events must be set in scene)

### Step 2: Configure Click Events in Scene
1. **Delete placeholder images** from Slots GameObject
2. **Drag 9 Toolbar_Slot prefabs** into Slots GameObject
3. **For each slot**:
   - Select the slot GameObject
   - **Drag Toolbar GameObject** into Pointer Click event
   - **Select Function**: ToolbarUI → SelectSlot
   - **Set Parameter**: Slot index (0, 1, 2, etc.)

### Step 3: Set Key Numbers
For each toolbar slot:
1. **Expand slot** in hierarchy
2. **Select Key_Text**
3. **Set text** to corresponding number (1, 2, 3, etc.)

## Final Setup and Testing

### Step 1: Connect ToolbarUI Script
1. **Select Toolbar GameObject**
2. **Add Component**: **ToolbarUI** script
3. **Lock Inspector**
4. **Select all 9 toolbar slots**
5. **Drag into Toolbar Slots list**
6. **Unlock Inspector**

### Step 2: Setup Highlight References
1. **Open Toolbar_Slot prefab**
2. **Select parent GameObject**
3. **Drag Highlight child** into SlotUI component's Highlight field
4. **Close prefab editor**

### Step 3: Apply Highlight Sizing
If highlight sizing needs adjustment:
1. **Select first toolbar slot** in scene
2. **Expand and select Highlight**
3. **Resize to fit slot borders** perfectly
4. **Select toolbar slot parent**
5. **Click Overrides** → **Apply highlight changes**

## Testing the System

### Step 1: Keyboard Input Test
1. **Hit Play**
2. **Press number keys 1-9**
3. **Verify**:
   - Console shows correct slot names
   - Highlight moves between slots
   - First slot selected by default

### Step 2: Mouse Input Test
1. **Click on different toolbar slots**
2. **Verify**:
   - Console shows correct slot selection
   - Highlight follows mouse clicks
   - Only one slot highlighted at a time

### Step 3: Visual Verification
1. **Check highlight positioning**: Should align with slot borders
2. **Check key numbers**: Should show 1-9 from left to right
3. **Check responsiveness**: Works on different screen sizes

## Key UI Concepts

### Layout Groups
- **Horizontal Layout Group**: Automatically arranges children in a row
- **Padding**: Space around edges of layout
- **Spacing**: Space between child elements
- **Child Alignment**: How children align within their allocated space

### Anchoring System
- **Stretch Anchors**: UI elements resize with screen
- **Fixed Anchors**: UI elements stay in relative position
- **Alt/Option + Click**: Moves object to anchor position

### Event System
- **Event Trigger**: Component for handling UI events
- **Pointer Click**: Mouse/touch click events
- **Public Functions**: Can be called from UI events
- **Parameters**: Pass data to event functions

## Responsive Design Considerations

### Screen Size Adaptation
- **Bottom Stretch**: Toolbar stays at bottom on all screens
- **Horizontal Layout**: Automatically spaces slots evenly
- **Relative Sizing**: UI elements scale appropriately

### Accessibility Features
- **Keyboard Shortcuts**: Numbers 1-9 for quick access
- **Visual Feedback**: Highlight shows current selection
- **Mouse Support**: Click to select alternative

## Common Issues and Solutions

### Layout Problems
- **Slots not centered**: Adjust Layout Group padding/spacing
- **Highlight misaligned**: Resize highlight to match slot borders
- **Wrong aspect ratio**: Check toolbar background dimensions

### Input Issues
- **Keyboard not working**: Verify CheckAlphanumericKeys() is called in Update
- **Mouse clicks not working**: Check Event Trigger setup and slot indices
- **Wrong slot selected**: Verify event parameters match slot positions

### Reference Issues
- **Null highlight**: Check SlotUI highlight field is connected
- **Empty toolbar slots list**: Drag all slots into ToolbarUI component
- **Prefab not updating**: Apply overrides to propagate changes

## Performance Considerations

### Efficient Updates
- **Input checking**: Only in Update(), not FixedUpdate()
- **Event-driven highlighting**: Only change when selection changes
- **Minimal UI updates**: Don't refresh entire UI unnecessarily

### Memory Management
- **Object references**: Use SerializeField instead of public when possible
- **Event cleanup**: Unity handles UI event cleanup automatically
- **List initialization**: Initialize collections to prevent null references

## Next Steps

With the toolbar UI complete, we can now:
- Add items to toolbar slots
- Implement tool equipping system
- Connect toolbar selection to player actions
- Create different tool behaviors

In the next video, we'll update the inventory UI to match the new art style and improve the overall visual consistency of our game's interface.

---

*This is Part 13 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*

**Special Thanks**: Adam Moore - first Patreon supporter!