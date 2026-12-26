# Personal Growth & MERN Full-Stack Hub (6-Month Tracker)

تطبيق ويب تفاعلي (RTL عربي + مصطلحات إنجليزية) لمتابعة خطة الـ 6 شهور الشاملة في 5 محاور يومية، مع خريطة تفاعلية كاملة لـ **Full-Stack MERN + React Native** (أكثر من 240 درس تفصيلي بروابط مباشرة)، ومزامنة بين الأجهزة عبر GitHub Gist أو JSON.

## Live Demo
🔗 **https://muhammed-walied.github.io/personal-growth-hub/**

## Project Structure
```text
.
├── index.html                 # Main application shell
├── src/
│   ├── app.js                 # UI rendering, views, inspector drawer & sync modal
│   ├── styles/
│   │   ├── tokens.css         # Dark & Light theme CSS variables
│   │   └── main.css           # Layout, daily tracker, swimlane roadmap & syllabus styles
│   ├── data/
│   │   ├── icons.js           # Inline SVG icons
│   │   ├── pillars.js         # 23 daily tasks, 6-month plan & free resource library
│   │   ├── mernRoadmap.js     # 30 MERN + Mobile blocks, 240+ lessons & direct doc links
│   │   └── englishRoadmap.js  # 6-month English Swimlane Roadmap & Detailed Syllabus
│   └── state/
│       └── storage.js         # localStorage persistence, streak/XP/WPM & GitHub Gist sync
└── README.md
```

## Features
- **Daily Progress Cockpit:** 23 atomic daily tasks across 5 pillars (Deen/Quran, English, Node.js, React & React Native, Arabic/English Touch Typing) with date navigation, 14-day activity strip, streak, XP, WPM logger, and daily notes.
- **Interactive MERN + React Native Roadmap:** Switchable between a 6-month **Swimlane Gantt Board** and a **W3Schools-style Detailed Lesson Syllabus** (240+ individual lessons with direct official documentation links).
- **Cross-Device Sync:** Sync progress between phone and laptop using a private GitHub Gist (`gist` token) or Export/Import JSON backups.
