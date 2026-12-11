# Overview

The engines configuration happens through the {EngineState} class where the actually data is stored in {EngineStateData} which is accessible with the {data()} method in {EngineState}.

\n

---

## EngineStateData Configuration Fields

The {EngineStateData} class contains various configuration fields that can be set through JSON or after the applications has started:

\n

---

\n

#### Basic Debug Settings

- {debug} Basic debug mode for minimal engine messages (default: false)
- {debugVerbose} Verbose debug mode for comprehensive terminal output (default: false)

\n

#### Performance Settings

- {updateInterval} Update interval for invoking Updatable#update(float) in nanoseconds (default: ~16666667 ns for 60 UPS)

\n

#### Window Settings

- {backgroundColor} Background color of the engine window (default: Color.WHITE)
- {width} Initial window width (default: 1000)
- {height} Initial window height (default: 1000)

\n

#### Viewport Settings

- {viewportWidth} Width of the viewport used by Drawable objects (default: 1000)
- {viewportHeight} Height of the viewport used by Drawable objects (default: 1000)

\n

---

\n

## Creating JSON Configuration Files

To create the JSON configuration file for the {EngineState}, you can create a JSON object with the following structure:

```json
{
  "debug": false,
  "debugVerbose": false,
  "updateInterval": 16666667,
  "backgroundColor": [255, 255, 255, 255], // rgba
  "width": 1000,
  "height": 1000,
  "viewportWidth": 1000,
  "viewportHeight": 1000
}
```

\n

---

\n

### Using JSON Configuration

```java
/*
* this code can be placed inside the init() method in your
* main class that extends the Game class
*/

// Import configuration from JSON file
state.importJson("config.json");

// Access the configuration data
EngineStateData config = state.data();

// Modify configuration if needed
config.debug = true;
config.viewportWidth = 1200;

// Export updated configuration back to JSON
state.exportJson("config_updated.json");
```

\n

---

\n

### JSON Serialization Details

The {JsonBacked} class uses {Gson} for JSON serialization and deserialization It includes special handling for Color objects through a custom {ColorAdapter} to ensure proper serialization.

The configuration system automatically handles:

- Creating JSON files when exporting
- Reading existing JSON files when importing
- Proper serialization of color objects
- Pretty-printing JSON output

\n

---

# Creating your own Custom JSON Serializable Classes

To create custom JSON serializable classes, you need to understand how the existing system works and apply those principles to your own classes.

### Understanding the Existing System

You use the JsonBacked base class that provides JSON serialization capabilities through Gson. This system demonstrates how to create classes that can be serialized to and from JSON.

\n

---

\n

### Steps to Create Custom JSON Serializable Classes

#### 1. Extend JsonBacked Base Class

Create your custom class by extending {JsonBacked}:

```java
public class CustomConfig extends JsonBacked<your_data_class> {
    public CustomConfig() {
        super(CustomConfigData.class, new CustomConfigData());
    }
}
```

\n

---

\n

#### 2. Define Your Data Class

Create a data class with fields that will be serialized:

```java
public class CustomConfigData {
    public String name = "DefaultName";
    public int value = 0;
    public boolean enabled = true;
    public List<String> items = new ArrayList<>();

    // Default constructor required for Gson
    public CustomConfigData() {}
}
```

\n

---

\n

### Example

Here's how to create a custom JSON serializable class based around a players data:

```java
import io.github.ga1actica.utils.jsonUtils.JsonBacked;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

public class PlayerConfig extends JsonBacked<PlayerConfigData> {
    public PlayerConfig() {
        super(PlayerConfigData.class, new PlayerConfigData());
    }

    // Optional convenience methods
    public void loadFromFile(String path) throws IOException {
        importJson(path);
    }

    public void saveToFile(String path) throws IOException {
        exportJson(path);
    }

    public PlayerConfigData getData() {
        return data();
    }

    class PlayerConfigData {
        public String playerName = "Player1";
        public int health = 100;
        public int score = 0;
        public List<String> inventory = new ArrayList<>();
        public boolean isAlive = true;

        // Default constructor required for Gson
        public PlayerConfigData() {}
    }
}
```

Usage Example:

```java
// Create instance
PlayerConfig playerConfig = new PlayerConfig();

// Load from JSON file
playerConfig.loadFromFile("player_config.json");

// Access data
PlayerConfigData playerData = playerConfig.getData();
System.out.println("Player: " + playerData.playerName);

// Modify data
playerData.health = 80;
playerData.score = 1500;

// Save back to JSON
playerConfig.saveToFile("player_config.json");
```
