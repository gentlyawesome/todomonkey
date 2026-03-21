# 🍌 TodoMonkey

A simple, elderly-friendly todo app built with React Native for iOS.

## 📲 Download

<p align="center">
  <a href="https://apps.apple.com/us/app/todomonkey/id6760680401">
    <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" height="60">
  </a>
</p>

<p align="center">
  <strong>🎉 TodoMonkey is now available on the App Store!</strong><br>
  <em>Simple, accessible todo management designed specifically for seniors.</em>
</p>

---

## 🎯 Features

### **Elderly-Friendly Design**
- ✅ **Extra Large Text** - 20px base font (40% larger than standard)
- ✅ **Large Touch Targets** - 60x60px minimum (vs standard 44px)
- ✅ **High Contrast** - Yellow theme with WCAG AAA compliance
- ✅ **Simple Interface** - One screen, minimal cognitive load
- ✅ **Easy to Use** - Intuitive design that works for everyone
- ✅ **Haptic Feedback** - Tactile confirmation for all actions

### **Fun Elements**
- 🎉 Confetti celebrations when completing all todos
- 🐵 Encouraging messages ("Great job!", "You're amazing!")
- 🎨 Warm yellow color scheme
- ✨ Smooth animations

### **Core Functionality**
- ➕ Add todos with large text input
- ✅ Complete todos with celebrations
- 🗑️ Delete todos easily
- 💾 Local storage (no account needed)
- 🔒 Privacy-first (data never leaves device)
- ♾️ Unlimited todos

## 📸 Screenshots

<div align="center">
  <img src="screenshots/screenshot-1.png" alt="Empty state" width="200"/>
  <img src="screenshots/screenshot-2.png" alt="Active todos" width="200"/>
  <img src="screenshots/screenshot-3.png" alt="Completed todos" width="200"/>
  <img src="screenshots/screenshot-4.png" alt="Celebration" width="200"/>
</div>

<p align="center">
  <em>Clean interface • Easy-to-read list • Check off tasks • Celebrate success!</em>
</p>

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- Xcode 15.0+ (for iOS development)
- CocoaPods 1.14.0+
- iOS device or simulator

### Installation

```bash
# Navigate to project
cd TodoMonkey

# Install dependencies
npm install

# Install iOS dependencies
cd ios && pod install && cd ..

# Start Metro bundler
npm start

# Run on iOS (in new terminal)
npm run ios
```

### First-Time Setup

1. **Configure Xcode Signing**
   ```bash
   open ios/TodoMonkey.xcworkspace
   ```
   - Select TodoMonkey target
   - Go to "Signing & Capabilities"
   - Select your development team

2. **Run on Device**
   - Connect your iPhone via USB
   - Select your device in Xcode
   - Click Run button

## 📱 Usage

### Adding Todos

1. Type your todo in the large text field
2. Tap the green + button to add
3. Your todo appears in the list!

### Completing Todos

- Tap the checkbox next to any todo
- When all todos are complete, enjoy the celebration! 🎉

### Deleting Todos

- Tap the trash icon 🗑️ next to any todo
- Todo is immediately removed

## 🏗️ Project Structure

```
TodoMonkey/
├── src/
│   ├── components/      # UI components
│   │   ├── TodoItem.tsx
│   │   ├── TodoInput.tsx
│   │   ├── EmptyState.tsx
│   │   └── CelebrationOverlay.tsx
│   ├── screens/         # Screen components
│   │   └── HomeScreen.tsx
│   ├── services/        # Business logic
│   │   └── todoStorage.ts
│   ├── hooks/           # Custom hooks
│   │   └── useTodos.ts
│   ├── theme/           # Design system
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── index.ts
│   ├── types/           # TypeScript definitions
│   │   └── index.ts
│   └── utils/           # Utilities
│       ├── haptics.ts
│       └── encouragement.ts
├── ios/                 # iOS native code
└── App.tsx              # Root component
```

## 🎨 Design System

### Colors
- **Primary**: #FFD700 (Gold)
- **Success**: #228B22 (Forest Green)
- **Accent**: #8B4513 (Saddle Brown)
- **Background**: #FFFEF0 (Warm White)
- **Text**: High contrast for WCAG AAA compliance

### Typography
- **Base**: 20px (body text)
- **Medium**: 24px (emphasized text)
- **Large**: 28px (section headers)
- **XLarge**: 32px (screen titles)

### Spacing
- **Touch Targets**: 60x60px minimum
- **Padding**: 16-32px generous spacing
- **Margins**: 12-48px between elements

## 🔧 Development

### Running the App

```bash
# Start Metro
npm start

# Run on iOS
npm run ios

# Run on specific device
npm run ios -- --device "iPhone Name"

# Type checking
npx tsc --noEmit

# Linting
npm run lint
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch
```

## 📦 Dependencies

### Core
- react-native: 0.84.1
- react: 19.2.3
- typescript: 5.8.3

### Features
- @react-native-async-storage/async-storage - Local storage
- react-native-haptic-feedback - Haptic feedback
- react-native-confetti-cannon - Celebration confetti
- react-native-gesture-handler - Gesture support
- react-native-safe-area-context - Safe area handling

## 🎯 Architecture

### Design Patterns
- **Custom Hooks**: State management with `useTodos`
- **Service Layer**: Business logic in `todoStorage`
- **Component Composition**: Reusable UI components
- **Theme System**: Centralized design tokens
- **User-Friendly**: Intuitive design throughout

### Key Features
- **Unlimited Todos**: No artificial limits
- **Local-Only Storage**: Privacy-focused, no cloud sync
- **Haptic Feedback**: Tactile confirmation for all actions
- **Confetti Celebration**: Delightful animation when all todos complete
- **Elderly-Friendly**: Large fonts, big buttons, high contrast

## 🎯 Roadmap

### MVP (Current) ✅
- [x] Core todo functionality
- [x] Elderly-friendly UI
- [x] Easy-to-use interface
- [x] Celebrations
- [x] Unlimited todos
- [x] Local storage

### Future Features
- [ ] Settings screen (text size, sounds, haptics)
- [ ] In-app purchase (premium features)
- [ ] Custom themes
- [ ] Daily streak tracking
- [ ] iCloud sync (optional)
- [ ] iPad support
- [ ] Widgets

## 📄 License

Private - All rights reserved

## 👥 Target Audience

Adults aged 60+ who want a simple, accessible todo app with:
- Large, readable text
- Simple, uncluttered interface
- Easy-to-tap buttons
- Encouraging, positive feedback
- No complicated features

## 🆘 Troubleshooting

### Build Errors
- Clean build: `cd ios && rm -rf build && cd ..`
- Reinstall pods: `cd ios && pod install && cd ..`
- Reinstall node modules: `rm -rf node_modules && npm install`

### App Won't Run
- Check Xcode signing configuration
- Ensure development team is selected
- Try opening in Xcode: `open ios/TodoMonkey.xcworkspace`

### Confetti Not Showing
- Ensure all todos are completed
- Check that gesture handler is properly installed
- Try restarting the app

## 📞 Support

For issues or questions, check the docs/ folder for detailed information or contact support.

## 🏆 Why TodoMonkey?

TodoMonkey was designed specifically for elderly users who need:
- **Simplicity**: One screen, clear purpose
- **Easy to Use**: Large text, high contrast, intuitive interface
- **Encouragement**: Positive feedback and celebrations
- **Privacy**: All data stays on device
- **Reliability**: Simple, tested, no complex features

Perfect for seniors who want to stay organized without the complexity of modern apps!
