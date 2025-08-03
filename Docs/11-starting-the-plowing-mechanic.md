# Part 11: Starting the Plowing Mechanic

## Overview

In this tutorial, we'll create the foundation for ground interaction mechanics that will support plowing, planting, and watering. We'll use tilemaps to define interactable areas and implement basic ground interaction with visual feedback.

## What We're Building

### Core System Components
1. **Tilemap-Based Interaction Areas**: Use tilemaps to define where players can interact
2. **Input Detection**: Spacebar to trigger ground interactions
3. **Visual Feedback**: Change ground tiles to show interaction (plowing effect)
4. **Extensible Foundation**: Framework for future planting/watering mechanics

### Why Use Tilemaps?
- **Easy Level Design**: Paint interaction areas visually
- **Efficient Collision Detection**: Fast position-based lookups
- **Flexible Boundaries**: Define complex interaction shapes
- **Visual Debugging**: See interaction areas in editor

## Setting Up Camera Follow

### Why Camera Follow First?
A following camera makes testing ground interactions much easier by allowing us to see more of the world as we move around.

### Step 1: Create Camera Follow Script
Create **CameraFollow.cs** in Scripts folder:

```csharp
using UnityEngine;

public class CameraFollow : MonoBehaviour
{
    [SerializeField] private Transform target;
    private Vector3 cameraOffset;
    
    void Start()
    {
        // Calculate initial offset between camera and target
        cameraOffset = transform.position - target.position;
    }
    
    void FixedUpdate()
    {
        // Update camera position to follow target
        transform.position = target.position + cameraOffset;
    }
}
```

### Why FixedUpdate?
- **Player Movement First**: Ensures player moves before camera updates
- **Smooth Following**: Consistent timing regardless of framerate
- **Physics Alignment**: Matches physics update cycle

### Step 2: Setup in Unity
1. **Drag CameraFollow script** onto **Main Camera**
2. **Drag Player** from Hierarchy into **Target** field
3. **Align positions**: Set both Player and Camera to same X,Y values (e.g., 0,0)
4. **Test**: Hit Play and move around - camera should follow smoothly

## Creating Interactable Ground System

### Step 1: Create Interactable Tilemap
1. **Right-click Grid** in Hierarchy → **2D Object** → **Tilemap** → **Rectangular**
2. **Rename** to **"Interactable Map"**
3. This tilemap defines where players can interact with ground

### Step 2: Import Interactable Sprite
1. **Download interactable sprite** (link in video description)
2. **Import to Sprites folder**: Right-click → Import New Asset
3. **Configure sprite settings**:
   - **Pixels Per Unit**: 64 (matches tile size)
   - **Apply** changes

### Step 3: Create Palette Tiles
1. **Open Tile Palette window**
2. **Drag sprite** into palette
3. **Save as**: "Interactable_Visible"
4. **Duplicate tile** → Rename to "Interactable"
5. **Edit Interactable tile**:
   - **Sprite Color**: Set Alpha to 0 (invisible)
   - This creates hidden interaction areas

### Why Two Tiles?
- **Visible Tile**: For level design - see where interactions are placed
- **Invisible Tile**: For gameplay - hidden interaction areas
- **Runtime Replacement**: Visible tiles become invisible during play

### Step 4: Paint Interaction Areas
1. **Select Interactable Map** tilemap
2. **Use paint brush** with visible interactable tile
3. **Paint areas** where you want ground interaction
4. **Save scene** when finished

## Creating the Tile Manager

### Purpose
The TileManager handles:
- Converting visible tiles to invisible at runtime
- Checking if positions are interactable
- Changing tiles when interacted with

### Step 1: Create TileManager Script
Create **TileManager.cs** in Scripts folder:

```csharp
using UnityEngine;
using UnityEngine.Tilemaps;

public class TileManager : MonoBehaviour
{
    [SerializeField] private Tilemap interactableMap;
    [SerializeField] private Tile hiddenInteractableTile;
    [SerializeField] private Tile interactedTile;
    
    void Start()
    {
        // Replace all visible tiles with invisible ones
        foreach (var position in interactableMap.cellBounds.allPositionsWithin)
        {
            interactableMap.SetTile(position, hiddenInteractableTile);
        }
    }
    
    public bool IsInteractable(Vector3Int position)
    {
        // Get tile at specified position
        Tile tile = interactableMap.GetTile(position) as Tile;
        
        // Check if tile exists and is interactable
        if (tile != null)
        {
            if (tile.name == "Interactable")
            {
                return true;
            }
        }
        return false;
    }
    
    public void SetInteracted(Vector3Int position)
    {
        // Change tile to show interaction (plowed state)
        interactableMap.SetTile(position, interactedTile);
    }
}
```

### Understanding the Code

#### Tile Replacement Loop
```csharp
foreach (var position in interactableMap.cellBounds.allPositionsWithin)
```
- **allPositionsWithin**: Gets every tile position in the tilemap
- **cellBounds**: The rectangular area containing all tiles
- **var**: Automatically determines type (Vector3Int)

#### Position Checking
```csharp
public bool IsInteractable(Vector3Int position)
```
- **Vector3Int**: Tilemap uses integer coordinates
- **GetTile**: Retrieves tile at specific position
- **Name Check**: Identifies tile type by name

## Setting Up Player Interaction

### Step 1: Add Input Detection to Player
In **Player.cs**, add Update function:

```csharp
void Update()
{
    // Check for interaction input
    if (Input.GetKeyDown(KeyCode.Space))
    {
        // Convert player position to tilemap coordinates
        Vector3Int position = new Vector3Int(
            (int)transform.position.x,
            (int)transform.position.y,
            0
        );
        
        // Check if current position is interactable
        if (GameManager.instance.tileManager.IsInteractable(position))
        {
            // Debug confirmation
            Debug.Log("Tile is interactable!");
            
            // Change tile to show interaction
            GameManager.instance.tileManager.SetInteracted(position);
        }
    }
}
```

### Why Convert to Vector3Int?
- **Float vs Int**: Transform positions use floats, tilemaps use integers
- **Tile Alignment**: Each tile occupies one integer coordinate
- **Casting**: `(int)` converts float to integer (rounds down)

### Step 2: Add TileManager to GameManager
In **GameManager.cs**, add:

```csharp
[Header("Managers")]
public ItemManager itemManager;
public TileManager tileManager; // Add this

void Awake()
{
    // ... existing singleton code ...
    
    // Get manager components
    itemManager = GetComponent<ItemManager>();
    tileManager = GetComponent<TileManager>(); // Add this
}
```

## Creating Plowed Ground Visual

### Step 1: Import Plowed Tile Sprite
1. **Download plowed tile sprite** (link in video description)
2. **Import to Sprites folder**
3. **Configure settings**:
   - **Pixels Per Unit**: 16
   - **Filter Mode**: Point (no filter)
   - **Compression**: None
   - **Apply** changes

### Step 2: Create Plowed Tile
1. **Drag sprite** into Tile Palette
2. **Save to tile palette folder**
3. **Name**: "Summer_Plowed"

## Final Setup in Unity

### Step 1: Add TileManager to GameManager
1. **Select Game Manager** GameObject
2. **Add Component** → **TileManager** script

### Step 2: Connect References
1. **Drag Interactable Map** from Hierarchy into Interactable Map field
2. **Find Interactable tile** in Tile Palettes folder
3. **Drag Interactable tile** into Hidden Interactable Tile field
4. **Drag Summer_Plowed tile** into Interacted Tile field

### Step 3: Adjust Rendering Order (if needed)
If interactable tiles aren't visible in Scene view:
1. **Select Interactable Map**
2. **Tilemap Renderer** → **Order in Layer**: 3 (or higher)

## Testing the System

### Step 1: Basic Functionality Test
1. **Hit Play**
2. **Move to painted interaction area**
3. **Press Spacebar**
4. **Verify**:
   - Console shows "Tile is interactable!"
   - Ground tile changes to plowed appearance

### Step 2: Boundary Testing
1. **Move to non-interactable areas**
2. **Press Spacebar**
3. **Verify**: No console message, no tile change

### Step 3: Visual Confirmation
1. **Stop Play mode**
2. **Check Scene view**: White interactable tiles should be visible
3. **Enter Play mode**: White tiles should disappear
4. **Interact with areas**: Should show plowed tiles

## Understanding the Complete System

### Data Flow
1. **Input Detection**: Spacebar pressed in Player.Update()
2. **Position Conversion**: Float coordinates → Integer tile coordinates
3. **Interaction Check**: TileManager.IsInteractable() checks tile type
4. **Visual Update**: TileManager.SetInteracted() changes tile sprite
5. **Feedback**: Debug log confirms successful interaction

### Tilemap Coordinate System
- **World Coordinates**: Player position in world space (floats)
- **Tile Coordinates**: Grid-based positions (integers)
- **Conversion**: Cast world position to integers for tile lookup

### Performance Considerations
- **Efficient Lookup**: Tilemap.GetTile() is very fast
- **Minimal Processing**: Only check interaction when spacebar pressed
- **Local Scope**: Only affects single tile per interaction

## Key Programming Concepts

### Serialized Private Fields
```csharp
[SerializeField] private Tilemap interactableMap;
```
- **Private**: Can't be accessed from other scripts
- **SerializeField**: Visible in Unity Inspector
- **Best Practice**: Encapsulation with Unity editor access

### Position Type Conversion
```csharp
Vector3Int position = new Vector3Int((int)transform.position.x, (int)transform.position.y, 0);
```
- **Type Safety**: Explicit conversion prevents errors
- **Tilemap Requirement**: Integer coordinates for tile operations
- **Z-Value**: Always 0 for 2D tilemaps

### Manager Pattern
- **Centralized Control**: GameManager holds references to all managers
- **Easy Access**: `GameManager.instance.tileManager.Function()`
- **Organized Code**: Related functionality grouped together

## Next Steps Preview

In the next video, we'll:
- Create a hoe item for the inventory
- Add equipment system
- Require hoe to be equipped for plowing
- Extend interaction system for different tools

## Troubleshooting

### Common Issues

**Tiles not changing:**
- Check TileManager references are connected
- Verify tile names match exactly ("Interactable")
- Ensure player position conversion is correct

**Console errors:**
- Missing TileManager reference in GameManager
- Null tilemap references
- Incorrect tile type casting

**Visual issues:**
- Check Tilemap Renderer order in layer
- Verify sprite import settings
- Confirm tile palette setup

**Input not working:**
- Update function must be in Player script
- Check spacebar input detection
- Verify GameManager.instance is accessible

---

*This is Part 11 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*