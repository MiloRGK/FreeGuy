# Part 4: Character Movement - Code

## Creating the Movement Script

### Setting Up the Script
1. Navigate to your **Scripts** folder
2. Create a new **C# Script** called **"Movement"**
3. Double-click to open it in your code editor
4. Delete the default `Start()` and `Update()` functions

## Planning Our Code

### What We Want to Achieve
1. **Get input** from the player to know which direction to move
2. **Apply movement** in that direction
3. **Use speed** to make the character move smoothly over time

### What We Need Access To

#### Current Position
- Available through `transform.position`
- Built into every GameObject in Unity

#### Movement Speed
- We'll create a variable for this
- Allows us to control how fast the character moves

#### Delta Time
- Time passed since last frame
- Available through `Time.deltaTime`
- Makes movement frame-rate independent

## Coding the Movement System

### Step 1: Create Speed Variable

Add this at the top of your class:

```csharp
public float speed;
```

**Why `public float`?**
- `public`: We can adjust speed in the Inspector
- `float`: Allows decimal numbers (like 2.5)

### Step 2: Add Update Function

```csharp
void Update()
{
    // Movement code will go here
}
```

**Why Update()?**
- Runs once per frame
- Perfect for continuous input checking
- Called frequently for smooth movement

### Step 3: Get Player Input

#### Horizontal Input (Left/Right)
```csharp
float horizontal = Input.GetAxisRaw("Horizontal");
```

**What this does:**
- Returns values between -1 and 1
- Tied to A/D keys and Left/Right arrow keys
- -1 = Left, 0 = No input, 1 = Right

#### Vertical Input (Up/Down)
```csharp
float vertical = Input.GetAxisRaw("Vertical");
```

**What this does:**
- Returns values between -1 and 1  
- Tied to W/S keys and Up/Down arrow keys
- -1 = Down, 0 = No input, 1 = Up

### Step 4: Create Direction Vector

```csharp
Vector2 direction = new Vector2(horizontal, vertical);
```

**Why Vector2?**
- Combines X and Y movement into one object
- Easier to work with than separate variables
- Matches the math from our theory lesson

### Step 5: Apply Movement

#### The Problem: Vector Type Mismatch
```csharp
transform.position += direction; // This causes errors!
```

**Issue**: `transform.position` is Vector3, but `direction` is Vector2

#### The Solution: Convert to Vector3
```csharp
Vector3 direction = new Vector3(horizontal, vertical, 0);
```

**Why add 0 for Z?**
- We don't want to move in the Z direction in 2D games
- Keeps our character on the same Z plane as the camera

#### Final Movement Equation
```csharp
transform.position += direction * speed * Time.deltaTime;
```

**Breaking it down:**
- `direction`: Which way to move (Vector3)
- `speed`: How fast to move (units per second)
- `Time.deltaTime`: Makes movement frame-rate independent
- `+=`: Adds the result to current position

## Complete Movement Script

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Movement : MonoBehaviour
{
    public float speed;
    
    void Update()
    {
        // Get input
        float horizontal = Input.GetAxisRaw("Horizontal");
        float vertical = Input.GetAxisRaw("Vertical");
        
        // Create direction vector
        Vector3 direction = new Vector3(horizontal, vertical, 0);
        
        // Apply movement
        transform.position += direction * speed * Time.deltaTime;
    }
}
```

## Testing the Character Controller

### Setup in Unity
1. Return to Unity (wait for script to reload)
2. Select your **Player** GameObject
3. **Add Component** → Search for "Movement"
4. Set **Speed** value to **2** in the Inspector
5. Click **Play** button
6. Test with WASD keys or arrow keys

### Expected Behavior
- Character should move smoothly in all directions
- Movement should be consistent regardless of frame rate
- No teleporting or jerky motion

## Key Concepts Explained

### Input.GetAxisRaw vs Input.GetAxis
- **GetAxisRaw**: Returns immediate -1, 0, or 1 values
- **GetAxis**: Returns smoothed values with gradual changes
- We use **GetAxisRaw** for precise, responsive RPG movement

### Time.deltaTime
- **Purpose**: Makes movement speed consistent across different frame rates
- **Without it**: Character moves faster on high-FPS computers
- **With it**: Character moves at same speed regardless of FPS

### Vector Mathematics in Action
Our final equation implements the theory from the previous video:
```
New Position = Current Position + (Direction × Speed × Time)
```

## Troubleshooting

### Character Not Moving
- Check that the Movement script is attached to the Player GameObject
- Verify speed is set to a value greater than 0
- Make sure you're testing in Play mode

### Character Moving Too Fast/Slow
- Adjust the **speed** value in the Inspector
- Higher values = faster movement
- Lower values = slower movement

## Next Steps

In the next video, we'll add character animations so our character looks like they're actually walking when they move!

---

*This is Part 4 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*