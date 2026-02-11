# Budget Tracker – Mobile App Design Plan

## Design Philosophy

Budget Tracker is designed for **mobile portrait orientation (9:16)** with **one-handed usage** in mind. The app follows **Apple Human Interface Guidelines (HIG)** to feel like a first-party iOS app, with clean typography, generous spacing, and intuitive interactions.

---

## Screen List

1. **Intro/Onboarding Screen** – Animated welcome with app feature overview
2. **Home Screen** – Main dashboard showing monthly budget status, spending overview, and quick actions
3. **Add Expense Screen** – Simple form to log new expenses with category selection
4. **Expense List Screen** – Historical view of all expenses in the current month
5. **Category Management Screen** – View, edit, and add custom expense categories
6. **Analytics Screen** – Monthly comparison charts and spending trends
7. **Settings Screen** – Theme toggle (light/dark), budget management, and app preferences

---

## Primary Content and Functionality

### 1. Intro/Onboarding Screen
- **Content**: Animated introduction slides showcasing:
  - App purpose (smart expense tracking)
  - Budget setup feature
  - Real-time visualization
  - ML prediction capability
- **Functionality**:
  - Swipeable slides or tap-to-advance
  - "Get Started" button to proceed to home screen
  - Skip option to bypass onboarding

### 2. Home Screen (Dashboard)
- **Content**:
  - **Budget Header**: Monthly budget amount, current spending, remaining balance (prominently displayed)
  - **Progress Ring**: Visual indicator of budget utilization (0–100%)
  - **Spending Summary**: Total spent, categories breakdown (cards)
  - **Quick Add Button**: Floating action button (FAB) for adding expenses
  - **Recent Expenses**: List of last 5–7 expenses with swipe-to-delete
  - **ML Warning Banner**: Alert if overspending risk detected
- **Functionality**:
  - Tap budget header to edit monthly budget
  - Tap category card to view expenses in that category
  - Tap expense item to edit or delete
  - Pull-to-refresh to sync data
  - Tap FAB to open Add Expense screen

### 3. Add Expense Screen
- **Content**:
  - **Amount Input**: Numeric field with currency symbol
  - **Category Picker**: Dropdown or segmented control (Food, Shopping, Subscription, Others, Custom)
  - **Date/Time Picker**: Default to today, editable
  - **Notes Field**: Optional text for expense description
  - **Save Button**: Confirm and return to home
  - **Cancel Button**: Discard and return
- **Functionality**:
  - Real-time validation (amount > 0)
  - Instant chart update on save
  - Haptic feedback on successful save
  - Auto-focus amount field on open

### 4. Expense List Screen
- **Content**:
  - **Month Selector**: Navigate between months
  - **Expense List**: All expenses for selected month, sorted by date (newest first)
  - **Each Item**: Amount, category, date, optional notes
- **Functionality**:
  - Swipe-to-delete with confirmation
  - Tap to edit expense details
  - Filter by category (optional)
  - Search by notes or amount

### 5. Category Management Screen
- **Content**:
  - **Default Categories**: Food, Shopping, Subscription, Others (non-editable)
  - **Custom Categories**: User-created categories with edit/delete options
  - **Add Category Button**: Create new custom category
- **Functionality**:
  - Tap to edit category name or color
  - Swipe-to-delete custom categories
  - Color picker for custom categories

### 6. Analytics Screen
- **Content**:
  - **Monthly Comparison Chart**: Bar chart showing spending by month (last 6 months)
  - **Category Breakdown**: Pie chart of current month's category distribution
  - **Trend Summary**: Text insights (e.g., "You spent 15% more this month")
  - **ML Prediction**: Predicted end-of-month spending based on current trends
- **Functionality**:
  - Tap chart segments to drill down into details
  - Swipe to navigate between months
  - Animated chart transitions

### 7. Settings Screen
- **Content**:
  - **Theme Toggle**: Light/Dark mode switch
  - **Budget Settings**: Edit monthly budget, reset option
  - **Category Management**: Link to category management screen
  - **App Info**: Version, about, feedback
- **Functionality**:
  - Toggle persists across sessions
  - Budget changes take effect immediately

---

## Key User Flows

### Flow 1: First-Time Setup
1. User opens app → Intro screen (animated slides)
2. User taps "Get Started"
3. Home screen appears with prompt to set monthly budget
4. User taps budget header → Budget setup dialog
5. User enters budget amount → Saved and displayed on home
6. User ready to add expenses

### Flow 2: Add Expense
1. User on home screen
2. User taps FAB → Add Expense screen opens
3. User enters amount (e.g., $15.50)
4. User selects category (e.g., Food)
5. User taps Save → Expense added, chart updates instantly
6. User returns to home, sees updated budget and pie chart

### Flow 3: View Analytics
1. User on home screen
2. User taps "Analytics" tab
3. Analytics screen shows monthly comparison and category breakdown
4. User swipes to view previous months
5. User sees ML prediction banner (e.g., "Predicted end-of-month: $1,250")

### Flow 4: Receive ML Warning
1. User adds multiple expenses throughout month
2. ML model detects overspending trend
3. Warning banner appears on home: "⚠️ On track to overspend by $200"
4. User taps banner → Sees detailed prediction and suggestions
5. User can adjust budget or reduce spending

---

## Color Choices

**Brand Colors** (tailored for Budget Tracker):

| Token | Light Mode | Dark Mode | Purpose |
|-------|-----------|----------|---------|
| `primary` | `#0a7ea4` (Teal) | `#0a7ea4` (Teal) | CTA buttons, progress ring, highlights |
| `background` | `#ffffff` (White) | `#151718` (Near Black) | Screen background |
| `surface` | `#f5f5f5` (Light Gray) | `#1e2022` (Dark Gray) | Cards, input fields |
| `foreground` | `#11181c` (Dark Gray) | `#ecedee` (Off White) | Primary text |
| `muted` | `#687076` (Gray) | `#9ba1a6` (Light Gray) | Secondary text, labels |
| `border` | `#e5e7eb` (Light Gray) | `#334155` (Slate) | Dividers, borders |
| `success` | `#22c55e` (Green) | `#4ade80` (Light Green) | Success states, savings |
| `warning` | `#f59e0b` (Amber) | `#fbbf24` (Light Amber) | Warnings, overspend alerts |
| `error` | `#ef4444` (Red) | `#f87171` (Light Red) | Errors, critical alerts |

**Category Colors** (for pie chart and category badges):
- Food: `#f59e0b` (Amber)
- Shopping: `#ec4899` (Pink)
- Subscription: `#8b5cf6` (Purple)
- Others: `#6b7280` (Gray)

---

## Typography & Spacing

- **Heading 1** (Screen titles): 28px, Bold, foreground
- **Heading 2** (Section titles): 20px, Semibold, foreground
- **Body** (Main text): 16px, Regular, foreground
- **Caption** (Labels, secondary): 14px, Regular, muted
- **Spacing**: 4px grid (4, 8, 12, 16, 20, 24, 32px)

---

## Interaction Patterns

- **Press Feedback**: Scale 0.97 + light haptic on primary buttons
- **Swipe Actions**: Swipe left to reveal delete/edit options
- **Pull-to-Refresh**: Refresh data on home screen
- **Animated Transitions**: Smooth fade-in for charts, scale for modals
- **Loading States**: Skeleton loaders for charts, spinners for async operations

---

## Responsive Considerations

- **Safe Area**: All content respects notch and home indicator
- **Tab Bar**: Persistent at bottom with 3–4 main navigation items
- **Landscape**: Not supported (portrait only)
- **Web**: Responsive layout for testing in Metro/web preview

---

## Accessibility

- All interactive elements have minimum 44pt touch target
- Color contrast meets WCAG AA standards
- Labels for form fields and icons
- Haptic feedback for important actions
- Dark mode support for reduced eye strain

