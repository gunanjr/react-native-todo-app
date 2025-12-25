# Architecture Overview 🏗️

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         App.tsx                              │
│                    (Root Component)                          │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │            Redux Provider                           │    │
│  │                                                     │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │      SafeAreaProvider                         │ │    │
│  │  │                                               │ │    │
│  │  │    ┌─────────────────────────────────────┐   │ │    │
│  │  │    │      AppNavigator                    │   │ │    │
│  │  │    │   (Navigation Container)             │   │ │    │
│  │  │    │                                      │   │ │    │
│  │  │    │  ┌────────────┐  ┌──────────────┐  │   │ │    │
│  │  │    │  │   Auth     │  │   Main       │  │   │ │    │
│  │  │    │  │   Stack    │  │   Stack      │  │   │ │    │
│  │  │    │  └────────────┘  └──────────────┘  │   │ │    │
│  │  │    └─────────────────────────────────────┘   │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## Navigation Flow

### Authentication Stack (Not Authenticated)
```
┌──────────────┐       ┌──────────────┐
│    Login     │◄─────►│   Register   │
│    Screen    │       │    Screen    │
└──────────────┘       └──────────────┘
```

### Main Stack (Authenticated)
```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│     Home     │──────►│   Add Task   │       │  Task Detail │
│    Screen    │       │    Screen    │       │    Screen    │
│              │       │   (Modal)    │       │              │
│  - Task List │       │              │       │  - Full Info │
│  - Sort/Filter       │  - Form      │       │  - Timestamps│
│  - FAB       │       │  - Date      │       │  - Priority  │
│  - Logout    │       │  - Priority  │       │              │
└──────────────┘       └──────────────┘       └──────────────┘
       │                                              ▲
       └──────────────────────────────────────────────┘
                   Tap on task card
```

## State Management (Redux)

```
┌─────────────────────────────────────────────────────────┐
│                    Redux Store                           │
│                                                          │
│  ┌────────────────────┐    ┌─────────────────────────┐ │
│  │   Auth Slice       │    │     Tasks Slice         │ │
│  │                    │    │                         │ │
│  │  - user            │    │  - tasks[]              │ │
│  │  - isAuthenticated │    │  - loading              │ │
│  │  - loading         │    │  - error                │ │
│  │  - error           │    │  - sortBy               │ │
│  │                    │    │  - filterBy             │ │
│  │  Actions:          │    │                         │ │
│  │  - loginSuccess    │    │  Actions:               │ │
│  │  - logout          │    │  - addTask              │ │
│  │  - setLoading      │    │  - updateTask           │ │
│  │                    │    │  - deleteTask           │ │
│  │                    │    │  - toggleTaskStatus     │ │
│  │                    │    │  - setSortBy            │ │
│  │                    │    │  - setFilterBy          │ │
│  │                    │    │                         │ │
│  │                    │    │  Selectors:             │ │
│  │                    │    │  - selectFiltered       │ │
│  │                    │    │    AndSortedTasks       │ │
│  └────────────────────┘    └─────────────────────────┘ │
│                                                          │
│  Middleware: Thunk (default), serializableCheck: false  │
└─────────────────────────────────────────────────────────┘
```

## Data Flow

### User Authentication Flow
```
┌─────────────┐
│ Login Screen│
└──────┬──────┘
       │
       │ User enters credentials
       │
       ▼
┌─────────────────┐
│ Validation      │
│ - Email format  │
│ - Password min  │
└──────┬──────────┘
       │
       │ Valid
       ▼
┌─────────────────┐
│ authService     │
│ - Check stored  │
│   users in      │
│   AsyncStorage  │
└──────┬──────────┘
       │
       │ Match found
       ▼
┌─────────────────┐
│ dispatch        │
│ loginSuccess()  │
└──────┬──────────┘
       │
       │ Updates Redux state
       ▼
┌─────────────────┐
│ AppNavigator    │
│ checks          │
│ isAuthenticated │
└──────┬──────────┘
       │
       │ true
       ▼
┌─────────────────┐
│ Navigates to    │
│ Main Stack      │
│ (Home Screen)   │
└─────────────────┘
```

### Task Creation Flow
```
┌──────────────┐
│ Add Task     │
│ Screen       │
└──────┬───────┘
       │
       │ User fills form
       │
       ▼
┌──────────────┐
│ Validation   │
│ - Title req  │
│ - Deadline > │
│   dateTime   │
└──────┬───────┘
       │
       │ Valid
       ▼
┌──────────────┐
│ Create Task  │
│ object with  │
│ - id         │
│ - userId     │
│ - timestamps │
└──────┬───────┘
       │
       │ dispatch(addTask(newTask))
       ▼
┌──────────────┐
│ Redux        │
│ tasksSlice   │
│ adds to      │
│ tasks[]      │
└──────┬───────┘
       │
       │ useEffect detects change
       ▼
┌──────────────┐
│ AsyncStorage │
│ saveTasks()  │
└──────┬───────┘
       │
       │ Persisted
       ▼
┌──────────────┐
│ Home Screen  │
│ re-renders   │
│ with new task│
└──────────────┘
```

### Sorting & Filtering Flow
```
┌──────────────┐
│ Home Screen  │
│ Tap "Sort"   │
└──────┬───────┘
       │
       │ Show modal
       ▼
┌──────────────┐
│ User selects │
│ sort option  │
└──────┬───────┘
       │
       │ dispatch(setSortBy(option))
       ▼
┌──────────────┐
│ Redux Store  │
│ updates      │
│ sortBy       │
└──────┬───────┘
       │
       │ Selector recalculates
       ▼
┌──────────────────────────┐
│ selectFilteredAndSorted  │
│ Tasks selector           │
│                          │
│ 1. Filter by filterBy    │
│ 2. Sort by sortBy        │
│ 3. Return new array      │
└──────┬───────────────────┘
       │
       │ Component subscribes to selector
       ▼
┌──────────────┐
│ FlatList     │
│ re-renders   │
│ with sorted  │
│ tasks        │
└──────────────┘
```

## Component Hierarchy

```
App
└── Provider (Redux)
    └── SafeAreaProvider
        └── AppNavigator
            └── NavigationContainer
                ├── Auth Stack (if !authenticated)
                │   ├── LoginScreen
                │   │   ├── TextInput (email)
                │   │   ├── TextInput (password)
                │   │   └── Button (login)
                │   └── RegisterScreen
                │       ├── TextInput (email)
                │       ├── TextInput (password)
                │       ├── TextInput (confirm)
                │       └── Button (register)
                │
                └── Main Stack (if authenticated)
                    ├── HomeScreen
                    │   ├── Header
                    │   │   ├── User info
                    │   │   └── Logout button
                    │   ├── Controls
                    │   │   ├── Sort button
                    │   │   └── Filter button
                    │   ├── FlatList
                    │   │   └── TaskItem[]
                    │   │       ├── Checkbox
                    │   │       ├── Priority indicator
                    │   │       ├── Title & description
                    │   │       ├── Deadline info
                    │   │       └── Delete button
                    │   ├── FAB (+)
                    │   └── Modals
                    │       ├── Sort modal
                    │       └── Filter modal
                    │
                    ├── AddTaskScreen (Modal)
                    │   ├── TextInput (title)
                    │   ├── TextInput (description)
                    │   ├── Priority buttons
                    │   ├── DateTimePicker (start)
                    │   ├── DateTimePicker (deadline)
                    │   └── Submit button
                    │
                    └── TaskDetailScreen
                        ├── Status badge
                        ├── Priority banner
                        ├── Title
                        ├── Description
                        ├── Start date/time
                        ├── Deadline
                        ├── Created timestamp
                        └── Back button
```

## Data Models

### User
```typescript
interface User {
  uid: string;        // Unique identifier
  email: string;      // User's email
}
```

### Task
```typescript
interface Task {
  id: string;           // Unique task ID
  title: string;        // Task title
  description: string;  // Task description
  dateTime: string;     // ISO string - start date/time
  deadline: string;     // ISO string - deadline
  priority: TaskPriority;  // 'low' | 'medium' | 'high'
  status: TaskStatus;   // 'pending' | 'completed'
  userId: string;       // Owner's user ID
  createdAt: string;    // ISO string - creation timestamp
}
```

## Persistence Layer

```
┌─────────────────────────────────────────────────┐
│           AsyncStorage (Key-Value)              │
│                                                 │
│  @users              @current_user     tasks    │
│  ├── email          ├── uid           ├── id   │
│  ├── password       └── email         ├── ...  │
│  └── uid                              └── []   │
│                                                 │
│  Storage Operations:                            │
│  - registerUser()   - getCurrentUser()          │
│  - loginUser()      - saveTasks()               │
│  - logoutUser()     - loadTasks()               │
└─────────────────────────────────────────────────┘
```

## Styling System

```
Theme/Style Constants
├── Colors
│   ├── Primary: #007AFF (Blue)
│   ├── Success: #34C759 (Green)
│   ├── Warning: #FF9500 (Orange)
│   ├── Danger: #FF3B30 (Red)
│   ├── Background: #F5F5F5
│   └── Text: #333, #666, #999
│
├── Typography
│   ├── Title: 32px, bold
│   ├── Heading: 20-28px, 600
│   ├── Body: 16px, normal
│   └── Caption: 12-14px, normal
│
├── Spacing
│   ├── Padding: 8, 12, 16, 20, 24
│   ├── Margin: 8, 12, 16, 24, 40
│   └── Gap: 8, 12, 16
│
└── Borders
    ├── Radius: 8, 12, 16, 20, 24
    └── Width: 1, 2
```

## Smart Sorting Algorithm

```
Input: Array of Tasks
│
├─► Filter by status (if needed)
│   - Separate completed tasks
│
├─► Calculate score for each task
│   │
│   ├─► Deadline Score (40%)
│   │   - Overdue: 100
│   │   - Today: 90
│   │   - 1-3 days: 70
│   │   - 3-7 days: 50
│   │   - >7 days: decreasing
│   │
│   ├─► Priority Score (40%)
│   │   - High: 90
│   │   - Medium: 60
│   │   - Low: 30
│   │
│   └─► Age Score (20%)
│       - 2 points per day
│       - Max 20 points
│
├─► Sort by total score (DESC)
│
└─► Output: Sorted Array of Tasks
```

## Security Considerations

- ✅ Password validation (min length)
- ✅ Email format validation
- ⚠️  Passwords stored in plain text (use hashing in production)
- ✅ User data isolation (userId on tasks)
- ⚠️  Local auth only (use Firebase/backend in production)
- ✅ Input sanitization (trim, validate)

## Performance Optimizations

1. **Redux Selectors**: Memoized, recompute only when needed
2. **FlatList**: Efficient list rendering with virtualization
3. **Key Props**: Stable keys for list items (`task.id`)
4. **Functional Components**: Hooks for better performance
5. **AsyncStorage**: Batched writes, async operations
6. **Conditional Rendering**: Only render what's needed

## Future Architecture Enhancements

```
Current: Local-only app
│
├─► Phase 1: Add Firebase
│   - Firebase Auth
│   - Firestore for tasks
│   - Real-time sync
│
├─► Phase 2: Backend API
│   - Node.js/Nest.js server
│   - MongoDB database
│   - REST/GraphQL API
│   - JWT authentication
│
├─► Phase 3: Advanced Features
│   - Push notifications
│   - Task sharing
│   - Collaboration
│   - Analytics
│
└─► Phase 4: Cross-platform
    - Web version (React)
    - Desktop (Electron)
    - Shared codebase
```

---

**This architecture provides a solid foundation for a production-ready mobile application with room for growth and enhancement.**
