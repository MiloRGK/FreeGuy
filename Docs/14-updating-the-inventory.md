# Part 14: Updating the Inventory

## Overview

In this tutorial, we'll replace the placeholder inventory UI with professional art assets from the Cozy Farm Asset Pack, creating a polished two-panel inventory system with proper layout and visual hierarchy.

## Reference and Planning

### Step 1: Study the Reference
Before starting, examine the inventory reference images from the Cozy Farm Asset Pack:
- **Two-panel design**: Left panel for character customization, right panel for inventory
- **Wood frame aesthetic**: Rustic, cozy farm theme
- **27 slots total**: 3 rows of 9 slots each
- **Proper spacing**: Clean, organized layout

### Design Goals
- Match the reference design exactly
- Maintain responsive UI behavior
- Update all placeholder sprites
- Improve visual polish and consistency

## Updating the Inventory Frame

### Step 1: Replace Background Sprite
1. **Expand Inventory** in Hierarchy to see all components
2. **Turn on Inventory** if it's currently hidden
3. **Select Background GameObject**
4. **Change sprite** to inventory frame (typically "inventory_chopped_0")
5. **Click "Set Native Size"** to use proper proportions
6. **Reset color** to White (removes gray tint)

### Step 2: Recenter the Inventory
1. **Use Anchor Position** to center inventory on screen
2. The frame will be much larger than the placeholder
3. **Center on screen** using anchor controls in Rect Transform

### Understanding the Two-Panel Design
The inventory frame creates two distinct areas:
- **Left Panel**: Character customization (future feature)
- **Right Panel**: Inventory slots and items

## Adding Panel Backgrounds

### Step 1: Rename for Clarity
1. **Rename Background GameObject** to **"Inventory_Frame"**
2. This makes the hierarchy more descriptive
3. Clear naming prevents confusion as we add more elements

### Step 2: Add Inventory Panel Background
1. **Right-click Inventory GameObject** → **UI** → **Image**
2. **Name**: "Inventory_Panel_Background"
3. **Set sprite** to inventory background panel (typically "inventory_chopped_5")
4. **Click "Set Native Size"** for proper dimensions

### Step 3: Fix Rendering Order
The background panel appears in front of the frame by default:
1. **Drag Inventory_Panel_Background** above Inventory_Frame in hierarchy
2. **Unity renders from top to bottom** in hierarchy
3. Background should render first, frame second (on top)

### Understanding Unity's Rendering Order
```
Hierarchy Order = Render Order
├── First Child (renders first - back)
├── Second Child (renders second)
└── Last Child (renders last - front)
```

## Repositioning and Scaling

### Step 1: Resize Inventory Container
1. **Copy dimensions** from Inventory_Frame Rect Transform
2. **Select Inventory GameObject** (parent)
3. **Paste dimensions** to match frame size
4. **Recenter** using anchor position

### Step 2: Make Inventory Responsive
1. **Select Inventory GameObject**
2. **Set Anchor**: Stretch with Width and Height
3. **Use Rect Tool** to resize to fit inside frame borders
4. This ensures proper scaling on different screen sizes

### Step 3: Position Background Panel
1. **Select Inventory_Panel_Background**
2. **Set Anchor**: Middle Right
3. Background automatically positions in right side of frame
4. Should fit perfectly within the frame boundaries

## Reorganizing Inventory Slots

### Step 1: Improve Naming and Structure
1. **Select Slots GameObject** (child of Inventory_Frame)
2. **Rename** to **"Inventory_Slots"** (more descriptive)
3. **Drag Inventory_Slots** onto Inventory_Panel_Background
   - Makes more logical sense (slots belong to the panel)

### Step 2: Reposition Slots Container
1. **Select Inventory_Slots**
2. **Set Anchor**: Center
3. **Copy dimensions** from Inventory_Panel_Background
4. **Paste into Inventory_Slots** dimensions
5. **Recenter** using anchor position

### Why Move Slots to Panel Background?
- **Logical Hierarchy**: Slots belong to the inventory panel
- **Easier Positioning**: Direct relationship to background
- **Clear Organization**: Related elements grouped together

## Updating Layout for 27 Slots

### Current vs Target Layout
- **Current**: 21 slots (3 rows of 7)
- **Target**: 27 slots (3 rows of 9)
- **Need**: Smaller slot size to fit more slots per row

### Step 1: Adjust Grid Layout Group
1. **Select Inventory_Slots**
2. **Grid Layout Group settings**:
   - **Child Alignment**: Middle Center
   - **Padding Left**: 0 (remove left padding)
   - **Cell Size**: Will adjust after updating prefab

## Updating the Inventory Slot Prefab

### Step 1: Open Inventory Slot Prefab
1. **Navigate** to UI/Prefabs folder
2. **Double-click Inventory_Slot prefab** to open Prefab Editor

### Step 2: Update Slot Background
1. **Select Slot GameObject** (parent)
2. **Change sprite** to inventory slot background (typically "inventory_chopped_7")
3. **Reset color** to White (remove gray tint)
4. **Click "Set Native Size"** for proper proportions

### Step 3: Update Icon Display
1. **Select Icon child GameObject**
2. **Change sprite** to any inventory icon (for visual reference)
3. **Resize** to 75 x 75 pixels
4. **Ensure proper anchoring** (Center while resizing, then back to Stretch)

### Step 4: Adjust Quantity Text
1. **Select Quantity Text**
2. **Reposition** to bottom-right corner of slot
3. **Leave few pixels margin** from borders
4. **Ensure text is readable** against background

### Step 5: Close Prefab Editor
All instances in scene automatically update with these changes.

## Fixing Grid Layout

### Step 1: Adjust Cell Size
1. **Select Inventory_Slots GameObject**
2. **Grid Layout Group** → **Cell Size**: 112.5 x 112.5
   - Smaller than previous 120x120 to fit 9 slots per row
   - Maintains proper proportions

### Step 2: Add Missing Slots
1. **Duplicate existing slots** to reach 27 total
2. Should automatically arrange in 3 rows of 9 slots
3. Grid Layout Group handles positioning automatically

## Updating Inventory System Code

### Step 1: Update Player Script
In **Player.cs**, update the inventory initialization:

```csharp
void Awake()
{
    // Change from 21 to 27 slots
    inventory = new Inventory(27);
}
```

### Step 2: Update InventoryUI Slots List
1. **Select Inventory GameObject** in Hierarchy
2. **Lock Inspector** (click lock icon)
3. **Select all 6 new slots**
4. **Drag into Slots list** on InventoryUI component
5. **Unlock Inspector**

### Why Update Both Code and UI?
- **Code**: Creates 27 data slots in inventory system
- **UI**: Displays 27 visual slots in interface
- **Must Match**: UI refresh fails if numbers don't match

## Reorganizing UI Structure

### Step 1: Create UI Panel Container
1. **Right-click Inventory GameObject** → **Create Empty**
2. **Name**: "Inventory_UI_Panel"
3. **Copy dimensions** from Inventory_Frame
4. **Center on screen** using anchor position

### Step 2: Group UI Elements
1. **Drag Inventory_Panel_Background** onto Inventory_UI_Panel
2. **Drag Inventory_Frame** onto Inventory_UI_Panel
3. **Both elements** now children of UI Panel

### Step 3: Update InventoryUI Reference
1. **Select Inventory GameObject**
2. **InventoryUI component** → **Inventory Panel** field
3. **Drag Inventory_UI_Panel** into field (replaces old reference)

### Why Create UI Panel Container?
- **Toggle Entire UI**: Turn all elements on/off together
- **Easier Management**: Group related elements
- **Cleaner Hierarchy**: Logical organization

## Updating the Close Button

### Step 1: Reposition Close Button
1. **Remove button** from current parent (Inventory_Frame)
2. **Make it child** of Canvas temporarily
3. **Set Anchor**: Top Right
4. **Position** at top-right of screen

### Step 2: Update Button Appearance
1. **Remove text** from button (sprite has X already)
2. **Change sprite** to close button sprite (typically "inventory_chopped_99")
3. **Set Native Size**, then resize to 75 x 75 pixels
4. **Add padding**: Move slightly away from screen edges (-45 x, -45 y)

### Step 3: Make Button Part of Inventory
1. **Drag button** onto Inventory_UI_Panel
2. **Button toggles** with inventory panel
3. **Maintains position** at top-right of screen

## Adding Character Customization Background

### Step 1: Create Character Panel Background
1. **Right-click Inventory GameObject** → **UI** → **Image**
2. **Name**: "Character_Customization_Background"
3. **Set sprite** to character background (typically "inventory_chopped_1")
4. **Set Native Size** for proper proportions

### Step 2: Position Character Panel
1. **Set Anchor**: Center Left
2. **Position** in left side of inventory frame
3. **Place above Inventory_Frame** in hierarchy (renders behind frame)

### Purpose of Character Panel
- **Future Feature**: Will contain character customization options
- **Visual Consistency**: Matches reference design
- **Complete Look**: Both panels have proper backgrounds

## Testing the Updated System

### Step 1: Basic Functionality Test
1. **Hit Play**
2. **Toggle inventory** with Tab key
3. **Verify**: Entire UI panel toggles on/off
4. **Test close button**: Should close inventory

### Step 2: Inventory Functionality Test
1. **Pick up carrot seeds**
2. **Open inventory**: Should show item with proper icon
3. **Verify quantity**: Text should display correct amount
4. **Test multiple items**: Pick up several seeds

### Step 3: Visual Verification
1. **Check layout**: 27 slots in 3 rows of 9
2. **Check spacing**: Slots properly centered in panel
3. **Check backgrounds**: Both panels have proper backgrounds
4. **Check responsiveness**: Works on different screen sizes

## Key UI Design Principles

### Visual Hierarchy
1. **Frame First**: Defines overall structure
2. **Backgrounds Second**: Provide panel contexts  
3. **Content Last**: Slots and interactive elements

### Responsive Design
- **Anchor System**: UI adapts to screen sizes
- **Relative Positioning**: Elements maintain relationships
- **Proper Scaling**: Maintains visual proportions

### Logical Organization
```
Inventory GameObject
└── Inventory_UI_Panel
    ├── Inventory_Frame (visual border)
    ├── Inventory_Panel_Background (right panel)
    │   └── Inventory_Slots (contains slot grid)
    ├── Character_Customization_Background (left panel)
    └── Close_Button (top-right corner)
```

## Asset Integration Best Practices

### Sprite Preparation
1. **Native Size First**: Always use Set Native Size initially
2. **Color Reset**: Remove tints from placeholder colors
3. **Consistent Scaling**: Maintain aspect ratios

### Prefab Management
1. **Update Prefabs**: Changes propagate to all instances
2. **Test in Scene**: Verify changes work as expected
3. **Maintain Consistency**: All slots should match

### Hierarchy Organization
1. **Descriptive Names**: Clear purpose for each GameObject
2. **Logical Grouping**: Related elements as children
3. **Render Order**: Use hierarchy position for layering

## Common Issues and Solutions

### Layout Problems
- **Slots too large**: Reduce Grid Layout Group cell size
- **Poor spacing**: Adjust padding and spacing values
- **Wrong slot count**: Verify total slots match code

### Visual Issues
- **Tinted sprites**: Reset Image color to White
- **Wrong proportions**: Use Set Native Size button
- **Layering problems**: Check hierarchy order

### Functional Issues
- **UI not toggling**: Check InventoryUI panel reference
- **Items not showing**: Verify slot count matches in code
- **Close button not working**: Check button is child of UI panel

## Performance Considerations

### UI Optimization
- **Minimal Active UI**: Only show when needed
- **Efficient Updates**: Don't refresh UI unnecessarily
- **Asset Optimization**: Use appropriate texture sizes

### Memory Management
- **Reference Management**: Proper parent-child relationships
- **Asset Reuse**: Same sprites referenced, not duplicated
- **Clean Hierarchy**: Remove unused GameObjects

## Next Steps

With the inventory visually updated, we can now:
- Implement drag-and-drop functionality
- Add item tooltips and descriptions
- Create equipment system for character customization
- Add inventory sorting and filtering

In the next video, we'll work on drag-and-drop functionality to improve how players interact with their inventory items.

---

*This is Part 14 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*