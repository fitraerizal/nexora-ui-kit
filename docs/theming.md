# Theming

Set the root attribute to `data-theme="light"` or `data-theme="dark"`.

```js
document.documentElement.dataset.theme = 'dark';
```

Override CSS custom properties in a stylesheet loaded after `tokens.css`:

```css
:root { --primary: #347C83; }
[data-theme="dark"] { --primary: #80C1C5; }
```

Validate contrast, focus rings, disabled states, and chart colors after customization. Demo theme behavior is frontend-only. Never store credentials or session tokens in local storage.
