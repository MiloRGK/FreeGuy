# Part 17: Creating the Hoe Tool

## Overview
In this tutorial, we create a hoe tool that can be collected, stored in inventory, and later equipped to interact with the ground. This involves importing sprites, setting up collectible mechanics, creating item data, and ensuring proper inventory integration.

## Learning Objectives
- Import and configure tool sprites from asset packs
- Modify existing prefabs to create new collectible items
- Set up proper sprite layering and collision detection
- Create ScriptableObject item data for tools
- Integrate new items with the inventory system
- Configure the ItemManager for proper item dropping

## Importing the Hoe Sprite

### Locating the Asset
- Navigate to your **Sprites** folder in Assets
- From the **Characters Pack** by Shoy Booby, go to:
  - `separate` → `hoe` → `tools`
- Select the first hoe sprite variation for this tutorial

### Sprite Configuration
With the hoe sprite selected in the Inspector:

```
Sprite Mode: Multiple (since it's a sprite sheet)
Pixels Per Unit: 16 (matches our character and tile dimensions)
Filter Mode: Point (instead of Bilinear)
Compression: None
```

**Important**: The Point filter mode and no compression ensure crisp, pixel-perfect sprites that maintain the intended art style.

### Sprite Slicing
1. Click **Apply** to save settings
2. Open the **Sprite Editor**
3. Select the desired sprite from the hoe animation sequence
4. Click and drag to create a slice around the sprite
5. Adjust the selection to fit the sprite perfectly
6. Click **Apply** at the top
7. Close the Sprite Editor

**Unity Version Note**: In Unity 2022.3.8f1 and newer versions, you may get a save prompt after slicing. Always click **Save** to preserve your changes.

## Creating the Hoe Collectible

### Initial Setup Approach
Rather than building from scratch, we'll modify an existing carrot seed collectible:

1. Select a **carrot seed** prefab instance in the scene
2. Right-click → **Prefab** → **Unpack Completely**
3. This removes the prefab connection, allowing free modification
4. Rename the object to `Hoe_Collectible` (F2 or right-click → Rename)

### Sprite Setup
1. Drag the sliced hoe sprite into the **Sprite Renderer** component
2. The hoe will likely be larger than the carrot seed, requiring collider adjustment

### Layer Order Configuration
Since the hoe may appear below other scene elements:
1. Select the hoe object
2. In **Sprite Renderer**, change **Order in Layer** from 0 to 5
3. This ensures it renders above the ground tilemap and interactable layers

### Collision Setup
The Box Collider 2D needs adjustment for the new sprite:
1. Click the **three dots** on Box Collider 2D component
2. Select **Reset**
3. This automatically sizes the collider to match the sprite bounds
4. **Critical**: Ensure **Is Trigger** remains checked (gets unchecked during reset)

## Creating Hoe Item Data

### ScriptableObject Creation
1. Navigate to **Assets** → **Items** folder
2. Right-click → **Create** → **Item Data**
3. Name the new asset `Hoe`

### Data Configuration
With the Hoe item data selected:
```
Item Name: Hoe
Icon: [Drag the hoe sprite here]
```

**Inspector Lock Tip**: Lock the Inspector (padlock icon) before switching to Sprites folder. This keeps the item data visible while you select the sprite, avoiding the need to hunt it down again.

### Applying Item Data
1. Select the `Hoe_Collectible` in the scene
2. Unlock the Inspector
3. Drag the new Hoe item data into the **Item Data** field
4. Alternatively, click the circle icon and select "Hoe" from the list

## Creating the Prefab

### Prefab Generation
1. Navigate to **Assets** → **Prefabs** folder
2. Drag the `Hoe_Collectible` from the scene into the Prefabs folder
3. This creates a reusable prefab for the hoe collectible

## ItemManager Integration

### Adding to ItemManager
For the hoe to work with inventory dropping mechanics:
1. Select the **Game Manager** in the hierarchy
2. Find the **Item Manager** component
3. Increase the **Items** array size by 1
4. Drag the **Hoe prefab** from the Prefabs folder into the new slot

**Why This Matters**: The ItemManager maintains references to all collectible prefabs. Without this reference, dropped items won't spawn correctly in the world.

## Testing the Implementation

### Functionality Verification
Test all aspects of the hoe collectible:

1. **Pickup**: Walk into the hoe to collect it
2. **Inventory Storage**: Press Tab to open inventory and verify the hoe appears
3. **Inventory Management**: Click and drag the hoe between inventory slots
4. **Item Dropping**: Drag the hoe outside the inventory to drop it back into the world

### Common Issues and Solutions

**Issue**: Walking into hoe doesn't trigger collection
- **Solution**: Verify **Is Trigger** is checked on Box Collider 2D

**Issue**: Can't drop hoe from inventory
- **Solution**: Ensure hoe prefab is added to ItemManager's items array

**Issue**: Hoe appears below ground
- **Solution**: Increase **Order in Layer** value in Sprite Renderer

## Technical Implementation Details

### Component Requirements
A properly configured hoe collectible needs:
- **Sprite Renderer**: For visual representation
- **Box Collider 2D**: With **Is Trigger** enabled for pickup detection
- **Item** script: Links to the ScriptableObject item data

### Prefab Workflow Benefits
Using prefabs for collectibles provides:
- **Consistency**: All hoe instances behave identically
- **Efficiency**: Easy to place multiple instances
- **Maintainability**: Changes to prefab affect all instances
- **Integration**: ItemManager can spawn prefabs dynamically

### ScriptableObject Architecture
The item data system separates:
- **Visual representation**: Handled by prefab
- **Game data**: Stored in ScriptableObject
- **Behavior**: Managed by Item script component

## Future Considerations

This hoe collectible sets up the foundation for:
- **Tool equipping**: Future tutorials will cover equipping tools
- **Ground interaction**: Using equipped tools to modify terrain
- **Tool durability**: Potential wear and breaking mechanics
- **Tool progression**: Different quality tools with varying effectiveness

## Troubleshooting Guide

### Sprite Issues
- **Blurry sprites**: Ensure Filter Mode is set to Point
- **Wrong size**: Verify Pixels Per Unit matches project standard (16)
- **Missing slices**: Re-open Sprite Editor and apply changes

### Collision Problems
- **No pickup**: Check Is Trigger is enabled
- **Wrong size**: Use Reset on Box Collider 2D component
- **Multiple triggers**: Ensure only one Box Collider 2D exists

### Inventory Integration
- **Can't drop**: Verify ItemManager has hoe prefab reference
- **Wrong icon**: Check item data has correct sprite assigned
- **Missing from inventory**: Confirm item data is properly linked

## Code Architecture Notes

The hoe collectible demonstrates the system's modular design:

```csharp
// Collectible components work together:
// 1. Sprite Renderer - Visual representation
// 2. Box Collider 2D (Trigger) - Pickup detection  
// 3. Item script - Data management
// 4. ItemData ScriptableObject - Configuration
```

This approach allows for easy creation of new collectible items by following the same pattern with different sprites and data configurations.