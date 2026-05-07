# 英検 Vocab Trainer

An interactive English vocabulary trainer for EIKEN (英検) exams, built with **React Native + Expo**.

## Features

- 📚 40+ frequency-prioritized words from 10 years of EIKEN data
- 🎯 4 grade levels: Grade 3, Pre-2, Pre-2+, Grade 2
- 🧠 Two quiz modes: multiple choice (4択) and fill-in-the-blank (穴埋め)
- 🔊 Text-to-speech pronunciation for every word
- 🍊 Oren character with XP progression system (5 levels)
- 👆 Swipe gestures to mark correct/wrong
- 📊 Per-grade accuracy stats and session results

## Project Structure

```
├── App.js                        # Root navigator (React Navigation)
├── app.json                      # Expo config
├── src/
│   ├── data.js                   # Vocabulary data, constants, helpers
│   ├── components/
│   │   ├── OrenCharacter.js      # Animated mascot
│   │   └── XPBar.js              # Animated XP progress bar
│   └── screens/
│       ├── DashboardScreen.js    # Home screen
│       ├── GradeSelectScreen.js  # Grade picker
│       ├── QuizScreen.js         # Quiz (MCQ + fill)
│       └── ResultsScreen.js      # Session results
```

## Branches

| Branch | Description |
|--------|-------------|
| `main` | Original Claude artifact (HTML snapshot) |
| `react-native` | React Native / Expo app ← **this branch** |

## Running the App

### On a physical device
1. Install [Expo Go](https://expo.dev/go) on your phone
2. `npm install`
3. `npx expo start`
4. Scan the QR code

### In the browser (web preview)
```bash
npm install
npx expo start --web
```
Then open port **8081** in the Ports tab (VS Code / Codespaces).
