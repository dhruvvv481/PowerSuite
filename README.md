# PowerSuite 🚀

PowerSuite is a modular, high-performance productivity collection for Windows power users, inspired by Microsoft PowerToys. It provides a unified command center for advanced system utilities, designed with a focus on Fluent Design, low-latency execution, and modular architecture.

## ✨ Core Utilities

- **FancyZones**: A powerful window manager that allows you to create complex layouts to snap your windows into precise grids.
- **Power Launcher**: A high-speed command palette (Alt + Space) to launch any application, file, or search query instantly.
- **Keyboard Manager**: Remap keys and create custom global shortcuts to streamline your workflow.
- **PowerRename**: A bulk file renaming tool with support for Regular Expressions (Regex) and advanced formatting.
- **Color Picker**: A system-wide pipette tool that captures colors from any pixel on your screen in HEX, RGB, CMYK, and HSL formats.
- **Image Resizer**: Quickly resize batches of images directly from the File Explorer shell.
- **Screen Ruler**: Measure screen objects in pixels with automatic edge detection.
- **Power Awake**: Keep your computer awake on demand, overriding system sleep settings without changing your power plan.
- **Clipboard History**: A secure, encrypted history of your recently copied text, images, and code snippets.

## 🏗️ Architecture

PowerSuite is built on a high-performance, modular infrastructure:

- **Core Runner**: A centralized background process that orchestrates module lifecycles, global hotkey registration, and system tray integration.
- **Modular DLL System**: Every utility is an independent module loaded dynamically by the runner, ensuring system stability even if a single module fails.
- **IPC Architecture**: Communicates via asynchronous named pipes using Unicode JSON for seamless interaction between the settings UI and the background runner.
- **Fluent UI**: Built with a modern Windows App SDK aesthetic, featuring Mica material effects, responsive density-adaptive layouts, and high-contrast support.

## 🛠️ Performance & Security

- **Mica Backdrop**: Applies hardware-accelerated translucent materials for a native Windows feel.
- **Encrypted Storage**: Sensitive clipboard data and settings are stored using system-level encryption.
- **Diagnostic Transparency**: Real-time logging (via spdlog) and IPC status monitoring available directly in the Advanced Settings.

## 🚀 Getting Started

Launch the PowerSuite application to access the Settings Dashboard. From there, you can enable or disable individual modules, configure global hotkeys, and fine-tune performance settings.

---

*Built with PowerSuite Engine v0.81.4 Stable.*
