# Cursor

The cursor system is managed by the {CursorManager} class, which handles setting and rendering cursors for the engine. All cursor definitions are stored in the {CursorType} class, which provides access to predefined cursors and allows for custom cursor creation.

\n

---

\n

### Using Built-in Cursors

The engine provides a variety of predefined cursors that can be used directly. These are defined as static fields in the {CursorType} class:

```java
// Using built-in cursors
CursorManager.setCursor(CursorType.DEFAULT);
CursorManager.setCursor(CursorType.POINTER);
CursorManager.setCursor(CursorType.CROSSHAIR);
CursorManager.setCursor(CursorType.WAIT);
```

\n

---

\n

### Creating Custom Cursors

Custom cursors can be created by defining a {CursorType} with a path to an image file and specifying a hotspot point:

```java
// Create a custom cursor with an image file
Point hotspot = new Point(12, 12); // Define the hotspot point
CursorType customCursor = new CursorType("path/to/custom_cursor.png", hotspot);
CursorManager.setCursor(customCursor);
```

\n

---

\n

### Animated Cursors

Animated cursors are supported by placing all image frames in a directory with a {meta.json} file that defines the animation sequence. The directory structure should follow this pattern:
cursors/
\tab my_animated_cursor/ \n
\tab \tab frame1.png \n
\tab \tab frame2.png \n
\tab \tab frame3.png \n
\tab \tab meta.json \n

The {meta.json} file should contain frame definitions with {image paths}, {durations}, and {hotspot} information:

```json
{
  "frames": [
    {
      "image": "frame1.png",
      "durationMs": 100,
      "hotspot": [12, 12]
    },
    {
      "image": "frame2.png",
      "durationMs": 100,
      "hotspot": [12, 12]
    }
  ]
}
```

Note that to use an animated cursor you simply create a new {CursorType} where the path points to a directory that contains the {meta.json} file instead of a static image. You also doesn't need top specify a hotspot in the constructor since it is derived from the meta.json file:

```java
// Set an animated cursor (using directory path)
CursorManager.setCursor(CursorType.PROGRESS); // Built-in animated cursor
// Or create a custom animated cursor
CursorType customAnimatedCursor = new CursorType("cursors/my_custom_cursor", null);
CursorManager.setCursor(customAnimatedCursor);
```

\n

---

\n

### Cursor Visibility Controls

You can control the cursor's visibility with these methods:

```java
// Hide the cursor
CursorManager.hide();

// Show the cursor
CursorManager.show();

// Check if cursor is visible
boolean isVisible = CursorManager.isVisible();
```

\n

---

\n

### Locking and Unlocking Cursors

To prevent the cursor from being changed by other parts of the application:

```java
// Lock the cursor to prevent changes
CursorManager.lockCursor();

// Unlock the cursor to allow changes
CursorManager.unlockCursor();
```

\n

---

\n

### Cursor Management Lifecycle

When initializing the engine, the CursorManager is automatically created and registered with the engine context. The manager handles hiding the system cursor and rendering the engine's own cursor instead.

\n

---

\n

### Built-in Cursor Types

The engine includes several built-in cursor types for common UI interactions:

- {DEFAULT} Standard arrow cursor
- {POINTER} Hand cursor (clickable elements)
- {CROSSHAIR} Crosshair for precise aiming
- {WAIT} Spinning circle for loading states
- {PROGRESS} Animated progress indicator
- {HELP} Question mark cursor
- {TEXT} I-beam for text selection
- {MOVE} Four-way arrow for dragging
- {RESIZE\_} cursors (N, S, E, W, NE, NW, SE, SW) for resizing windows
- {GRAB/GRABBING} For drag operations
- {ZOOM_IN/ZOOM_OUT} For zoom controls

A compleat list and previews can be found at \*insert link to javadoc cursor types
