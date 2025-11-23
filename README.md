# Lab 6 - Context API

React Native Expo project demonstrating the use of Context API for managing language and theme preferences in a fantasy paragraph game.

## Features

- **Welcome Screen**: Allows users to select:
  - Language: English or Polish
  - Theme: Light or Dark
  - Both selections are independent

- **Fantasy Game**: Interactive paragraph-based adventure game with 6 chapters

- **Context API Implementation**: 
  - Centralized state management for language and theme
  - Dynamic content loading from JSON translations
  - Theme-based color schemes

## Project Structure

```
lab6/
├── contexts/
│   └── AppContext.tsx      # Context API for language and theme
├── screens/
│   ├── WelcomeScreen.tsx   # Welcome screen with settings
│   └── GameScreen.tsx      # Fantasy game screen
├── data/
│   └── translations.json   # Language translations (EN/PL)
├── App.tsx                 # Main app component
└── package.json
```

## Installation

```bash
cd lab6
npm install
```

## Running the App

```bash
npm start
```

Then press:
- `a` for Android
- `i` for iOS
- `w` for Web

## Implementation Details

This project implements **approach (b)** from the requirements:
- One set of screens with dynamically loaded language content
- Translations stored in JSON format
- Context API manages both language and theme state
- All UI elements adapt to selected language and theme

## Technologies

- React Native
- Expo
- TypeScript
- Context API

