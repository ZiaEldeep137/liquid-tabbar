# Liquid Morphing Tab Bar

نافبار سائل جاهز للاستخدام كمكتبة: حط لينك الـCDN في أي مشروع واستخدمه على طول من غير ما تنزّل ملفات.

A reusable liquid morphing tab bar. A glossy neon blob stretches into a ribbon, balloons into a bubble, and settles with a jelly wobble behind the active tab, spraying small droplets on every click. Plain HTML, CSS, and JavaScript — no dependencies, Flexbox only.

**Live demo:** https://ziaeldeep137.github.io/liquid-tabbar/

## Use it via CDN (recommended)

Add the stylesheet in your `<head>` and the script before `</body>`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/ZiaEldeep137/liquid-tabbar@main/liquid-tabbar.css">
<script src="https://cdn.jsdelivr.net/gh/ZiaEldeep137/liquid-tabbar@main/liquid-tabbar.js"></script>
```

Then paste the tab bar markup anywhere in your page. Any element with `data-liquid-tabbar` is initialized automatically:

```html
<nav class="liquid-tabbar" data-liquid-tabbar>
    <button type="button" class="liquid-tab active">
        <span class="liquid-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>
        </span>
        <span class="liquid-label">Dashboard</span>
    </button>
    <button type="button" class="liquid-tab">
        <span class="liquid-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.2"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>
        </span>
        <span class="liquid-label">Explore</span>
    </button>
    <button type="button" class="liquid-tab">
        <span class="liquid-badge">2</span>
        <span class="liquid-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="16.8" cy="14.8" r="1.1" fill="currentColor" stroke="none"/></svg>
        </span>
        <span class="liquid-label">Vault</span>
    </button>
    <button type="button" class="liquid-tab">
        <span class="liquid-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>
        </span>
        <span class="liquid-label">Profile</span>
    </button>
</nav>
```

That is all you need. The blob, the morph animation, and the droplets are created and handled by the script.

## Notes

- **Icons:** put any inline SVG (or an emoji / icon font character) inside `.liquid-icon`. SVGs using `stroke="currentColor"` automatically follow the active/inactive colors.
- **Badge:** add `<span class="liquid-badge">2</span>` inside a tab to show a notification badge. Remove it if you do not need one.
- **Sound:** clicking a tab plays a soft bubble pop (Web Audio, no audio file needed). To turn it off, add `data-sound="off"` to the tab bar element.
- **Any tab count:** add or remove `.liquid-tab` buttons freely — the blob measures each tab, so different counts and label lengths work.
- **Width:** the bar fills its container. Wrap it or set a width on `.liquid-tabbar` in your own CSS, for example `width: min(680px, 100%)`.
- **Manual init:** if you add a tab bar dynamically after page load, call `LiquidTabbar.init(element)`.
- **Change event:** the bar fires a bubbling `liquid-tabbar:change` event with `detail.index` and `detail.tab` whenever the active tab changes:

```js
document.querySelector(".liquid-tabbar").addEventListener("liquid-tabbar:change", function (event) {
    console.log("Active tab index:", event.detail.index);
});
```

## Use it locally

Download `liquid-tabbar.css` and `liquid-tabbar.js` into your project and link them with relative paths instead of the CDN links:

```html
<link rel="stylesheet" href="liquid-tabbar.css">
<script src="liquid-tabbar.js"></script>
```

The markup stays exactly the same.

## Files

- `liquid-tabbar.css` — library stylesheet (namespaced `.liquid-*` classes)
- `liquid-tabbar.js` — library script (auto-init + `window.LiquidTabbar.init`)
- `index.html` — demo page recreating the reference scene, with HTML/CSS/JavaScript code buttons that show each file's real code
