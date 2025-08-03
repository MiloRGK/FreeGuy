# Part 3: Character Movement - Theory

## Movement Goals

Before jumping into code, we need to define what we want to achieve:

- **Goal**: Make our 2D sprite move on screen in response to player input
- **Behavior**: Character moves in the correct direction based on input
  - Left button press = character moves left
  - Right button press = character moves right
  - And so on for all directions

## Understanding Position and Movement

### Thinking in Coordinates

Let's imagine our character "Tom" as a point on a graph:
- **Tom's Position**: (0, 0)
- **Target (Coin) Position**: (10, 0)

**Question**: How do we move Tom from (0, 0) to (10, 0)?

**Answer**: Add 10 to Tom's X coordinate
- Current X: 0
- Add: 10
- New X: 10

### The Teleportation Problem

If we simply add 10 to Tom's position, he would **teleport** instantly. We want **gradual movement** over time instead.

## Introducing Speed

### Speed Definition
**Speed = Distance / Time**

Examples:
- Cars: Miles per hour
- Unity Characters: Meters per second (Unity measures distance in meters)

**Example Speed**: 2 meters per second

### Movement Equation (X-axis only)

```
P_n = P_c + (speed × time)
```

Where:
- **P_n** = New position (X coordinate)
- **P_c** = Current position (X coordinate)
- **speed** = Character's movement speed
- **time** = Change in time since last frame (Delta Time)

### Adding Direction

To move left instead of right, we change the sign:

**Move Right**: `P_n = P_c + (speed × time)`
**Move Left**: `P_n = P_c - (speed × time)`

The **+** or **-** represents the **direction** of movement.

## 2D Movement: Adding the Y-Axis

### The Problem
Top-down 2D games need movement in four directions:
- Left/Right (X-axis)
- Up/Down (Y-axis)

### Example: Diagonal Movement
Moving Tom from (0, 0) to (10, 7) requires changes to both:
- **X coordinate**: 0 → 10 (add 10)
- **Y coordinate**: 0 → 7 (add 7)

We could handle X and Y separately, but there's a better way: **Vectors**.

## Vector Mathematics

### What is a Vector?
In Unity, every GameObject has a **position vector** containing:
- **X component**: Horizontal position
- **Y component**: Vertical position

**Mathematical Definition**: A vector has both **direction** and **magnitude**.

### Vector Addition
Add two vectors by adding their components:

```
Vector1 + Vector2 = (x₁ + x₂, y₁ + y₂)
```

Example:
- Vector1: (2, 3)
- Vector2: (1, 4)
- Result: (3, 7)

## Direction Vectors

### Normalized Vectors
Unity provides input as **normalized vectors**:
- Values are scaled between 0 and 1
- Direction is determined by the **signs** of X and Y components

### Common Direction Vectors

| Direction | Vector | Explanation |
|-----------|--------|-------------|
| **Left** | (-1, 0) | Negative X = left |
| **Right** | (1, 0) | Positive X = right |
| **Up** | (0, 1) | Positive Y = up |
| **Down** | (0, -1) | Negative Y = down |

### Understanding Screen Coordinates
Think of your screen as a graph:
- **Negative X**: Left side of screen
- **Positive X**: Right side of screen
- **Negative Y**: Down (bottom of screen)
- **Positive Y**: Up (top of screen)

## Final Movement Equation

### Vector-Based Movement
```
V_n = V_c + (V_d × speed × deltaTime)
```

Where:
- **V_n** = New position vector
- **V_c** = Current position vector  
- **V_d** = Direction vector (from input)
- **speed** = Movement speed (meters/second)
- **deltaTime** = Time since last frame

### Why This Works
1. **V_c**: Tells us where we are now
2. **V_d**: Tells us which direction to move
3. **speed**: Tells us how fast to move
4. **deltaTime**: Makes movement frame-rate independent

## Key Concepts Summary

1. **Position**: Where the character is in world space
2. **Direction**: Which way the character should move
3. **Speed**: How fast the character moves
4. **Delta Time**: Makes movement smooth across different frame rates
5. **Vectors**: Combine X and Y movement into a single calculation

## Next Steps

In the next tutorial, we'll implement this theory in code:
- Create a character controller script
- Handle player input
- Apply the movement equation
- Get our character actually moving!

---

*This is Part 3 of the "How to Make a 2D RPG in Unity" tutorial series by Jacquelynne.*