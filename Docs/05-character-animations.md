# Part 5: Character Animations

## Overview

In this tutorial, we'll set up character animations so our player looks like they're walking as they move around the world. We'll create four directional animations and use Unity's Animator system to blend between them.

## Creating Walk Animations

### Step 1: Prepare Animation Frames
1. Navigate to your **Sprites** folder
2. Identify your walk cycle frames (should have 4 directions)
3. We need to create **4 separate animations** for each direction

### Step 2: Create Animations
For each direction (Down, Up, Left, Right):

1. **Select all frames** for that direction (hold Ctrl/Cmd while clicking)
2. **Drag selected frames** into the Scene view
3. **Save Dialog** will appear:
   - Choose **Animations** folder
   - Name appropriately (e.g., "WalkDown", "WalkUp", etc.)
4. Repeat for all four directions

### Step 3: Clean Up Animation Controllers
1. Go to **Animations** folder
2. **Delete** the individual Animation Controllers that were auto-created
3. We'll create our own unified controller

## Setting Up the Animator Controller

### Step 1: Create Master Animation Controller
1. Right-click in **Animations** folder
2. Create → **Animator Controller**
3. Name it **"Player"**
4. Double-click to open **Animator Window**

### Step 2: Understanding the Animator
The **Animator Window** creates **Finite State Machines** for animations:
- **States**: Different animation states (idle, running, etc.)
- **Transitions**: Rules for switching between states
- **Parameters**: Variables that control transitions

## Creating Animation States

### Step 1: Create Idle State
1. Right-click in Animator → **Create State** → **Empty**
2. Rename to **"Idle"**
3. This represents our stationary animation
   - *Note: We don't have an idle animation in our asset pack, so we'll handle this later*

### Step 2: Create Run State (Blend Tree)
1. Right-click in Animator → **Create State** → **From New Blend Tree**
2. Rename to **"Run"**
3. This will handle all directional running animations

## Setting Up Parameters

### Create Boolean Parameter
1. Click **Parameters** tab (left side of Animator)
2. Click **+** sign → **Bool**
3. Name it **"IsMoving"**
4. This controls transition between idle and running

### Create Direction Parameters
1. Click **+** → **Float** → Name: **"Horizontal"**
2. Click **+** → **Float** → Name: **"Vertical"**
3. These control which direction animation to play

## Configuring Transitions

### Idle to Run Transition
1. Right-click **Idle** state → **Make Transition**
2. Click on **Run** state to connect
3. Select the **transition arrow**
4. In Inspector:
   - **Uncheck** "Has Exit Time"
   - Click **+** to add condition
   - Set condition: **IsMoving** equals **true**

### Run to Idle Transition
1. Right-click **Run** state → **Make Transition**
2. Click on **Idle** state to connect
3. Select the **transition arrow**
4. In Inspector:
   - **Uncheck** "Has Exit Time"
   - Click **+** to add condition
   - Set condition: **IsMoving** equals **false**

### Why Uncheck "Has Exit Time"?
- **With Exit Time**: Waits for animation to finish before transitioning
- **Without Exit Time**: Transitions immediately when condition is met
- We want responsive animations, so we uncheck this

## Setting Up the Blend Tree

### Step 1: Configure Blend Tree
1. **Double-click** the Run state to enter Blend Tree
2. Click on the **Blend Tree node**
3. In Inspector:
   - Change **Blend Type** from "1D" to **"Simple Directional 2D"**
   - Set **Parameters**: Horizontal (left field), Vertical (right field)

### Step 2: Add Motions
1. In **Motion List**, click **+** four times to add 4 motions
2. Drag animations into the motion slots:
   - **Motion 1**: WalkRight
   - **Motion 2**: WalkUp  
   - **Motion 3**: WalkLeft
   - **Motion 4**: WalkDown

### Step 3: Set Position Values
Configure the X/Y positions for each motion:

| Animation | X Position | Y Position |
|-----------|------------|------------|
| WalkRight | 1 | 0 |
| WalkUp | 0 | 1 |
| WalkLeft | -1 | 0 |
| WalkDown | 0 | -1 |

This creates a diamond pattern on the blend tree graph, allowing smooth transitions between directions.

## Connecting the Animator to the Player

### Step 1: Add Animator Component
1. Select **Player** → **Visuals** (child object) in Hierarchy
2. **Add Component** → **Animator**
3. Drag **Player** Animator Controller into **Controller** field

### Step 2: Why Visuals Object?
- **Player** (parent): Contains movement logic
- **Visuals** (child): Contains sprite renderer and animations
- This separation keeps code and visuals organized

## Updating the Movement Script

### Step 1: Add Animator Reference
Add this variable to your Movement script:

```csharp
public Animator animator;
```

### Step 2: Call Animation Function
In the `Update()` function, after calculating direction:

```csharp
// After movement code
AnimateMovement(direction);
```

### Step 3: Create AnimateMovement Function
Add this function to your Movement script:

```csharp
void AnimateMovement(Vector3 direction)
{
    // Check if animator reference exists
    if (animator != null)
    {
        // Check if we're moving
        if (direction.magnitude > 0)
        {
            // We're moving
            animator.SetBool("IsMoving", true);
            
            // Set direction parameters for blend tree
            animator.SetFloat("Horizontal", direction.x);
            animator.SetFloat("Vertical", direction.y);
        }
        else
        {
            // We're not moving
            animator.SetBool("IsMoving", false);
        }
    }
}
```

### Understanding Vector Magnitude
- **Magnitude**: The length of a vector
- **Zero magnitude**: No movement (x=0, y=0)
- **Greater than zero**: Character is moving
- We use this to detect movement vs idle state

## Final Setup in Unity

### Step 1: Connect Animator Reference
1. Select **Player** GameObject
2. In **Movement** script component
3. Drag **Player → Visuals** into the **Animator** field

### Step 2: Test the Animation System
1. Hit **Play**
2. Move with WASD or arrow keys
3. Character should:
   - Play walking animation in correct direction
   - Return to idle (first frame of walk down) when stopped
   - Smoothly blend between directions

## Complete Movement Script with Animation

```csharp
using UnityEngine;

public class Movement : MonoBehaviour
{
    public float speed;
    public Animator animator;
    
    void Update()
    {
        // Get input
        float horizontal = Input.GetAxisRaw("Horizontal");
        float vertical = Input.GetAxisRaw("Vertical");
        
        // Create direction vector
        Vector3 direction = new Vector3(horizontal, vertical, 0);
        
        // Apply movement
        transform.position += direction * speed * Time.deltaTime;
        
        // Animate movement
        AnimateMovement(direction);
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

## Key Concepts Summary

1. **Blend Trees**: Smoothly blend between multiple animations based on parameters
2. **Finite State Machine**: System of states and transitions for animation control
3. **Parameters**: Variables that control animation transitions and blending
4. **Magnitude Check**: Used to detect if character is moving or idle
5. **Component Separation**: Keep movement logic separate from visual representation

## Next Steps

In the next video, we'll create a level for our character to explore!

---

*This is Part 5 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*