# Part 18: Using the Hoe to Plow a Tile

## Overview
This tutorial implements tool requirement functionality, making it so players must hold a hoe in their toolbar to interact with and plow ground tiles. This involves refactoring interaction logic across multiple scripts and establishing communication between the toolbar and inventory systems.

## Learning Objectives
- Refactor interaction logic from TileManager to Player script
- Create selected slot functionality for toolbar management
- Implement tool requirement checking before tile interactions
- Establish communication between ToolbarUI and Inventory systems
- Debug and test multi-script interactions

## Scripts Required
This tutorial requires working with four interconnected scripts:
1. **Player.cs** - Main interaction logic and tool checking
2. **TileManager.cs** - Tile name retrieval functionality
3. **ToolbarUI.cs** - Selected slot management for toolbar
4. **Inventory.cs** - Selected slot tracking and communication

## Player Script Modifications

### Adding TileManager Reference
To avoid repeatedly accessing `GameManager.instance`, we'll cache the reference:

```csharp
private TileManager tileManager;

void Start()
{
    tileManager = GameManager.instance.tileManager;
}
```

### Refactoring Update Function
Modify the interaction logic to include null checking and tool validation:

```csharp
void Update()
{
    // Existing input handling code...
    
    if (tileManager != null)
    {
        // Get the tile name at the interaction position
        string tileName = tileManager.GetTileName(position);
        
        // Check if we got a valid tile name
        if (!string.IsNullOrWhiteSpace(tileName))
        {
            // Check if it's an interactable tile AND we have the right tool
            if (tileName == "interactable" && 
                inventoryManager.toolbar.selectedSlot.itemName == "Hoe")
            {
                tileManager.SetInteracted(position);
            }
        }
    }
}
```

**Important Note**: The tile name might be "Interactable" (uppercase I) in your project if you followed earlier tutorials. Use whatever naming convention matches your tilemap setup.

### Removing Old Logic
Delete the old `IsInteractable()` function as we're moving this responsibility to the Player script:

```csharp
// Remove this function entirely
// private bool IsInteractable() { ... }
```

## TileManager Script Updates

### Adding GetTileName Function
Create a new public function to retrieve tile names at specific positions:

```csharp
public string GetTileName(Vector3Int position)
{
    // Check if interactableMap exists to avoid null reference exceptions
    if (interactableMap != null)
    {
        // Get the tile at the specified position
        TileBase tile = interactableMap.GetTile(position);
        
        // If we found a tile, return its name
        if (tile != null)
        {
            return tile.name;
        }
    }
    
    // Return empty string if no tile found or map doesn't exist
    return "";
}
```

### Renaming Variables for Clarity
Update the tile reference name for better code readability:

1. Right-click on `interactedTile` variable
2. Select **Rename** (or press Ctrl+R+R)
3. Change name to `plowedTile` or `plowTile`
4. This automatically updates all references in the script

**Don't forget**: After renaming in code, you'll need to reassign the tile in the GameManager's TileManager component in Unity Inspector.

## Inventory Script Enhancements

### Adding Selected Slot Property
Add a public property to track the currently selected slot:

```csharp
public class Inventory : MonoBehaviour
{
    [System.Serializable]
    public class Slot
    {
        // Existing slot implementation...
    }
    
    // Add this new property
    public Slot selectedSlot;
    
    // Existing inventory code...
}
```

### Creating Slot Selection Function
Add a function to handle slot selection from the toolbar:

```csharp
public void SelectSlot(int index)
{
    // Validate that slots exist and index is valid
    if (slots != null && slots.Count > 0 && index < slots.Count)
    {
        selectedSlot = slots[index];
    }
}
```

## ToolbarUI Script Modifications

### Updating Slot Selection Logic
Modify the existing `SelectSlot` function to communicate with the inventory:

```csharp
public void SelectSlot(int index)
{
    // Existing highlight logic...
    if (slots != null && slots.Count > index)
    {
        // Update visual highlighting
        if (currentSelectedSlot != null)
        {
            currentSelectedSlot.isSelected = false;
        }
        
        slots[index].isSelected = true;
        currentSelectedSlot = slots[index];
        
        // NEW: Notify inventory of selection
        GameManager.instance.player.inventoryManager.toolbar.SelectSlot(index);
    }
}
```

### Optional Convenience Function
To avoid typing indices in Unity Inspector events, you can add this overload:

```csharp
public void SelectSlot(SlotUI slotUI)
{
    SelectSlot(slotUI.slotIndex);
}
```

This allows you to drag slot UI components directly into the OnClick events instead of typing numbers.

## Unity Inspector Setup

### GameManager Configuration
After renaming the tile variable, reassign it in the Inspector:

1. Select **GameManager** in the hierarchy
2. Find the **TileManager** component
3. Locate the **Plowed Tile** field (formerly Interacted Tile)
4. Drag the appropriate tile from **Sprites** → **Tile Palettes**
5. Or click the circle icon and select from the list

### Toolbar Event Setup
For each toolbar slot's button component:

1. Add the **ToolbarUI** script to the OnClick event
2. Choose `SelectSlot(int)` function
3. Enter the appropriate index (0, 1, 2, etc.)

**Alternative**: Use the `SelectSlot(SlotUI)` overload and drag the SlotUI component directly.

## Testing and Validation

### Test Sequence
1. **Start Play Mode**: Ensure no compilation errors
2. **Pick up Hoe**: Walk into a hoe collectible to add it to inventory
3. **Move to Toolbar**: Drag the hoe from inventory to toolbar
4. **Select Slot**: Click on the toolbar slot containing the hoe
5. **Test Interaction**: Try to plow a tile - should work
6. **Test Without Tool**: Select an empty slot, try to plow - should not work

### Debug Validation
Add temporary debug logs to verify the system:

```csharp
// In Player script, inside the tool check
if (tileName == "interactable")
{
    string currentTool = inventoryManager.toolbar.selectedSlot?.itemName ?? "None";
    Debug.Log($"Attempting to plow with tool: {currentTool}");
    
    if (currentTool == "Hoe")
    {
        Debug.Log("Plowing successful!");
        tileManager.SetInteracted(position);
    }
    else
    {
        Debug.Log("Need a hoe to plow!");
    }
}
```

## Architecture Overview

### Script Communication Flow
The tool requirement system creates this communication chain:

```
Player Input → Player.Update() 
    ↓
Check TileManager.GetTileName()
    ↓
Validate ToolbarUI.selectedSlot
    ↓
Execute TileManager.SetInteracted()
```

### Data Flow Diagram
```
ToolbarUI.SelectSlot() 
    ↓
Inventory.SelectSlot() 
    ↓
Updates selectedSlot property
    ↓
Player reads selectedSlot.itemName
    ↓
Compares with required tool
```

## Common Issues and Solutions

### Issue: Tile name doesn't match
**Problem**: `tileName == "interactable"` fails
**Solution**: Check your tilemap - the name might be "Interactable" (uppercase I)

### Issue: Hoe not detected in toolbar
**Problem**: `selectedSlot.itemName` returns null or wrong value
**Solution**: Verify the hoe's ItemData has `itemName` set to "Hoe"

### Issue: Toolbar selection doesn't work
**Problem**: Clicking toolbar slots doesn't update selection
**Solution**: Ensure OnClick events are properly configured with correct indices

### Issue: Plowed tile not reassigned after rename
**Problem**: TileManager component shows "None" for plowed tile
**Solution**: Manually reassign the tile in GameManager's TileManager component

## Code Refactoring Notes

### Current Architecture Limitations
The instructor acknowledges this implementation has some architectural issues:

- **Tight Coupling**: Scripts are heavily interdependent
- **GameManager Dependency**: Many scripts access GameManager.instance
- **Public Properties**: Some properties are public for convenience rather than good design

### Future Refactoring Opportunities
Planned improvements for later tutorials:
- **Encapsulation**: Convert public properties to private with accessor methods
- **Event System**: Reduce direct script dependencies with event-driven communication
- **Interface Separation**: Create clearer boundaries between systems
- **Dependency Injection**: Reduce GameManager.instance usage

## Performance Considerations

### Optimization Tips
- **Cache References**: Store frequently accessed components in Start()
- **Null Checking**: Always validate objects before accessing properties
- **String Comparisons**: Consider using string constants or enums instead of magic strings
- **Update Frequency**: Move non-frame-dependent logic out of Update() when possible

## Extension Possibilities

This foundation enables future tool-based interactions:
- **Different Tools**: Watering can for watered tiles, pickaxe for mining
- **Tool Durability**: Tools breaking after extended use
- **Tool Upgrading**: Better tools with enhanced capabilities
- **Crafting Requirements**: Multiple tools needed for complex interactions

## Troubleshooting Checklist

Before testing, verify:
- [ ] TileManager reference is set in Player.Start()
- [ ] GetTileName function is implemented in TileManager
- [ ] SelectSlot function is implemented in Inventory
- [ ] ToolbarUI calls inventory SelectSlot on selection
- [ ] Hoe ItemData has correct itemName ("Hoe")
- [ ] Plowed tile is reassigned in GameManager Inspector
- [ ] Toolbar OnClick events are configured with correct indices

## Success Criteria

The implementation is working correctly when:
1. **Tool Required**: Cannot plow without hoe in selected toolbar slot
2. **Tool Sufficient**: Can plow when hoe is selected in toolbar
3. **Selection Feedback**: Toolbar visually shows selected slot
4. **Consistent Behavior**: Tool requirement works across all interactable tiles
5. **No Errors**: No null reference exceptions or compilation errors

This tutorial establishes the foundation for tool-based gameplay mechanics, creating a more engaging and strategic farming experience where players must manage their tools effectively.