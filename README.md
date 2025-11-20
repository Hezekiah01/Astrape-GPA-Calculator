# 🎓 Astrape GPA Calculator

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A professional, user-friendly GPA calculator designed specifically for students. Calculate your Grade Point Average with ease using 5-point grading scale.

---

## ✨ Features

### 🎯 Core Functionality
- **Dynamic Course Management** - Add unlimited courses with title, units, and grades
- **Real-time Calculation** - Instant GPA computation with detailed breakdown
- **Persistent Storage** - Courses automatically saved to browser localStorage
- **Input Validation** - Smart error handling prevents calculation mistakes
- **One-Click Reset** - Clear all data with confirmation dialog

### 🎨 Design & UX
- **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- **Modern Interface** - Clean, professional design with smooth animations
- **Accessible** - WCAG compliant color contrast and semantic HTML

### 📊 Grading System
Uses 5-point scale:
| Grade | Points | Description |
|-------|--------|-------------|
| A     | 5.0    | Excellent   |
| B     | 4.0    | Very Good   |
| C     | 3.0    | Good        |
| D     | 2.0    | Fair        |
| E     | 1.0    | Pass        |
| F     | 0.0    | Fail        |

---

## 🚀 Quick Start

### Option 1: Direct Use
1. Download `index.html` from this repository
2. Open the file in any modern web browser
3. Start adding your courses!

### Option 2: GitHub Pages (Live Demo)
Visit the live demo: 

### Option 3: Clone & Run
```bash
# Clone the repository
git clone https://github.com/yourusername/ccodel-gpa-calculator.git

# Navigate to the directory
cd ccodel-gpa-calculator

# Open in browser
open index.html
# OR on Windows
start index.html
# OR on Linux
xdg-open index.html
```

---

## 📖 Usage Guide

### Step 1: Add Your Courses
Click the **"Add Course"** button to create a new course entry.

### Step 2: Fill in Course Details
For each course, enter:
- **Course Title** (e.g., "CST 101 - Introduction to Computing")
- **Units** (e.g., 3)
- **Grade** (Select from A to F)

### Step 3: Calculate GPA
Click **"Calculate GPA"** to see your results:
- Total Units
- Total Grade Points
- Your GPA (0.00 - 5.00)

### Step 4: Manage Courses
- **Remove** individual courses using the "Remove" button
- **Reset All** to clear all courses and start fresh
- Courses are **automatically saved** - refresh the page to see them persist!

---

## 🧮 GPA Calculation Formula

```
GPA = Total Grade Points ÷ Total Units

Where:
Total Grade Points = Σ(Grade Points × Course Units)
Total Units = Σ(All Course Units)
```

### Example Calculation:
| Course | Units | Grade | Points | Grade Points |
|--------|-------|-------|--------|--------------|
| CST 101| 3     | A     | 5.0    | 15.0         |
| MTH 201| 4     | B     | 4.0    | 16.0         |
| PHY 101| 3     | C     | 3.0    | 9.0          |

**Total Units:** 10  
**Total Grade Points:** 40.0  
**GPA:** 40.0 ÷ 10 = **4.00**

---

## 🛠️ Technical Stack

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with Flexbox/Grid
- **Vanilla JavaScript** - No frameworks or dependencies
- **localStorage API** - Client-side data persistence

### Browser Support
✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  
✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📁 Project Structure

```
gpa-calculator/
│
├── index.html          # Main application file (HTML + CSS + JS)
├── README.md           # Project documentation
├── LICENSE             # MIT License
└── assets/             # (Optional) Screenshots and images
    └── preview.png
```

---

## 🎨 Customization

### Changing Colors
Edit the CSS variables in the `<style>` section:

```css
/* Primary Green */
background: linear-gradient(135deg, #1a5f3a 0%, #2d8659 100%);

/* Gold Accent */
color: #d4af37;
```

### Modifying Grading Scale
Update the `gradePoints` object in JavaScript:

```javascript
const gradePoints = {
    'A': 5,
    'B': 4,
    'C': 3,
    'D': 2,
    'E': 1,
    'F': 0
};
```
---

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Astrape Digital

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@Hezekiah01](https://github.com/hezekiah01)
- Email: hezekiahhonour@gmail.com
- LinkedIn: [Your Profile](https://linkedin.com/e)
- Web Profile: hezekiahhonour.vercel.app

---


---

## 📞 Support

Having issues? Here's how to get help:

Reach our team at +2348167345328 (Call and WhatsApp)

---

## 🌟 Show Your Support

If this project helped you, please give it a ⭐ on GitHub!

### Share with Fellow Students
```
📢 Found this useful? Share it with your classmates
</div>
