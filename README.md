# 🔥 Streak Tracker - Daily Coding Practice Tracker

A modern, production-ready productivity streak tracking web application for daily coding practice. Built with React, Vite, Tailwind CSS, and Framer Motion.

![Streak Tracker](https://img.shields.io/badge/React-18.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.8-purple) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.6-cyan) ![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🔐 Authentication System
- **User Registration**: Create account with username, email, and password
- **Secure Login**: Password hashing and verification
- **Session Management**: Persistent login using localStorage
- **Protected Routes**: Dashboard accessible only after authentication
- **Duplicate Prevention**: Prevents duplicate email registration

### 📊 Dashboard Features
- **Animated Streak Counter**: Large, eye-catching streak display with scale animations
- **Real-time Stats**: Current streak, longest streak, total days, last practice date
- **Motivational Messages**: Dynamic messages that change based on streak count
- **Live Clock**: Real-time date and time display
- **Weekly Progress Bar**: Visual progress indicator for the current week
- **Missed Day Alerts**: Notifications when you miss a practice day

### 🗓️ Calendar View
- **Monthly Calendar**: Navigate through months to view practice history
- **Visual Indicators**: Green gradient highlights for completed days
- **Today Marker**: Special ring indicator for today's date
- **Hover Tooltips**: See practice dates on hover

### 🎉 Celebrations & Animations
- **Confetti Animations**: Celebrate milestones at 7, 30, and 100 days
- **Smooth Transitions**: Framer Motion animations throughout
- **Button Interactions**: Hover and tap animations for better UX
- **Fade-in Effects**: Smooth page transitions

### 🛡️ Anti-Cheat Protection
- **Date Tampering Detection**: Detects if system date is changed backward
- **Streak Freeze**: Prevents streak updates when tampering is detected
- **One Practice Per Day**: Prevents multiple marks on the same day
- **Timestamp Validation**: Stores and validates system timestamps

### 🌙 Dark Mode
- **Theme Toggle**: Switch between light and dark themes
- **Persistent Preference**: Saves theme choice in localStorage
- **Smooth Transitions**: Color transitions when switching themes
- **System Preference**: Respects system color scheme preference

### 📱 Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Great experience on tablets
- **Desktop Optimized**: Full-featured desktop layout
- **Touch-Friendly**: Large tap targets and gestures

## 🚀 Tech Stack

- **React 18.2.0** - UI library
- **Vite 5.0.8** - Build tool and dev server
- **Tailwind CSS 3.3.6** - Utility-first CSS framework
- **Framer Motion 10.16.16** - Animation library
- **React Router 6.20.0** - Client-side routing
- **Zustand 4.4.7** - State management
- **Day.js 1.11.10** - Date manipulation
- **React Confetti 6.1.0** - Celebration animations

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Step 1: Clone or Download
```bash
# If using git
git clone <repository-url>
cd Tracker

# Or download and extract the project
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in terminal)

### Step 4: Build for Production
```bash
npm run build
```

The production build will be in the `dist` folder.

### Step 5: Preview Production Build
```bash
npm run preview
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

**Quick Deploy:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "Add New Project" and import your repository
4. Vercel will auto-detect Vite settings
5. Click "Deploy" - done! 🚀

**Detailed instructions:** See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment guide.

The `vercel.json` file is already configured for React Router client-side routing.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Calendar.jsx     # Monthly calendar view
│   ├── Clock.jsx        # Live time display
│   ├── ProtectedRoute.jsx  # Route protection
│   ├── ThemeToggle.jsx # Dark mode toggle
│   └── WeeklyProgress.jsx  # Weekly progress bar
├── pages/               # Page components
│   ├── Dashboard.jsx    # Main dashboard
│   ├── Login.jsx        # Login page
│   └── Register.jsx     # Registration page
├── store/               # State management (Zustand)
│   ├── authStore.js     # Authentication state
│   └── streakStore.js   # Streak tracking state
├── utils/               # Utility functions
│   ├── antiCheat.js     # Anti-cheat detection
│   ├── date.js          # Date manipulation helpers
│   └── password.js      # Password hashing
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🎯 Usage Guide

### Creating an Account
1. Navigate to the registration page
2. Enter your username, email, and password (min 6 characters)
3. Confirm your password
4. Click "Create Account"
5. You'll be automatically logged in and redirected to the dashboard

### Logging In
1. Enter your registered email and password
2. Click "Sign In"
3. You'll be redirected to your dashboard

### Tracking Your Practice
1. On the dashboard, click "✅ Mark Practice for Today"
2. Your streak will increment if you practiced yesterday
3. If you missed a day, your streak resets to 1
4. Celebrate milestones at 7, 30, and 100 days!

### Viewing Your Progress
- **Calendar**: See all your practice days highlighted in green
- **Weekly Progress**: Check your progress for the current week
- **Stats Cards**: View your current streak, longest streak, and total days

### Dark Mode
- Click the theme toggle button (top-right corner)
- Your preference is saved automatically

## 🔒 Security Features

### Anti-Cheat Protection
- **Date Tampering Detection**: The app detects if you change your system date backward
- **Timestamp Validation**: Stores last known timestamp to prevent manipulation
- **Streak Freeze**: Streak updates are frozen when tampering is detected
- **One Practice Per Day**: Prevents marking practice multiple times in one day

### Password Security
- **Basic Hashing**: Passwords are hashed using a simple encoding algorithm
- **Note**: For production use, implement proper backend authentication with bcrypt or similar

### Data Storage
- **User-Specific Data**: Each user's streak data is stored separately
- **LocalStorage**: All data persists in browser localStorage
- **No Backend Required**: Fully functional frontend-only application

## 🎨 Design Philosophy

The app follows a modern productivity app design inspired by:
- **Notion**: Clean, minimal interface
- **GitHub**: Professional developer aesthetic
- **Habit Trackers**: Visual progress indicators

### Design Elements
- **Glassmorphism**: Frosted glass effect on cards
- **Gradient Accents**: Blue to purple gradients
- **Rounded Corners**: 2xl border radius for modern look
- **Soft Shadows**: Subtle depth and elevation
- **Clean Typography**: Readable, professional fonts

## 🐛 Troubleshooting

### Issue: Streak not updating
- **Solution**: Check if you've already marked practice today
- **Solution**: Verify system date is correct (anti-cheat may have detected tampering)

### Issue: Can't log in
- **Solution**: Verify email and password are correct
- **Solution**: Try registering a new account if you forgot credentials

### Issue: Dark mode not working
- **Solution**: Clear localStorage and refresh
- **Solution**: Check browser console for errors

### Issue: Calendar not showing correctly
- **Solution**: Ensure Day.js is properly installed
- **Solution**: Check browser console for date parsing errors

## 🚧 Future Enhancements

Potential features for future versions:
- [ ] Backend API integration
- [ ] Social features (share streaks)
- [ ] Multiple streak types (coding, exercise, reading)
- [ ] Export data (CSV, JSON)
- [ ] Email reminders
- [ ] Streak recovery options
- [ ] Achievement badges
- [ ] Statistics and analytics
- [ ] Customizable goals

## 📝 Code Quality

- **Modular Architecture**: Separated concerns (components, pages, utils, store)
- **Reusable Components**: DRY principle followed
- **Clean Code**: Well-commented and organized
- **Type Safety**: Consider migrating to TypeScript for better type safety
- **Error Handling**: Try-catch blocks for localStorage operations
- **Performance**: Optimized re-renders with Zustand

## 🤝 Contributing

This is a production-ready application. To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with React and Vite
- Styled with Tailwind CSS
- Animated with Framer Motion
- Icons and emojis for visual appeal

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Verify all dependencies are installed correctly

---

**Made with ❤️ for developers who want to build consistent coding habits**

**Start your streak today and become a coding master! 🚀**

