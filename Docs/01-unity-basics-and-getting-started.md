# Part 1: Unity Basics and Getting Started

## Introduction

Welcome to How to Make a 2D RPG in Unity! This is the first part of a comprehensive tutorial series that will guide you through creating a complete RPG game from start to finish.

### Series Goals
- Create basic mechanics (dialog system, character movement)
- Develop story and characters
- Build a complete RPG experience with 30-60 minutes of gameplay
- Learn problem-solving skills specific to RPG development

## Unity Setup

### Requirements
- **Unity Version**: 2020.3.25f1 (Latest Long-Term Support)
- This version will be supported long-term with no breaking changes
- Other versions may work but settings/features might differ

### Creating Your Project
1. Open Unity Hub
2. Create new 2D project
3. Name: "2D RPG" (or your preferred name)
4. Save location: Desktop/2D RPG folder

## Unity Interface Overview

### Hierarchy Tab (Left Panel)
- Lists all GameObjects in your current scene
- Right-click to create new objects (e.g., sprites, squares)
- Select objects to manipulate them
- Manages scene organization

### Scene View (Center Panel)
Main workspace for manipulating objects in your scene.

#### Movement Tools
- **Move Tool (W)**: Drag handles to move objects
  - Red handle: X-axis movement
  - Green handle: Y-axis movement  
  - Blue square: Move on both X and Y axes

#### Rotation Tools
- **Rotate Tool (E)**: Rotate objects on different axes
  - Red circle: X-axis rotation
  - Green circle: Y-axis rotation
  - Blue circle: Z-axis rotation (most used in 2D)

#### Scale Tools
- **Scale Tool (R)**: Resize objects
  - Individual axis scaling
  - Uniform scaling using center handle
  - Negative values create mirrored sprites

#### Transform Tool (T)
- Combined tool with resize and reposition capabilities
- Useful for 2D games and UI elements
- Alternative to individual scale/move tools

### Camera Navigation
- **Pan**: Right-click + drag to move around scene
- **Zoom**: Mouse scroll wheel
- **2D Mode**: Keep enabled for 2D development (prevents 3D camera rotation)

### Game View
- Shows what the player will see through the camera
- Displays camera's field of view
- Use alongside Scene view for real-time feedback

### Inspector (Right Panel)
Shows detailed information about selected GameObjects.

#### Transform Component
- **Position**: Object's location in world space (X, Y, Z)
- **Rotation**: Object's orientation on each axis
- **Scale**: Object's size (1 = normal, 0.5 = half, 2 = double, negative = flipped)

#### Sprite Renderer Component
- Makes sprites visible in the scene
- Color tinting options
- Material and sorting options

#### Add Component Button
- Access to all available components
- Categories: Physics 2D, Animation, Audio, etc.
- Custom scripts will appear here when created

### Project View (Bottom Panel)
- File browser for all project assets
- Organize with folders (Scripts, Assets, Animations, etc.)
- Currently contains default "Scenes" folder with "SampleScene"

### Console Tab
- Displays code output and error messages
- Essential for debugging
- Shows custom debug logs from scripts

## Testing Your Game

### Play Mode
- **Play Button**: Test your scene in the editor
- Starts from currently open scene
- Simulates actual gameplay
- Exit Play Mode to return to editing

## Next Steps

In the next video, we'll cover:
- Setting up character controller
- Finding free game assets
- Customizing your RPG

### Recommended Practice
Before moving on, try:
- Adding sprites to your scene
- Changing sprite colors
- Experimenting with transform tools
- Adding a Rigidbody2D component to see physics in action

---

*This is Part 1 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*