# Using the UI

The engine provides a comprehensive set of UI classes for creating graphical user interfaces that are rendered separately from the game. \n
These are:

- {RectButton} A normal button implementation
- {RoundRectButton} A button implementation with rounded corners
- {OvalButton} A button implementation that has the shape of ovals and circles

\n

- {RectCheckbox} A normal checkbox implementation
- {RoundRectCheckbox} A checkbox implementation with rounded corners
- {OvalCheckbox} A checkbox implementation that has the shape of ovals and circles

\n

- {Slider} A slider between two points
- {UPSCounter} A counter showing updates per seconds
- {TextField} A area where text can be written

\n

- {UIContainer} A container where multiple UI components can be managed
- {GUIContainer} A container where multiple UI components can be managed and where draw actions can be preformed

\n

All these UI components are organized around several key interfaces.

\n

---

\n

### Core Interfaces

The foundation of the UI system is built on two primary interfaces in the MenuInterface:

- {MenuInterface} The base interface for all menu elements that provides basic visibility control with {show()} and {hide()} methods.
- {MenuSetSize} An optional capability interface that allows elements to be resized with {setSize()} and {translateSize()} methods.
- {MenuSetPosition} An optional capability interface that enables positioning with {setPosition()} and {translatePosition()} methods.

\n

---

\n

### Container Classes

The UI system uses container classes to manage groups of UI elements:

- {UIContainer} A basic container that manages MenuInterface elements and provides methods to add items and control their visibility UIContainer.java.
- {GUIContainer} A graphical implementation of UIContainer that provides a drawing context for rendering the container itself.

\n

---

\n

### Usage Example

Here's how to use these UI classes in practice:

```java
// Create a container for UI elements
UIContainer settingsMenu = new UIContainer();

// Add UI elements to the container
Slider volumeSlider = new Slider(...);
RectCheckbox fullscreenToggle = new RectCheckbox(...);

settingsMenu.add(volumeSlider);
settingsMenu.add(fullscreenToggle);

// Show the menu
settingsMenu.show();
```

The system allows for flexible positioning and sizing of UI elements through the capability interfaces, enabling elements to be resized and moved as needed. The containers provide a convenient way to group related UI components and control their visibility together.

Each UI element can implement one or more of the optional capability interfaces, and you should check whether an element implements a capability before using it.

\n

---

# Creating your own UI elements

### Drawing UI Elements

For drawing operations the engine uses:

- {UIDrawable} - An interface that represents drawable UI elements, including layout options such as {CENTERED}, {TOP_ALIGNED}, etc. For a full list see: \*insert link to transforms.

- {UIDrawableAdapter} - A convenience class that provides a basic implementation of {UIDrawable}.

For a more detailed view on how to use the {(UI)Drawable} interface and {(UI)DrawableAdapter} class view the Drawing section of this wiki.

\n

---

\n

There are three methods when creating your own UI classes that the engine makes possible.

#### Method 1: Extending UIDrawableAdapter (Recommended)

The easiest way to create a custom UI element is to extend the {UIDrawableAdapter} class, which provides a basic implementation of the UIDrawable interface.

```java
public class CustomButton extends UIDrawableAdapter {
private int x, y, width, height;
private boolean isPressed = false;

    public CustomButton(EngineContext context) {
        super(context);
        // Set default position and size
        this.x = 100;
        this.y = 100;
        this.width = 150;
        this.height = 50;
    }

    @Override
    public void draw(Graphics g) {
        Graphics2D g2d = (Graphics2D) g;
        // Draw your custom button
        g2d.setColor(isPressed ? Color.GRAY : Color.LIGHT_GRAY);
        g2d.fillRect(x, y, width, height);

        g2d.setColor(Color.BLACK);
        g2d.drawRect(x, y, width, height);
        g2d.drawString("Custom Button", x + 10, y + 30);
    }

    // !!Example method!!
    // This will not make a button intractable
    public void setPressed(boolean pressed) {
        this.isPressed = pressed;
    }
}
```

\n

---

\n

#### Method 2: Implementing Interfaces Directly

For more control, you can implement the interfaces directly:

    For basic UI elements: Implement MenuInterface and add the required methods.
    For resizable elements: Implement MenuSetSize in addition to MenuInterface.
    For positioned elements: Implement MenuSetPosition in addition to MenuInterface.
    For drawable elements: Implement UIDrawable which extends Drawable.

Example of a Complete Custom UI Element:

```java
public class CustomSlider extends UIDrawableAdapter implements MenuInterface, MenuSetSize, MenuSetPosition {
private boolean visible = true;
private int x, y;
private int width, height;

    public CustomSlider(EngineContext context) {
        super(context);
    }

    @Override
    public void show() {
        visible = true;
    }

    @Override
    public void hide() {
        visible = false;
    }

    @Override
    public void setSize(int width, int height) {
        this.width = width;
        this.height = height;
    }

    @Override
    public void translateSize(int dWidth, int dHeight) {
        this.width += dWidth;
        this.height += dHeight;
    }

    @Override
    public void setPosition(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public void setPosition(Point position) {
        this.x = position.x;
        this.y = position.y;
    }

    @Override
    public void translatePosition(int dx, int dy) {
        this.x += dx;
        this.y += dy;
    }

    @Override
    public void draw(Graphics g) {
        // Your custom drawing logic would go here in
    }

}
```

\n

---

\n

#### Method 3: Extending another UI element

By extending already made UI element you don't have to implement you own click detection or other actions. This example will show one way to change the rendering for the {RectButton} class to add a border and text label:

```java
public class CustomColorButton extends RectButton {
    private Color backgroundColor;
    private Color highlightColor;

    // Constructor that calls the parent constructor
    public CustomColorButton(EngineContext context, int x, int y, int width, int height) {
        super(context, x, y, width, height);
        this.backgroundColor = Color.BLUE;
        this.highlightColor = Color.CYAN;
    }

    // Override the draw method to add custom drawing behavior
    @Override
    public void draw(Graphics g) {
        Graphics2D g2d = (Graphics2D) g;

        // Draw custom background
        if (isHovered) {
            g2d.setColor(highlightColor);
        } else {
            g2d.setColor(backgroundColor);
        }

        g2d.fillRoundRect(x, y, width, height, 10, 10);

        // Add custom border
        g2d.setColor(Color.BLACK);
        g2d.setStroke(new BasicStroke(2));
        g2d.drawRoundRect(x, y, width, height, 10, 10);

        // Draw text with custom styling
        g2d.setColor(Color.WHITE);
        g2d.setFont(new Font("Arial", Font.BOLD, 14));
        FontMetrics fm = g2d.getFontMetrics();
        int textWidth = fm.stringWidth(text);
        int textHeight = fm.getAscent();
        g2d.drawString(text, x + (width - textWidth) / 2,
                      y + (height + textHeight) / 2);
    }

    // Add a new method to change the background color
    public void setBackgroundColor(Color color) {
        this.backgroundColor = color;
    }

    // Add a new method to change the highlight color
    public void setHighlightColor(Color color) {
        this.highlightColor = color;
    }
}
```

### Key Points when Extending UI Elements:

- Override methods like draw() to add custom rendering behavior
- Call for example {super.draw(g)} inside {public void draw(Graphics g)} to render the original UI element at the same time you add your own rendering
- You don't need to re-implement interfaces that the original UI element already has implemented
