# JS-GM-L
# 🎮 JavaScript Game Development Learning Project

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-Canvas-E34F26?logo=html5)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
[![Tutorial](https://img.shields.io/badge/Tutorial-FreeCodeCamp-0A0A23?logo=freecodecamp)](https://www.youtube.com/watch?v=GFO_txvwK_c)

A comprehensive collection of 2D games built from scratch using pure JavaScript, following Frank Dvorak's complete game development course on FreeCodeCamp.

## 📚 About This Project

This repository documents my learning journey through the complete JavaScript game development tutorial series. Each game is implemented with vanilla JavaScript, HTML5 Canvas, and CSS - no external libraries or game engines used.

**Tutorial Source:** [FreeCodeCamp JavaScript Game Development Course](https://www.youtube.com/watch?v=GFO_txvwK_c)

## 🎯 Featured Games

### 🏓 Breakout Game
Classic brick-breaking game with physics, collision detection, and score tracking.

### 🐸 Frogger-style Game
Character movement and obstacle avoidance with lane-based gameplay.

### 👾 Space Invaders Clone
Enemy wave management, shooting mechanics, and sprite animation.

### 🏰 Platformer Game
Character physics, jumping mechanics, and platform collision detection.

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Basic understanding of JavaScript
- Local web server (recommended)
- 
## 💡 Core Concepts Learned

### Game Development Fundamentals
- **Game Loop Architecture**: requestAnimationFrame patterns
- **Delta Time Management**: Frame-rate independent movement
- **Collision Detection**: Various algorithms and optimizations
- **Sprite Animation**: Frame-based animation systems

### JavaScript Mastery
- **Object-Oriented Programming**: Classes and inheritance
- **Event Handling**: Keyboard and mouse input systems
- **Canvas API**: Advanced drawing and rendering techniques
- **Modular Code**: Organized, maintainable code structure

### Advanced Techniques
- **Game State Management**: Menus, gameplay, game over states
- **Particle Systems**: Visual effects and explosions
- **Sound Management**: Audio playback and control
- **Performance Optimization**: Efficient rendering and memory usage

## 🛠 Development

### Running the Games
1. Open `index.html` in your web browser
2. Use the navigation to select a game
3. Read the on-screen instructions
4. Start playing!

### Basic Game Template
```javascript
class MyGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.gameObjects = [];
        this.init();
    }
    
    gameLoop(timestamp) {
        const deltaTime = timestamp - lastTime;
        this.update(deltaTime);
        this.draw();
        requestAnimationFrame(this.gameLoop.bind(this));
    }
}
```

## 🌐 Browser Support

Tested and works on:
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## 📖 Learning Resources

- [MDN Canvas Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [JavaScript Game Development Patterns](https://gameprogrammingpatterns.com/)
- [Original YouTube Tutorial Series](https://www.youtube.com/watch?v=GFO_txvwK_c)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Coding!** 🎮
