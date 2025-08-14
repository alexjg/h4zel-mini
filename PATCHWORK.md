# Patchwork Module Configuration

This project has been configured as a Patchwork module that can be built and deployed to the Patchwork platform.

## What was added

### 1. Package.json updates

- Changed name to `@patchwork/autogrove`
- Added patchwork-specific dependencies:
  - `@patchwork/sdk` for module interfaces
  - `@automerge/automerge-repo-react-hooks` for patchwork compatibility
  - `vite-plugin-css-injected-by-js` for CSS bundling
  - `nodemon` for development
- Added patchwork scripts:
  - `push`: Build and push to patchwork
  - `watch`: Watch for changes and auto-push

### 2. Vite configuration updates

- Added support for patchwork external dependencies
- Configured build target for ES modules
- Added CSS injection plugin for proper styling in patchwork

### 3. Patchwork module files

- `src/index.ts`: Main plugin export with datatype and tool definitions
- `src/datatype.ts`: Grove document type definition with patchwork integration
- `src/tool.tsx`: Patchwork tool component that wraps the existing App
- `patchwork.json`: Project folder configuration

### 4. Type compatibility

- Updated GroveDoc type to support both ImmutableString and string for broader compatibility
- Added proper type imports to avoid build warnings

## Usage

### Development

```bash
npm run dev  # Regular vite dev server
npm run watch  # Watch mode with auto-push to patchwork
```

### Building and deploying

```bash
npm run build  # Build the patchwork module
npm run push   # Build and push to patchwork platform
```

## Module Structure

The module exports two plugins:

1. **autogrove** datatype: Defines the Grove program document structure
2. **autogrove-editor** tool: Provides the interactive Grove program editor

When installed in Patchwork, users can create new Grove programs and edit them using the familiar Automerge + Grove interface, with full collaborative editing capabilities.
