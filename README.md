# Chip Selector UI Upgrade

Complete runnable reconstruction of the uploaded 13.1-second video.

## Video UI
- Heading: CHIP SELECTOR UI UPGRADE
- Subtitle: HTML | CSS | JS
- Basic Chips Selector: HTML, CSS, JavaScript, React, Vue
- Premium Chips Selector: HTML, CSS, JavaScript, React
- Premium chips show a small round check indicator; selected chips use a dark navy gradient background and white content.
- Footer: Follow For More UI Inspiration

## Source code visibly readable in the video

HTML pattern:
```html
<div class="premium-chips">
  <button class="html">
    <i class="fa-brands fa-html5"></i>HTML
    <span><i class="fa-solid fa-circle"></i></span>
  </button>
  <button class="css">
    <i class="fa-brands fa-css3-alt"></i>CSS
    <span><i class="fa-solid fa-circle"></i></span>
  </button>
  <button class="js">
    <i class="fa-brands fa-js"></i>JavaScript
    <span><i class="fa-solid fa-circle"></i></span>
  </button>
  <button class="react">
    <i class="fa-brands fa-react"></i>React
    <span><i class="fa-solid fa-circle"></i></span>
  </button>
</div>
```

CSS declarations transcribed from the editor:
```css
.premium-chips button {
  position: relative;
  font: 600 14px / 1 "Inter", sans-serif;
  display: flex; align-items: center;
  gap: 8px; color: #303030;
  height: 40px; padding: 0 12px;
  background: #fff; border-radius: 12px;
  border: 1px solid #e8e8e8;
  cursor: pointer; transition: .28s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .03),
    0 8px 24px rgba(0, 0, 0, .05);
}
.premium-chips .active {
  background: linear-gradient(135deg, #34495e, #1f2937);
}
```

JavaScript interaction transcribed:
```js
chips.forEach(chip => {
  chip.onclick = () => chip.classList.toggle('active');
});
```

## Working functionality
- Basic and Premium selectors work independently.
- Each chip can be selected and deselected with a click.
- `aria-pressed` reflects each chip's state.
- Keyboard activation works through native button behavior.
- Responsive layout and reduced-motion support.
- No framework, npm install, or backend needed.

## Run locally
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

The visible snippets are retained; the rest of the project styles and markup complete the working recreation. Font Awesome brand glyphs shown in the editor are represented by lightweight local text symbols in the demo, so there is no external icon dependency.
