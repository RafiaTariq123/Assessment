# Duolingo Quests & Friends Quest - React Native UI

A pixel-perfect, responsive React Native recreation of the **Duolingo Quests screen** and its **Nudge & Gift Bottom Sheet Modals** with interactive state management and tactile micro-animations.

---

## 📱 Screens & Features Included

1. **May Quest Header Component (`HeaderQuest.js`)**:
   - Signature Duolingo Pink Header (`#FF2A85`)
   - `17 DAYS` timer badge with clock icon
   - Custom character graphic (scarf character with butterfly)
   - Monthly Quest Progress Card (`Earn 30 Quest Points` with animated progress fill `14/30`)

2. **Friends Quest Component (`FriendsQuest.js`)**:
   - `FRIENDS QUEST` header with `20H` timer badge
   - Character avatar banner box (`👩‍🏫` & `👨🏽‍💼`)
   - `Complete 25 lessons` goal title & progress bar (`3/25`) with reward chest icon
   - Friend breakdown list (`You` with 3 lessons & `Jawad Zaheer` with 0 lessons)
   - Interactive **Nudge** button (`👋 NUDGE` -> `💪 SENT`)
   - Interactive **Gift** button (`🎁 GIFT`)

3. **Daily Quests Component (`DailyQuests.js`)**:
   - `DAILY QUESTS` header with `11H` timer badge
   - `Earn 20 XP` progress bar (`0/20`) with reward chest icon

4. **Nudge Bottom Sheet Modal (`NudgeModal.js`)**:
   - Slide-up bottom sheet with dark backdrop overlay
   - Receiver speech bubble preview ("Hi Jawad, let's crush this quest!")
   - 4-item Emoji selection grid (`💪`, `☝️`, `👋`, `⭐`) with active selection styling
   - 3D Tactile Action Button (`SEND TO JAWAD!`)

5. **Gift Bottom Sheet Modal (`GiftModal.js`)**:
   - Gem counter badge (`💎 131`)
   - XP Boost potion preview speech bubble ("Hi Jawad Zaheer, here's an XP Boost for you!")
   - Action Button (`SEND FOR 💎 20`) - deducts gems in state (131 -> 111)
   - `NO THANKS` secondary text button

6. **Bottom Navigation Bar (`BottomNavBar.js`)**:
   - 6 bottom tab icons with active state highlight for Quests tab
   - Home indicator bar

---

## 🎨 Micro-Animations

- **3D Tactile Button Press**: Duolingo signature 3D depth press effect with spring physics (`AnimatedButton.js`).
- **Animated Progress Bars**: Smooth progress bar width fill transitions (`ProgressBar.js`).
- **Emoji Bounce Effect**: Bouncy spring scale animation when selecting nudge emojis (`NudgeModal.js`).
- **Floating Toast Notification**: Popup micro-animation when sending Nudges or Gifts (`FloatingToast.js`).
- **Bottom Sheet Modal Slide**: Animated entrance/exit slide with backdrop fade.

---

## 📁 Project Structure

```
c:\Users\DELL\Documents\Assessment\
├── App.js                      # Main App Entry & Screen Navigation State
├── index.html                  # Instant Browser Interactive Runner
├── package.json                # Expo / React Native configuration
├── README.md                   # Documentation
└── src/
    ├── theme/
    │   └── colors.js           # Exact Duolingo color tokens
    ├── data/
    │   └── mockData.js         # Initial quest data & emoji options
    └── components/
        ├── AnimatedButton.js   # 3D Tactile button with spring animation
        ├── ProgressBar.js      # Smooth progress bar component
        ├── HeaderQuest.js      # Pink top section
        ├── FriendsQuest.js     # Friends quest card & actions
        ├── DailyQuests.js      # Daily quest progress card
        ├── BottomNavBar.js     # 6-tab bottom navigation bar
        ├── NudgeModal.js       # Bottom sheet for Nudges
        ├── GiftModal.js        # Bottom sheet for Gifts
        └── FloatingToast.js    # Floating XP/Action toast notification
```

---

## 🚀 How to Run

### Option 1: Expo / React Native
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start Expo server:
   ```bash
   npx expo start
   ```
   - Press `w` to launch React Native Web in browser
   - Scan QR code with Expo Go app on iOS/Android

### Option 2: Instant Browser Preview
Double-click or open `index.html` in any web browser to interactively test the complete app!
