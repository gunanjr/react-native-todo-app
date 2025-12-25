# React Native Todo App - Setup & Run Guide

A feature-rich mobile To-Do application with user authentication, smart task sorting, and an elegant UI built with React Native CLI and TypeScript.

## 📱 Features

### Core Features
- ✅ **User Authentication**: Register and login with email/password
- ✅ **Task Management**: Create, view, complete, and delete tasks
- ✅ **Rich Task Details**: Title, description, date-time, deadline, and priority levels
- ✅ **Smart Sorting Algorithm**: Considers deadline proximity, priority, and creation time
- ✅ **Multiple Sort Options**: Smart, deadline, priority, date (ascending/descending)
- ✅ **Advanced Filtering**: All, pending, completed, and priority-based filters
- ✅ **State Management**: Redux Toolkit for efficient state handling
- ✅ **Data Persistence**: AsyncStorage for offline data storage
- ✅ **Modern UI/UX**: Clean, intuitive interface with smooth animations

### Bonus Features Implemented
- ✨ Smart sorting algorithm mixing time, deadline, and priority
- ✨ Task categorization by priority (High, Medium, Low)
- ✨ Multiple filtering options
- ✨ Overdue task detection and highlighting
- ✨ Visual priority indicators
- ✨ Task detail view with complete information
- ✨ Elegant, modern design with attention to UX

## 🚀 Prerequisites

Before running the app, ensure you have:

### macOS (for iOS development)
- Node.js (v18 or newer)
- Xcode (latest version) - for iOS
- CocoaPods - `sudo gem install cocoapods`
- Watchman - `brew install watchman`

### For Android development
- Node.js (v18 or newer)
- JDK 17 or newer
- Android Studio with Android SDK
- Android Virtual Device (AVD) or physical device

## 📦 Installation

1. **Navigate to the project directory:**
   ```bash
   cd TodoApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install iOS dependencies (macOS only):**
   ```bash
   cd ios && pod install && cd ..
   ```

## 🏃 Running the App

### iOS (macOS only)

1. **Start Metro bundler:**
   ```bash
   npm start
   ```

2. **In a new terminal, run iOS:**
   ```bash
   npm run ios
   ```
   
   Or to run on a specific simulator:
   ```bash
   npx react-native run-ios --simulator="iPhone 15 Pro"
   ```

### Android

1. **Start an Android emulator** or connect a physical device

2. **Start Metro bundler:**
   ```bash
   npm start
   ```

3. **In a new terminal, run Android:**
   ```bash
   npm run android
   ```

## 📁 Project Structure

```
TodoApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   └── TaskItem.tsx    # Individual task display component
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── screens/            # App screens
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── AddTaskScreen.tsx
│   │   └── TaskDetailScreen.tsx
│   ├── store/              # Redux state management
│   │   ├── index.ts        # Store configuration
│   │   ├── authSlice.ts    # Authentication state
│   │   └── tasksSlice.ts   # Tasks state with selectors
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   └── utils/              # Utility functions
│       ├── authService.ts  # Authentication logic
│       ├── taskSorting.ts  # Smart sorting algorithm
│       └── validation.ts   # Input validation
├── App.tsx                 # Root component
└── package.json
```

## 🎯 How to Use

### Getting Started

1. **Register an Account:**
   - Launch the app
   - Tap "Sign Up" on the login screen
   - Enter your email and password (min 6 characters)
   - Tap "Sign Up" to create your account

2. **Login:**
   - Enter your registered email and password
   - Tap "Login"

### Managing Tasks

1. **Create a Task:**
   - Tap the **+** button (bottom right)
   - Fill in:
     - **Title** (required)
     - **Description** (optional)
     - **Priority** (Low/Medium/High)
     - **Start Date & Time**
     - **Deadline**
   - Tap "Add Task"

2. **View Tasks:**
   - All tasks appear on the home screen
   - Overdue tasks are highlighted in red
   - Priority is shown with color indicators:
     - 🔴 Red = High Priority
     - 🟠 Orange = Medium Priority
     - 🟢 Green = Low Priority

3. **Complete a Task:**
   - Tap the checkbox next to any task
   - Completed tasks show with a checkmark and strikethrough

4. **Delete a Task:**
   - Tap the 🗑️ icon on any task
   - Confirm deletion in the alert

5. **View Task Details:**
   - Tap on any task card
   - View full details including all timestamps

### Sorting & Filtering

**Sort Options:**
- **🎯 Smart (Recommended)**: Algorithm considers deadline proximity (40%), priority (40%), and age (20%)
- **📅 Deadline**: Sort by nearest or farthest deadline
- **⚡ Priority**: High → Medium → Low
- **🕒 Date**: Oldest or newest first

**Filter Options:**
- All Tasks
- Pending Only
- Completed Only
- High/Medium/Low Priority

## 🧠 Smart Sorting Algorithm

The smart sorting feature uses a scoring system:

```typescript
Score = (Deadline Urgency × 0.4) + (Priority × 0.4) + (Age × 0.2)
```

**Deadline Urgency:**
- Overdue: 100 points
- Due today: 90 points
- Due in 1-3 days: 70 points
- Due in 3-7 days: 50 points
- Beyond 7 days: Decreasing score

**Priority Weights:**
- High: 90 points
- Medium: 60 points
- Low: 30 points

**Age Factor:**
- Older tasks get a slight boost (up to 20 points)

## 🎨 Design Highlights

- **Clean, Modern Interface**: Minimalist design with focus on usability
- **Color-Coded Priority System**: Visual indicators for quick scanning
- **Smooth Animations**: Native-feeling transitions and interactions
- **Responsive Layout**: Works on various screen sizes
- **Intuitive Icons**: Clear visual language throughout
- **Dark Mode Ready**: Prepared for dark mode implementation

## 🔧 Technical Details

### State Management
- **Redux Toolkit**: Efficient state management with slices
- **Selectors**: Memoized selectors for filtered and sorted data
- **AsyncStorage**: Persistent local storage for tasks and authentication

### Authentication
- Local authentication system using AsyncStorage
- Email/password validation
- Session persistence across app restarts
- Ready for Firebase integration

### Data Flow
1. User actions dispatch Redux actions
2. Reducers update the store
3. Selectors compute filtered/sorted data
4. AsyncStorage persists changes
5. UI updates reactively

## 🐛 Troubleshooting

### Common Issues

**Metro bundler issues:**
```bash
npm start -- --reset-cache
```

**iOS build fails:**
```bash
cd ios && pod deintegrate && pod install && cd ..
```

**Android build fails:**
```bash
cd android && ./gradlew clean && cd ..
```

**Dependencies out of sync:**
```bash
rm -rf node_modules
npm install
```

## 📝 Code Quality

- ✅ **TypeScript**: Full type safety throughout the app
- ✅ **Comments**: Detailed JSDoc comments for all modules
- ✅ **Organized Structure**: Clear separation of concerns
- ✅ **Reusable Components**: DRY principles followed
- ✅ **Error Handling**: Comprehensive validation and error messages

## 🚀 Future Enhancements

Potential additions:
- Firebase Authentication integration
- Backend API with Node.js/Nest.js + MongoDB
- Push notifications for deadlines
- Task categories/tags
- Recurring tasks
- Task sharing between users
- Dark mode
- Biometric authentication
- Data sync across devices

## 📄 License

This project was created as an assignment to demonstrate React Native development skills.

---

**Built with ❤️ using React Native, TypeScript, Redux Toolkit, and modern best practices**
