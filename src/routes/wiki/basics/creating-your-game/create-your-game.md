# Creating your game

This guide explains how to properly extend the {Game.java} class and how to access the engines different components.

### Basic Setup

To create a new game, you need to extend the {Game} class and implement the abstract {init()} method. The {init()} method is called once after engine initialization and is where you should set up your game components:

```java
public class MyGame extends Game {
    public MyGame() {
        super("My Game", true); // Title and resizable flag
    }
    
    @Override
    protected void init() {
        // Initialize your game components here
        // This is called after engine initialization
    }
}
```

#### Key Components Available

The {Game} class provides access to several core components:

- {state} Contains engine configuration and runtime properties 
- {context} Collections for rendering, updating 
- {panel} Main rendering JPanel with rendering functionality 
- {frame} The JFrame containing the rendering panel 
- {keys} Keyboard input handler 
- {mouse} Mouse input handler 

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

### Example Implementation
```java
public class ExampleGame extends Game {

    public static int highscore = 0;
    public EngineState state;

    public ExampleGame() {
        super("Example Game", true);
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
}
```

