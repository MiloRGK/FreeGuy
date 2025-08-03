# Part 6: Farm Layout

## Planning Your Level

### Step 1: Design on Paper
Before jumping into Unity, spend 5-10 minutes sketching your farm layout on paper. Consider including:

- **House**: Player's home base
- **Road/Paths**: Navigation routes  
- **Crops**: Farming areas
- **Water Source**: Wells, ponds, or rivers
- **Terrain Features**: Hills, cliffs for visual interest

### Example Layout Elements
The tutorial creator included:
- House with accessible door
- Winding road system
- Designated crop growing areas
- Water source for irrigation
- Hills and cliffs for visual appeal

## Setting Up Player Physics

### Step 1: Add Player Collider
1. Select **Player** GameObject in Hierarchy
2. **Add Component** → **Box Collider 2D**
3. **Resize collider** by clicking and dragging edges to fit sprite
4. Collider should cover the character's body area

### Step 2: Add Rigidbody for Physics
1. **Add Component** → **Rigidbody 2D**
2. **Important**: Set **Gravity Scale** to **0**
   - Prevents player from falling in 2D top-down game
3. Under **Constraints**, check **Freeze Rotation Z**
   - Prevents player from spinning when hitting colliders

## Creating Tilemaps

### Understanding Tilemaps
**Tilemaps** are Unity components that store and handle 2D tiles for creating levels efficiently.

### Step 1: Create Background Tilemap
1. Right-click in Hierarchy → **2D Object** → **Tilemap** → **Rectangular**
2. This creates a **Grid** GameObject with **Tilemap** child
3. Rename the Tilemap child to **"Background"**
4. **Purpose**: Base layer to prevent gaps/holes in level

### Step 2: Create Ground Tilemap
1. **Duplicate** the Background tilemap
2. Rename duplicate to **"Ground"**
3. **Purpose**: Terrain features like paths, cliffs with transparency

### Layer Organization
```
Grid
├── Background (solid base layer)
└── Ground (terrain features with transparency)
```

## Setting Up Tile Palette

### Step 1: Open Tile Palette Window
1. In Scene tab, click **"Open Tile Palette"** (bottom right)
2. Dock the Tile Palette window next to Inspector for easy access

### Step 2: Create New Palette
1. Click **"Create New Tile Palette"**
2. Name: **"Background Tiles"**
3. Create new folder: **"Tile Palettes"** in Sprites folder
4. Save palette there

## Importing Background Tiles

### Step 1: Import Sprite Sheet
1. In Sprites folder: Right-click → **Import New Asset**
2. Navigate to your background tiles/sprite sheet
3. Select and import

### Step 2: Configure Sprite Settings
1. Select imported sprite sheet
2. **Sprite Mode**: Change to **"Multiple"**
3. **Pixels Per Unit**: Set to **16** (or match your tile size)
4. **Filter Mode**: Set to **"Point (no filter)"**
5. **Compression**: Set to **"None"**
6. Click **Apply**

### Step 3: Slice Sprite Sheet
1. Click **"Sprite Editor"**
2. Click **"Slice"**
3. **Type**: Grid By Cell Size
4. **Pixel Size**: 16 x 16 (match your tiles)
5. Click **"Slice"**, verify results, then **"Apply"**

### Step 4: Add Tiles to Palette
1. Expand sprite sheet to see individual tiles
2. **Select all background sprites**
3. **Drag into Tile Palette window**
4. Save tile data to **Tile Palettes** folder

## Tile Palette Tools

### Navigation Controls
- **Zoom**: Mouse scroll wheel
- **Pan**: Right-click + drag
- Study your tile layout before building

### Painting Tools

#### Paint Brush
- **Purpose**: Paint individual tiles
- **Usage**: Click to paint single tiles
- **Best for**: Detail work, small areas

#### Box Tool  
- **Purpose**: Fill rectangular areas quickly
- **Usage**: Click and drag to create rectangle
- **Best for**: Large flat areas, backgrounds

#### Eyedropper
- **Purpose**: Select existing tiles from scene
- **Usage**: Click on placed tile to select it
- **Best for**: Matching existing tiles

#### Eraser
- **Purpose**: Remove painted tiles
- **Usage**: Like paintbrush but removes tiles
- **Best for**: Corrections, creating gaps

#### Paint Bucket
- **Purpose**: Fill enclosed irregular areas
- **Usage**: Click inside bounded area to fill
- **Best for**: Filling complex shapes

**Practice Time**: Experiment with each tool before continuing!

## Building Your Level

### Step 1: Scale Player Appropriately
If player appears too small compared to tiles:
1. Select **Player** GameObject
2. Set **Scale** to **2, 2, 2** (X, Y, Z)

### Step 2: Create Background Layer
1. Select **Background** tilemap in Hierarchy
2. Using **Paint Brush** or **Box Tool**:
   - Paint rectangle outline for farm boundaries
   - Use **Paint Bucket** to fill interior areas
   - Create solid grass base covering desired area

### Step 3: Add Terrain Features
1. Select **Ground** tilemap
2. Paint your designed level:
   - Roads and paths
   - Cliff edges
   - Water features
   - Terrain variations

**Practice Time**: Take time to paint your complete level design!

## Adding Buildings

### Step 1: Import Building Sprites
1. Sprites folder: Right-click → **Import New Asset**
2. Navigate to building sprite sheet
3. Import and configure:
   - **Pixels Per Unit**: 16
   - **Sprite Mode**: Multiple
   - **Filter Mode**: Point (no filter)  
   - **Compression**: None
   - **Apply** changes

### Step 2: Slice Building Sprites
1. Open **Sprite Editor**
2. **Automatic Slicing**: Click "Slice" for auto-detection
3. **Manual Slicing** for problem areas:
   - Click and drag to create selection box
   - Adjust edges by dragging corners/edges
   - Ensure each building is properly isolated

### Step 3: Place House in Scene
1. Expand building sprite sheet
2. **Drag desired house** into Scene
3. **Position** where you want the player's house
4. **Add Component** → **Polygon Collider 2D**
   - Automatically matches building shape

## Fixing Rendering Order

### Sprite Sorting
If house appears behind player:
1. **Player Visuals**: Set **Order in Layer** to **3**
2. **House**: Set **Order in Layer** to **2**
3. Higher numbers render in front

## Collision Refinement

### Adjusting House Collider
The auto-generated collider may be too large:
1. Select house GameObject
2. Edit **Polygon Collider 2D** points
3. **Adjust shape** so player can get closer to door
4. Remove collision from door area if desired

### Player Movement Issues
If player jitters against colliders or rotates unexpectedly:

#### Fix Rotation
1. Select **Player**
2. **Rigidbody 2D** → **Constraints**
3. Check **"Freeze Rotation Z"**

#### Fix Jitter (Movement Timing)
The jitter occurs because movement happens before collision detection.

**Problem**: `Update()` runs before physics calculations
**Solution**: Use `FixedUpdate()` for movement

### Updated Movement Script

```csharp
using UnityEngine;

public class Movement : MonoBehaviour
{
    public float speed;
    public Animator animator;
    
    // Store direction for use across functions
    private Vector3 direction;
    
    void Update()
    {
        // Get input (keep in Update for responsiveness)
        float horizontal = Input.GetAxisRaw("Horizontal");
        float vertical = Input.GetAxisRaw("Vertical");
        
        // Store direction
        direction = new Vector3(horizontal, vertical, 0);
        
        // Animate (keep in Update)
        AnimateMovement(direction);
    }
    
    void FixedUpdate()
    {
        // Move in FixedUpdate (runs with physics)
        transform.position += direction * speed * Time.fixedDeltaTime;
    }
    
    void AnimateMovement(Vector3 direction)
    {
        if (animator != null)
        {
            if (direction.magnitude > 0)
            {
                animator.SetBool("IsMoving", true);
                animator.SetFloat("Horizontal", direction.x);
                animator.SetFloat("Vertical", direction.y);
            }
            else
            {
                animator.SetBool("IsMoving", false);
            }
        }
    }
}
```

### Key Changes Explained

1. **Private direction variable**: Stores input for use in both Update and FixedUpdate
2. **Input stays in Update()**: Keeps input responsive
3. **Movement in FixedUpdate()**: Aligns with physics calculations
4. **Time.fixedDeltaTime**: Proper time scaling for FixedUpdate

## Adding Terrain Colliders

### Step 1: Create Collider Organization
1. Create empty GameObject: **"Terrain Colliders"**
2. Set position to **(0, 0, 0)**
3. Create child empty GameObject for each collision area

### Step 2: Add Edge Colliders
1. Select child GameObject
2. **Add Component** → **Edge Collider 2D**
3. **Edit Collider**:
   - Click **"Edit Collider"** button
   - **Green squares** appear at line endpoints
   - **Drag endpoints** to position
   - **Click on line** to add new points
   - **Shape collider** to match terrain features

### Step 3: Fine-tune Collision Areas
- **Cliffs**: Prevent player from walking over edges
- **Water**: Block access to water areas
- **Boundaries**: Keep player within play area
- **Adjustment**: Move colliders slightly to allow closer approach

## Testing Your Level

### Final Checks
1. **Movement**: Player moves smoothly without jitter
2. **Collisions**: Player stops at appropriate boundaries
3. **Access**: Player can reach important areas (house door)
4. **Visual**: Proper sprite layering and rendering

### Common Issues

**Player too small**: Increase player scale
**Jittery movement**: Ensure movement is in FixedUpdate()
**Can't reach door**: Adjust house collider shape
**Wrong layering**: Check "Order in Layer" values

## Level Design Tips

1. **Player Scale**: Match character size to tile scale
2. **Collision Precision**: Fine-tune colliders for best gameplay
3. **Visual Hierarchy**: Use layering for proper depth
4. **Accessibility**: Ensure all important areas are reachable
5. **Performance**: Use efficient tile painting techniques

## Next Steps

In the next video, we'll create collectible items that get picked up when the player collides with them!

---

*This is Part 6 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*