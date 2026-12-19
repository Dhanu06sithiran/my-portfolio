# Personal Portfolio Website

A modern, interactive personal portfolio website designed to showcase professional skills, projects, educational qualifications, and contact information.

## Overview

This portfolio website features a responsive design, interactive animations, 3D effects, and dedicated sections for presenting personal and professional information.

The website can run directly in a web browser without requiring any installation. An optional Node.js server is also included.

## Getting Started

### Option 1: Run Without Node.js

1. Extract the downloaded ZIP file.
2. Open the project folder.
3. Open `index.html` in your web browser.

### Option 2: Run Using Node.js

Make sure Node.js is installed on your system.

Run the following command in the project directory:

```bash
npm start
```

Alternatively:

```bash
node server.js
```

Open the following URL in your browser:

```text
http://localhost:3000
```

## Customization Guide

You can customize the portfolio using the following files:

| File | Purpose |
|---|---|
| `js/data.js` | Update personal information, skills, projects, and qualifications |
| `images/photo.webp` | Replace the main profile photo |
| `css/style.css` | Customize website styles and design |
| `index.html` | Modify the main HTML structure |

### Resume Configuration

Place your resume file in `.docx` format in the same directory as `index.html`.

## Interactive Features

The website includes:

- Responsive portfolio layout
- Interactive 3D effects
- Mouse-based photo animations
- Shake animations
- Dynamic content sections
- Project showcase
- Educational qualifications
- Contact section
- Video-based animations

## React Components

The following sections are implemented using React in `js/app.js`:

- Home
- Projects
- Qualifications
- Contact

No additional installation is required to run the website.

## Optional Media Assets

For additional animations and visual effects, you can add the following assets to the `images/` directory.

### Pose Images

| Filename | Purpose |
|---|---|
| `left.png` | Left-facing profile pose |
| `right.png` | Right-facing profile pose |
| `smile.png` | Smiling profile pose |
| `developer.png` | Developer-themed card |
| `problem.png` | Problem-solving card |
| `learner.png` | Continuous-learning card |

### Animation Video

| Filename | Purpose |
|---|---|
| `walk.mp4` | Plays a walking animation once when the page loads |

## Version 5 Updates

The latest version includes the following improvements:

### About Section
- Added `developer.jpeg`, `problem.jpeg`, and `learner.jpeg`.
- Updated About cards to display the original images without overlays.

### Contact Section
- Added `contact.mp4`.
- Introduced a waving-hand animation video.
- Video plays automatically when the Contact section becomes visible while scrolling.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- React.js
- Node.js (Optional)

## Installation Requirements

No installation is required when opening `index.html` directly in a browser.

Node.js is only required if you want to run the optional local server.

## License

This project is intended for personal portfolio and professional showcase purposes.