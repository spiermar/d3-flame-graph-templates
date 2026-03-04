# AGENTS.md - Agentic Coding Guidelines

This file provides guidelines for agents operating in this repository.

## Project Overview

This is a D3 flame graph template system that generates standalone HTML files for visualizing flame graph data. The project bundles `d3-flame-graph` and outputs a self-contained HTML file with inline CSS and JavaScript.

## Build Commands

```bash
# Install dependencies
npm install

# Build for production (outputs to dist/)
npm run build
```

**Note:** There are no tests in this project. The `dev` and `watch` scripts exist but are not relevant for this template project.

## Code Style Guidelines

### General Principles

- Keep code concise and readable
- No comments unless explaining complex logic (per project convention)
- Use 4 spaces for indentation (not tabs)
- Use single quotes for strings in JavaScript

### JavaScript Conventions

**Imports:**
- Use ES6 module syntax (`import` / `export`)
- Group imports: first external libraries, then relative imports
- One import per line
- CSS imports should be alongside JavaScript imports

```javascript
import { select } from 'd3-selection'
import { flamegraph } from 'd3-flame-graph'
import 'd3-flame-graph/dist/d3-flamegraph.css'
import { generateColorVector } from '../colorUtils'
import './template.css'
```

**Classes:**
- Use PascalCase for class names (e.g., `FlameGraphUI`)
- Use ES6 class syntax
- Constructor should initialize all instance properties

**Functions:**
- Use camelCase for function and method names
- Use arrow functions for anonymous callbacks
- Keep functions focused and small

**Variables:**
- Use `const` by default, `let` when reassignment is needed
- Avoid `var` (use `const` or `let` instead)
- Use descriptive variable names

**Binding:**
- Use `.bind(this)` for callback methods that need `this` context
- Or use arrow function properties: `handleClick = () => { ... }`

### HTML Conventions

- Use 2 spaces for indentation in HTML templates
- Self-closing tags for void elements (e.g., `<input />`)
- Use semantic HTML elements
- Keep template variables clearly marked (e.g., `/** @flamegraph_json **/`)

### CSS Conventions

- Use 4 spaces for indentation
- Group related styles together
- Use meaningful class names following BEM-like naming when appropriate
- Keep styles minimal and scoped to template elements

### Error Handling

- Provide sensible defaults for optional parameters
- Display meaningful error messages in the UI when data fails to load
- Use defensive coding for DOM element access (check for null)

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Classes | PascalCase | `FlameGraphUI` |
| Functions | camelCase | `handleSearch` |
| Variables | camelCase | `this.flameGraph` |
| Constants | UPPER_SNAKE_CASE | `MAX_CHAR` |
| File names | kebab-case | `color-utils.js` |

### File Organization

```
src/
├── base/
│   ├── template.html    # HTML template with placeholders
│   ├── template.js      # Main UI class and initialization
│   └── template.css     # Component styles
├── colorScheme.js       # Color calculation utilities
└── colorUtils.js        # Color vector generation
```

### Important Notes

**Color Utilities Warning:** The files `src/colorUtils.js` and `src/colorScheme.js` contain functions bundled from `d3-flame-graph` that are not individually exported by the package. When upgrading to `d3-flame-graph` >5.0.0, check if these files become unnecessary.

**Template Placeholders:** The HTML template uses special placeholder comments that get replaced during build:
- `/** @flamegraph_json **/` - Flame graph data
- `/** @options_json **/` - Configuration options

## Common Tasks

### Adding a new feature:
1. Modify `src/base/template.js` for functionality
2. Update `src/base/template.css` if styling needed
3. Run `npm run build` to verify output
4. Check `dist/d3-flamegraph-base.html` for the result

### Modifying color schemes:
1. Edit `src/colorScheme.js` for color calculations
2. Or update `src/colorUtils.js` for hash generation

## Output

Build produces a single self-contained HTML file at `dist/d3-flamegraph-base.html` with:
- Inline CSS (minified)
- Inline JavaScript (minified)
- All dependencies bundled