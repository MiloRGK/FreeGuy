# Part 20: Theory of Events

## Overview
This tutorial covers the theoretical foundation for refactoring the inventory system using the Observer design pattern and C# events. Rather than implementing code, this video prepares developers with the conceptual knowledge needed for creating event-driven, loosely coupled systems in Unity.

## Learning Objectives
- Understand the Observer design pattern and its benefits
- Learn C# event fundamentals and syntax
- Explore delegates and their role in event handling
- Understand EventArgs and custom event data
- Prepare for inventory system refactoring using events

## Why Refactor?

### Current Code Problems
The existing codebase is becoming "spaghetti code" with several issues:
- **Tight Coupling**: Scripts are heavily interdependent
- **Manual UI Updates**: Inventory UI doesn't refresh automatically when items change
- **Complex Manager Systems**: Clunky UIManager and InventoryUI interactions
- **Scalability Issues**: Difficult to extend for new features (chests, shops, NPCs)

### Refactoring Goals
1. **Component-Based Inventory**: Make inventory a component that can be attached to any GameObject
2. **Universal Application**: Player inventory, chest inventory, shop inventory all use the same system
3. **Automatic UI Updates**: Inventory changes trigger immediate UI refreshes
4. **Event-Driven Architecture**: Reduce dependencies through observer pattern
5. **Improved Responsiveness**: Real-time updates when picking up items with inventory open

## Observer Design Pattern

### Core Concept
The Observer pattern allows a **subscriber** to register and receive notifications from a **provider**. This creates a one-to-many relationship where multiple objects can respond to changes in a single object.

### Key Components

#### Provider (Subject)
- **Role**: Sends notifications when state changes
- **In Our System**: Inventory component
- **Responsibility**: Notifies when items are added, removed, or changed

#### Observer (Subscriber)
- **Role**: Listens for notifications and responds accordingly
- **In Our System**: InventoryUI script
- **Responsibility**: Updates UI when inventory changes

### Observer Pattern Flow
```
1. Observer registers with Provider
   ↓
2. Observer says: "I'm listening for changes"
   ↓
3. Provider experiences state change
   ↓
4. Provider notifies all registered Observers
   ↓
5. Observers receive notification and update accordingly
```

### Benefits of Observer Pattern
- **Loose Coupling**: Provider doesn't need to know about specific observers
- **Scalability**: Multiple observers can listen to the same provider
- **Maintainability**: Changes to one component don't affect others
- **Flexibility**: Easy to add or remove observers without changing provider code

## C# Events Fundamentals

### What is an Event?
An **event** is a message sent by an object to signal the occurrence of an action. The action can be:
- **User Interaction**: Button clicks, input handling
- **Programming Logic**: Property changes, state transitions
- **Game Events**: Item pickup, inventory changes, character death

### Event Terminology

#### Event Sender
- **Definition**: The object that raises (triggers) the event
- **Our Example**: Inventory component
- **Responsibility**: Detects when something changes and fires the event

#### Event Receiver
- **Definition**: The object that handles the event
- **Our Example**: InventoryUI script
- **Responsibility**: Responds to the event notification

### Event Declaration Syntax
```csharp
public class Inventory : MonoBehaviour
{
    // Event declaration using 'event' keyword
    public event EventHandler Change;
    
    // Method to raise the event (protected virtual pattern)
    protected virtual void OnChange()
    {
        Change?.Invoke(this, EventArgs.Empty);
    }
}
```

### Event Naming Conventions
- **Event Name**: Descriptive of what happened (e.g., `Change`, `ItemAdded`, `HealthChanged`)
- **Event Handler Method**: Prefix with "On" (e.g., `OnChange`, `OnItemAdded`)
- **Method Signature**: Should be `protected virtual` to allow inheritance

## Delegates Explained

### What is a Delegate?
A **delegate** is a type that holds references to methods with specific signatures. Think of it as a "type-safe function pointer" or callback mechanism.

### Delegate Characteristics
- **Type Safety**: Can only reference methods that match its signature
- **Multicast**: Can hold references to multiple methods
- **Return Type**: Specifies what the referenced methods should return
- **Parameters**: Defines what parameters the methods should accept

### Common Event Delegates

#### EventHandler Delegate
```csharp
public delegate void EventHandler(object sender, EventArgs e);
```
- **Use Case**: Events that don't need custom data
- **Parameters**: 
  - `object sender`: The object that raised the event
  - `EventArgs e`: Basic event information (or EventArgs.Empty)

#### EventHandler<T> Generic Delegate
```csharp
public delegate void EventHandler<T>(object sender, T e) where T : EventArgs;
```
- **Use Case**: Events that need custom data
- **Parameters**:
  - `object sender`: The object that raised the event
  - `T e`: Custom event data (must inherit from EventArgs)

### Multicast Capability
Delegates can reference multiple methods simultaneously:
```csharp
// Multiple UI components can listen to the same event
inventory.Change += inventoryUI.OnInventoryChange;
inventory.Change += toolbarUI.OnInventoryChange;
inventory.Change += audioManager.OnInventoryChange;
```

## Event Data (EventArgs)

### Purpose of EventArgs
EventArgs classes carry additional information from the event sender to event handlers. This allows observers to make informed decisions about how to respond.

### Built-in EventArgs
- **EventArgs**: Base class with no additional data
- **EventArgs.Empty**: Static instance for events with no data
- **Specialized Classes**: .NET provides many specific EventArgs types

### Custom EventArgs
When you need to pass specific information, create custom EventArgs classes:

```csharp
public class InventoryEventArgs : EventArgs
{
    public ItemData Item { get; }
    public int Quantity { get; }
    public InventoryChangeType ChangeType { get; }
    
    public InventoryEventArgs(ItemData item, int quantity, InventoryChangeType changeType)
    {
        Item = item;
        Quantity = quantity;
        ChangeType = changeType;
    }
}

public enum InventoryChangeType
{
    ItemAdded,
    ItemRemoved,
    ItemQuantityChanged
}
```

### EventArgs Naming Convention
Follow .NET naming patterns:
- **Pattern**: `[ClassName]EventArgs`
- **Examples**: 
  - `InventoryEventArgs`
  - `InventoryChangedEventArgs`
  - `ItemPickupEventArgs`

### When to Use Different EventArgs
- **EventArgs.Empty**: No additional data needed
- **Custom EventArgs**: Need specific information about what changed
- **Specialized EventArgs**: Use .NET built-ins when appropriate

## Event Handlers

### Event Handler Definition
An **event handler** is a method that responds to an event. It must match the signature of the event's delegate.

### Event Handler Method Signature
For EventHandler events:
```csharp
private void OnInventoryChange(object sender, EventArgs e)
{
    // sender: The inventory that changed
    // e: Event data (EventArgs.Empty in this case)
    
    RefreshUI();
}
```

For EventHandler<T> events:
```csharp
private void OnInventoryChange(object sender, InventoryEventArgs e)
{
    // sender: The inventory that changed  
    // e: Custom event data with specific information
    
    switch (e.ChangeType)
    {
        case InventoryChangeType.ItemAdded:
            ShowItemAddedFeedback(e.Item);
            break;
        case InventoryChangeType.ItemRemoved:
            ShowItemRemovedFeedback(e.Item);
            break;
    }
    
    RefreshUI();
}
```

### Subscribing to Events
```csharp
public class InventoryUI : MonoBehaviour
{
    private Inventory playerInventory;
    
    void Start()
    {
        playerInventory = FindObjectOfType<Inventory>();
        
        // Subscribe to the event
        playerInventory.Change += OnInventoryChange;
    }
    
    void OnDestroy()
    {
        // Always unsubscribe to prevent memory leaks
        if (playerInventory != null)
        {
            playerInventory.Change -= OnInventoryChange;
        }
    }
    
    private void OnInventoryChange(object sender, EventArgs e)
    {
        RefreshInventoryDisplay();
    }
}
```

## Implementation Planning

### Component Architecture
The refactored system will include:

#### Inventory Component
- **Attachable**: Can be added to any GameObject
- **Universal**: Same component for players, chests, shops, NPCs
- **Event-Driven**: Fires events when contents change
- **Data Management**: Handles adding, removing, and organizing items

#### UI Components
- **InventoryUI**: Displays inventory contents, responds to inventory events
- **ToolbarUI**: Shows selected items, listens for inventory changes
- **ChestUI**: Future chest interface using same event system

### Event Flow Design
```
Item Pickup
    ↓
Inventory.AddItem()
    ↓
OnChange() event fired
    ↓
Multiple UI components receive notification
    ↓
UI updates automatically
```

### Benefits of New Architecture
1. **Automatic Updates**: UI refreshes immediately when inventory changes
2. **Multi-Observer Support**: Multiple UI elements can respond to same event
3. **Component Reusability**: Same inventory component works for all entities
4. **Loose Coupling**: UI doesn't need direct references to inventory
5. **Extensibility**: Easy to add new observers (audio, effects, analytics)

## Advanced Event Concepts

### Memory Management
- **Subscribe**: Use `+=` to add event handlers
- **Unsubscribe**: Use `-=` to remove event handlers
- **Cleanup**: Always unsubscribe in OnDestroy() to prevent memory leaks

### Event Safety
```csharp
protected virtual void OnChange()
{
    // Safe event invocation (null-conditional operator)
    Change?.Invoke(this, EventArgs.Empty);
}
```

### Inheritance Considerations
- **Virtual Methods**: Allow derived classes to override event behavior
- **Base Class Calls**: Derived classes should call base.OnChange()
- **Event Accessibility**: Consider making events protected in base classes

## Common Pitfalls and Solutions

### Memory Leaks
**Problem**: Forgetting to unsubscribe from events
**Solution**: Always unsubscribe in OnDestroy() or when object is disabled

### Null Reference Exceptions
**Problem**: Invoking events without null checking
**Solution**: Use null-conditional operator `?.` when invoking events

### Circular Dependencies
**Problem**: Objects subscribing to each other's events
**Solution**: Careful architecture design, consider mediator pattern for complex scenarios

### Performance Issues
**Problem**: Too many events firing too frequently
**Solution**: Batch updates, use coroutines for non-critical updates

## Next Steps

The next tutorial will implement this theoretical foundation by:
1. **Converting Inventory**: Making inventory a reusable component
2. **Implementing Events**: Adding Change event to inventory
3. **Updating UI Scripts**: Converting to event-driven updates
4. **Testing System**: Verifying automatic UI updates work correctly

## Key Takeaways

### Observer Pattern Benefits
- **Decoupling**: Reduces dependencies between components
- **Flexibility**: Easy to add new observers without changing subjects
- **Maintainability**: Cleaner, more organized code structure

### Event System Advantages
- **Automatic Updates**: UI responds immediately to data changes
- **Scalability**: Multiple components can respond to same events
- **Consistency**: Uniform way to handle state changes across the application

### Best Practices
- **Always Unsubscribe**: Prevent memory leaks by cleaning up event subscriptions
- **Use Null Checking**: Safely invoke events with null-conditional operators
- **Follow Naming Conventions**: Make code readable with consistent naming
- **Keep Handlers Simple**: Event handlers should be lightweight and focused

This theoretical foundation prepares developers for implementing a robust, event-driven inventory system that will scale well as the game grows in complexity.