# Using the UI

The engine provides a comprehensive set of UI classes for creating graphical user interfaces. \n
These are:

- {RectButton}
- {RoundRectButton}
- {OvalButton}
\n
- {RectCheckbox}
- {RoundRectCheckbox}
- {OvalCheckbox}
\n
- {Slider}
- {UIContainer}
- {UPSCounter}
- {TextField}

The main UI components are organized around several key interfaces.
### Core Interfaces

The foundation of the UI system is built on two primary interfaces in the MenuInterface:

    {MenuInterface} - The base interface for all menu elements that provides basic visibility control with show() and hide() methods MenuInterface.java.

    {MenuSetSize} - An optional capability interface that allows elements to be resized with setSize() and translateSize() methods MenuInterface.java.

    {MenuSetPosition} - An optional capability interface that enables positioning with setPosition() and translatePosition() methods MenuInterface.java.

### Container Classes

The UI system uses container classes to manage groups of UI elements:

    {UIContainer} - A basic container that manages MenuInterface elements and provides methods to add items and control their visibility UIContainer.java.

    {GUIContainer} - A graphical implementation of UIContainer that provides a drawing context for rendering UI elements GUIContainer.java. It extends UIContainer and implements the UIDrawable interface, making it suitable for drawing operations.

Drawable UI Elements

For drawing operations, SwingSet_Engine uses:

    UIDrawable - An interface that represents drawable UI elements, including layout options such as CENTERED, TOP_ALIGNED, etc. UIDrawable.java

    UIDrawableAdapter - A convenience class that provides a basic implementation of UIDrawable UIDrawableAdapter.java.

Usage Example

Here's how to use these UI classes in practice:
java
Collapse
Save
Copy
1
2
3
4
5
6
7
8
9
10
11
12
// Create a container for UI elements
UIContainer settingsMenu = new UIContainer();

// Add UI elements to the container
Slider volumeSlider = new Slider(...);
RectCheckbox fullscreenToggle = new RectCheckbox(...);

settingsMenu.add(volumeSlider);
settingsMenu.add(fullscreenToggle);

// Show the menu
settingsMenu.show();

The system allows for flexible positioning and sizing of UI elements through the capability interfaces, enabling elements to be resized and moved as needed. The containers provide a convenient way to group related UI components and control their visibility together.

For graphical rendering, GUIContainer provides the necessary infrastructure to display UI elements with a custom drawing action that can be set using the setCustomDrawAction() method GUIContainer.java.

Each UI element can implement one or more of the optional capability interfaces, and callers should check whether an element implements a capability before using it MenuInterface.java.