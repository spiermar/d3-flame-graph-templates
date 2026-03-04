# D3 Flame Graph Templates

> **Warning:** The color utilities (`src/colorUtils.js`, `src/colorScheme.js`) are bundled with this template because they are not individually exported by the d3-flame-graph package. When upgrading to d3-flame-graph >5.0.0, these files will no longer be necessary.

A template system for generating D3 flame graph visualizations with customizable color schemes and UI controls.

## Features

- Interactive flame graph visualization using [d3-flame-graph](https://github.com/spiermar/d3-flame-graph)
- Multiple color schemes (including blue-green)
- Search functionality to highlight matching nodes
- Zoom and pan capabilities
- Reset zoom and clear search controls
- Responsive design

## Installation

```bash
npm install
```

## Build

Run the build to generate the template files:

```bash
npm run build
```

Output will be generated in the `dist/` directory.

## Usage

The template generates an HTML file with embedded JavaScript. Pass your flame graph data as a hierarchical JSON structure:

```javascript
const stacks = [{
  name: "root",
  value: 100,
  children: [
    { name: "function1", value: 50, children: [] },
    { name: "function2", value: 30, children: [] }
  ]
}];

const options = {
  context: "Optional context information",
  colorscheme: "blue-green" // or omit for default colors
};

flamegraph(stacks, options);
```

## Template Structure

- `src/base/template.html` - HTML template with controls
- `src/base/template.js` - Main JavaScript implementation
- `src/base/template.css` - Styles
- `src/colorScheme.js` - Color calculation utilities
- `src/colorUtils.js` - Color vector generation

## Output

The build process produces a self-contained HTML file with inline CSS and JavaScript, suitable for sharing or embedding.