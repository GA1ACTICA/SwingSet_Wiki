# Creating your game

This guide explains how to properly extend the {Game} class and how to access the engines different components.

\n

---

\n

### Basic Setup

To create a new game, you need to extend the {Game} class and implement the abstract {init()} method. The {init()} method is called once after engine initialization and is where you should set up your game components:

```java
public class MyGame extends Game {
    public MyGame() {
        super("My Game", true); // Title and resizable flag
        // Or
        super("My Game", true, "pathToConfig"); // Title, resizable flag and path to json config
    }

    @Override
    protected void init() {
        // Initialize your game components here
        // This is called after engine initialization
    }

    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

\n

---

\n

#### Key Components Available

The {Game} class provides access to several core components:

- {state} Contains engine configuration and runtime properties
- {context} Collections for rendering, updating
- {panel} Main rendering JPanel with rendering functionality
- {frame} The JFrame containing the rendering panel
- {keys} Keyboard input handler
- {mouse} Mouse input handler

\n

---

\n

### Main Methods

#### Window Management

- {setWindowSize(width, height)} Sets the window dimensions
- {setFullscreen()} Switches to fullscreen mode
- {setWindowed(width, height)} Switches to windowed mode
- {getScreenDimension()} Gets the screen dimensions

#### Configuration

- {setBackgroundColor(Color color)} Changes the background color
- {setUpdatesPerSecond(int updatesPerSecond)} Sets the update rate
- {setViewportDimensions(int width, int height)} Sets the viewport dimensions

#### Game Control

- {exit()} Stops the application
- {onExit(Runnable onExit)} Sets a callback to run before exit

\n

---

\n

### Example Implementation

```java
public class MyGame extends Game {

    public static int highscore = 0;
    public EngineState state;

    public MyGame() {
        super("My triple-A game", true);
    }

    @Override
    protected void init() {
        this.state = state.data();
        // Set up game objects, load resources, etc.
        setBackgroundColor(Color.BLUE);
        setUpdatesPerSecond(30); // Default is 60

        onExit(() -> {
            System.out.println("Total highscore: " + ExampleGame.highscore);
        });
    }

    public static void main(String[] args) {
        new MyGame();
    }
}
```
