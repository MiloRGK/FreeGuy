# Part 2: Setting up the Project

## Project Organization

### Creating Folder Structure
Before importing assets, create an organized folder structure in your Assets folder:

1. **Sprites** - All sprite assets and images
2. **Prefabs** - Saved GameObjects that can be reused
3. **Scripts** - All C# code files
4. **Animations** - Animation files and controllers
5. **Audio** - Sound effects and music
6. **Resources** - Fonts and special Unity resources

Right-click in Assets folder → Create → Folder to create each folder.

## Finding Game Assets

### Recommended Asset Sources

#### Itch.io
- Search: "free top down asset characters"
- **Cozy People Asset Pack**: $4 commercial license, free for non-commercial
- **Bundle Deal**: $15.96 for multiple asset packs including farm, interiors, people, and fishing assets
- Many free options available with various licensing terms

#### Kenny.nl
- Completely free game assets
- Wide variety of top-down and roguelike tilesets
- Excellent resource for beginners
- No licensing restrictions

#### GameArt2D.com
- Mix of free and paid royalty-free assets
- Free "Freebies" section available
- Top-down 4-directional characters typically $10-18
- High-quality professional assets

### Asset Licensing Considerations
- **Free Non-Commercial**: Can't sell games made with these assets
- **Commercial License**: Usually small fee ($4-18) allows selling your game
- **Royalty-Free**: One-time purchase, use forever

## Importing Assets

### Basic Import Process
1. Navigate to Sprites folder in Unity
2. Right-click → Import New Asset
3. Alternative: Drag files directly from desktop into Unity
4. Select your downloaded character sprites

### Working with Sprite Sheets

#### Converting Single to Multiple Sprites
If your asset is a sprite sheet (multiple frames in one image):

1. Select the sprite in Project view
2. In Inspector, change **Sprite Mode** from "Single" to "Multiple"
3. Click **Sprite Editor** button
4. Click **Apply**
5. In Sprite Editor, click **Slice** for automatic cutting
6. Click **Apply** to save changes

The sprite should now show an arrow indicating multiple sub-sprites.

### Optimizing Pixel Art

For crisp pixel art rendering:

1. Select your main sprite sheet
2. In Inspector, scroll to **Filter Mode**
3. Change from "Bilinear" to **"Point (no filter)"**
4. Under **Default** tab, set **Compression** to **"None"**
5. Click **Apply**

This removes Unity's default smoothing/compression that makes pixel art look blurry.

## Setting up the Player Character

### Adjusting Sprite Scale

If your character appears too small:

1. Select the main sprite sheet (not individual frames)
2. Find **Pixels Per Unit** setting
3. Change from default "100" to match your sprite size:
   - 32x32 sprites = 32 pixels per unit
   - 16x16 sprites = 16 pixels per unit
4. Click **Apply**

### Camera Adjustments

To make your character more visible:

1. Select **Main Camera** in Hierarchy
2. In Inspector, find **Size** property
3. Reduce from default "5" to "2.5" or smaller
4. Smaller camera size = bigger character appearance

### Creating Player Hierarchy

#### Setting up Parent-Child Structure
1. Right-click in Hierarchy → Create Empty
2. Name it **"Player"**
3. Set Transform position to (0, 0, 0)
4. Drag your character sprite onto the Player object as a child
5. Rename the child sprite to **"Visuals"**

#### Final Hierarchy Structure
```
Player (Transform: 0, 0, 0)
└── Visuals (your character sprite)
```

#### Camera Positioning
- **Player**: Position (0, 0, 0)
- **Main Camera**: Position (0, 0, -10)
  - Camera must be at negative Z to see 2D objects
  - Never change camera Z from -10 in 2D games

## Why This Structure Matters

### Parent-Child Benefits
- **Player GameObject**: Contains all scripts and logic
- **Visuals GameObject**: Contains only the sprite renderer
- Scripts control the parent, visuals follow automatically
- Easy to swap character appearances
- Clean separation of logic and presentation

### Next Steps
In the next tutorial, we'll cover:
- Character movement programming
- Input handling theory
- Basic player controller implementation

---

*This is Part 2 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*