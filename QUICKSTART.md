# Quick Start Guide 🚀

## Run the App in 3 Steps

### Step 1: Install Dependencies
```bash
cd TodoApp
npm install
```

### Step 2: iOS Setup (macOS only)
```bash
cd ios && pod install && cd ..
```

### Step 3: Run the App

**For iOS:**
```bash
npm run ios
```

**For Android:**
```bash
npm run android
```

## Test Credentials

You can create a new account or use these test steps:

1. **Register**: 
   - Email: `test@example.com`
   - Password: `test123`

2. **Login** with your credentials

3. **Create tasks** and explore all features!

## Key Features to Test

✅ Create a task with high priority
✅ Set a deadline and see overdue warnings
✅ Try the Smart Sort algorithm
✅ Filter by priority or status
✅ Mark tasks as complete
✅ View detailed task information

## Need Help?

See [README_SETUP.md](README_SETUP.md) for detailed documentation.

## Troubleshooting

**App won't start?**
```bash
npm start -- --reset-cache
```

**iOS build issues?**
```bash
cd ios && pod install && cd ..
```

**Android issues?**
Make sure an emulator is running or device is connected.
