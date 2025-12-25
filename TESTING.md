# Testing Guide 🧪

## Manual Testing Checklist

Use this checklist to verify all features are working correctly.

### ✅ Authentication Testing

#### Registration Flow
- [ ] Open the app
- [ ] Tap "Sign Up"
- [ ] Try registering without email → Should show error
- [ ] Try registering with invalid email (no @) → Should show error
- [ ] Try registering with short password (<6 chars) → Should show error
- [ ] Try registering with mismatched passwords → Should show error
- [ ] Register with valid credentials → Should succeed and log in
- [ ] Try registering same email again → Should show "User already exists"

#### Login Flow
- [ ] Close and reopen app → Should remember login (session persistence)
- [ ] Logout
- [ ] Try login with wrong password → Should show error
- [ ] Try login with wrong email → Should show error
- [ ] Login with correct credentials → Should succeed

### ✅ Task Management Testing

#### Create Task
- [ ] Tap the + FAB button
- [ ] Try submitting empty form → Should show error
- [ ] Enter only title, submit → Should succeed (description optional)
- [ ] Create task with all fields:
  - [ ] Title: "Complete assignment"
  - [ ] Description: "Finish React Native todo app"
  - [ ] Priority: High
  - [ ] Start date: Today
  - [ ] Deadline: Tomorrow
- [ ] Verify task appears in list

#### View Tasks
- [ ] Task shows priority color indicator (red for high)
- [ ] Task shows title and description preview
- [ ] Task shows deadline countdown
- [ ] Tap on task → Opens detail view
- [ ] Detail view shows all information correctly

#### Complete Task
- [ ] Tap checkbox on a task
- [ ] Task should show checkmark and strikethrough
- [ ] Tap checkbox again → Should toggle back to pending

#### Delete Task
- [ ] Tap 🗑️ icon on a task
- [ ] Confirmation dialog should appear
- [ ] Tap "Cancel" → Task remains
- [ ] Tap 🗑️ again and confirm → Task deleted

### ✅ Sorting & Filtering Testing

#### Sorting
- [ ] Create multiple tasks with different:
  - Priorities (high, medium, low)
  - Deadlines (today, tomorrow, next week)
  - Creation times
  
- [ ] Tap "Sort" button
- [ ] Test each option:
  - [ ] Smart Sort → Should prioritize urgent + important
  - [ ] Deadline (Nearest) → Soonest deadline first
  - [ ] Deadline (Farthest) → Latest deadline first
  - [ ] Priority → High → Medium → Low
  - [ ] Date (Oldest) → Oldest created first
  - [ ] Date (Newest) → Newest created first
  
- [ ] Verify current selection is highlighted

#### Filtering
- [ ] Create tasks with different states:
  - High/Medium/Low priority
  - Completed/Pending
  
- [ ] Tap "Filter" button
- [ ] Test each option:
  - [ ] All Tasks → Shows everything
  - [ ] Pending → Only uncompleted tasks
  - [ ] Completed → Only completed tasks
  - [ ] High Priority → Only high priority
  - [ ] Medium Priority → Only medium priority
  - [ ] Low Priority → Only low priority

#### Combined Sort + Filter
- [ ] Apply filter (e.g., "Pending")
- [ ] Apply sort (e.g., "Smart")
- [ ] Verify both are working together

### ✅ Edge Cases Testing

#### Overdue Tasks
- [ ] Create task with deadline in the past
- [ ] Should show "⚠️ OVERDUE" in red
- [ ] In detail view, should highlight overdue status

#### Today's Tasks
- [ ] Create task due today
- [ ] Should show "📅 Today"

#### Far Future Tasks
- [ ] Create task due in 30 days
- [ ] Should show "📅 30 days"

#### Long Text
- [ ] Create task with very long title (100+ characters)
- [ ] Should truncate with ellipsis in list view
- [ ] Should show full text in detail view
- [ ] Create task with long description
- [ ] Should truncate in list, show full in detail

#### Multiple Users (Simulated)
- [ ] Logout
- [ ] Register new user
- [ ] Create tasks as new user
- [ ] Verify previous user's tasks don't appear
- [ ] Logout and login as first user
- [ ] Verify only their tasks appear

#### Empty States
- [ ] Delete all tasks
- [ ] Should show "No tasks yet!" message

#### Data Persistence
- [ ] Create several tasks
- [ ] Close app completely (swipe away)
- [ ] Reopen app
- [ ] Verify all tasks are still there
- [ ] Verify login session persisted

### ✅ UI/UX Testing

#### Visual Feedback
- [ ] Buttons show press state
- [ ] Modals slide in smoothly
- [ ] List scrolls smoothly
- [ ] No visual glitches or jumps

#### Navigation
- [ ] Back button works from all screens
- [ ] Modal dismiss works (Android back button)
- [ ] Navigation is intuitive

#### Keyboard Handling
- [ ] Keyboard doesn't cover input fields
- [ ] Can submit forms with keyboard
- [ ] Keyboard dismisses appropriately

#### Touch Targets
- [ ] All buttons are easy to tap
- [ ] No accidental taps
- [ ] Checkboxes are easy to hit

### ✅ Error Handling

#### Network Errors (Future)
- Currently not applicable (local storage only)

#### Invalid Data
- [ ] Try editing dates to invalid values
- [ ] Try setting deadline before start date
- [ ] App should prevent or show appropriate errors

## Automated Testing (Future Enhancement)

### Unit Tests
```typescript
// Example test cases to implement

describe('taskSorting', () => {
  test('calculateTaskScore gives higher score to urgent tasks', () => {
    // Test deadline scoring
  });
  
  test('sortTasks correctly sorts by priority', () => {
    // Test priority sorting
  });
});

describe('authService', () => {
  test('registerUser creates new user', async () => {
    // Test registration
  });
  
  test('loginUser returns user on valid credentials', async () => {
    // Test login
  });
});

describe('validation', () => {
  test('validateEmail rejects invalid emails', () => {
    // Test email validation
  });
  
  test('validatePassword enforces min length', () => {
    // Test password validation
  });
});
```

### Integration Tests
```typescript
// Example integration tests

describe('Task Creation Flow', () => {
  test('user can create and view task', async () => {
    // Navigate to AddTask
    // Fill form
    // Submit
    // Verify task in list
  });
});

describe('Authentication Flow', () => {
  test('user can register and login', async () => {
    // Register
    // Logout
    // Login
    // Verify authenticated
  });
});
```

## Performance Testing

### Metrics to Monitor
- [ ] App launch time < 2 seconds
- [ ] List scroll FPS > 55 (smooth)
- [ ] Screen transitions < 300ms
- [ ] Memory usage reasonable (<100MB idle)

### Large Dataset Testing
- [ ] Create 100+ tasks
- [ ] Verify list still scrolls smoothly
- [ ] Verify sorting/filtering still fast
- [ ] Verify app doesn't crash

## Device Testing

### iOS
- [ ] iPhone SE (small screen)
- [ ] iPhone 14 (standard)
- [ ] iPhone 15 Pro Max (large)
- [ ] iPad (tablet)

### Android
- [ ] Small device (5.5" screen)
- [ ] Standard device (6.1" screen)
- [ ] Large device (6.7"+ screen)
- [ ] Tablet (10" screen)

## Accessibility Testing

- [ ] Text is readable (good contrast)
- [ ] Touch targets are 44x44pt minimum
- [ ] VoiceOver/TalkBack compatible (future)
- [ ] Dynamic type support (future)

## Test Data

### Sample Tasks for Testing

```typescript
const testTasks = [
  {
    title: "Urgent: Submit report",
    description: "Q4 financial report due",
    priority: "high",
    deadline: "today + 2 hours",
  },
  {
    title: "Buy groceries",
    description: "Milk, eggs, bread",
    priority: "medium",
    deadline: "tomorrow",
  },
  {
    title: "Read book",
    description: "Finish current chapter",
    priority: "low",
    deadline: "next week",
  },
  {
    title: "OVERDUE: Car maintenance",
    description: "Should have done yesterday",
    priority: "high",
    deadline: "yesterday",
  },
];
```

### Sample User Accounts

```typescript
const testUsers = [
  { email: "test1@example.com", password: "test123" },
  { email: "test2@example.com", password: "test123" },
  { email: "demo@todoapp.com", password: "demo123" },
];
```

## Bug Reporting Template

When you find a bug, report it with:

```markdown
### Bug Title
Brief description of the issue

### Steps to Reproduce
1. Step one
2. Step two
3. Step three

### Expected Behavior
What should happen

### Actual Behavior
What actually happens

### Device Info
- Device: iPhone 15 Pro
- OS: iOS 17.2
- App Version: 1.0.0

### Screenshots
[Attach if applicable]

### Additional Context
Any other relevant information
```

## Test Results Checklist

After completing all tests:

- [ ] All authentication flows work
- [ ] All task operations work
- [ ] Sorting and filtering work
- [ ] Edge cases handled
- [ ] UI is polished
- [ ] No crashes encountered
- [ ] Data persists correctly
- [ ] Performance is acceptable
- [ ] Ready for submission ✅

---

**Happy Testing! 🎉**
