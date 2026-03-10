# Text Loading Animation

A simple text loading animation for your website.

## Installation

```bash
npm install text-loading-animation
```

## Usage

```html
<div id="loading"></div>
```

```javascript
import TextLoadingAnimation from 'text-loading-animation';

const loadingElement = document.getElementById('loading');
const animation = new TextLoadingAnimation(loadingElement);

// To stop the animation
// animation.stop();
```