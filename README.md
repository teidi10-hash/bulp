# Node-RED Smart Visual Bulb

A highly customizable, animated smart bulb widget for the Node-RED Dashboard.
Unlike standard static bulbs, this node provides full control over the visual appearance directly from the node settings.

## 🌟 Features

- **Unlimited Colors:** Use a built-in color palette to select exact HEX colors for ON/OFF states and glow effects.
- **Multiple Shapes:** Switch instantly between different bulb styles (Classic, Square, Retro).
- **Glow Effect:** Beautiful, adjustable CSS-based glowing effect for dashboard UI.
- **Plug & Play:** Simply send `msg.payload = true` or `false` to toggle the state.

## ⚙️ Configuration

Inside the node properties, you can customize:

1. **Style:** Choose the physical shape of the bulb.
2. **ON Color:** The color of the bulb when activated.
3. **OFF Color:** The color of the bulb when deactivated.
4. **Glow Intensity:** How far the light spreads (shadow radius).

## 🚀 Installation

Add this node to your Node-RED palette and drag the "smart-bulb" node onto your flow. Connect an inject node or physical switch to control it.
