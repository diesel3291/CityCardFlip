# CityCardFlip - KODAK Lenses Vision Solutions

An interactive web application showcasing KODAK Lenses vision solutions with flip cards demonstrating before/after comparisons for various vision challenges.

## Features

- **Interactive Flip Cards**: Click or hover to see before/after comparisons
- **Responsive Design**: 
  - Desktop: 4-column grid with vertical staggering effect
  - Mobile: Single column vertical stacking
- **Vision Challenges Covered**:
  - Low Light Vision
  - Strong Reflections
  - Blue-Violet Light
  - Ultraviolet Light

## Technologies Used

- HTML5
- CSS3 (with animations and transitions)
- JavaScript (vanilla)
- Node.js (for local server)

## Project Structure

```
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # JavaScript for interactivity
├── server.js           # Simple Node.js server
├── images/
│   ├── city1.PNG      # Original vision challenges image
│   ├── city2.PNG      # Original solutions image
│   └── cards/         # Cropped individual card images
│       ├── low-light-before.png
│       ├── low-light-after.png
│       ├── reflections-before.png
│       ├── reflections-after.png
│       ├── blue-violet-before.png
│       ├── blue-violet-after.png
│       ├── ultraviolet-before.png
│       └── ultraviolet-after.png
└── crop_images.py      # Python script for image cropping
└── crop-images.js      # Node.js script for image cropping (alternative)
```

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/diesel3291/CityCardFlip.git
   cd CityCardFlip
   ```

2. Option 1 - Using Node.js server:
   ```bash
   node server.js
   ```
   Then open http://localhost:3000 in your browser

3. Option 2 - Direct file access:
   Simply open `index.html` in your web browser

## Design Features

- **Vertical Staggering**: Cards are positioned at different heights on desktop for visual interest
- **Smooth Animations**: 3D flip effect with 0.8s transition
- **Responsive Layout**: Adapts to different screen sizes
- **Touch Support**: Works on both desktop and mobile devices

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## License

This project is proprietary to KODAK Lenses.
