## Overview
VibeCirqle is a self-contained, multi-page React component that guides a user through a vibe discovery journey. It renders an interactive quiz with an introductory flow, real-time progress, and a results screen, all encapsulated within a single component that you can drop into a page without wiring additional routes or state.

## Available Imports
**Components:**
- `VibeCirqle` - (named export) Main interactive vibe-discovery app that renders an internal, multi-page quiz and results flow

## Component Props & Types
```typescript
interface VibeCirqleProps {
  'data-id'?: string
}
```
- `data-id` (optional): A string identifier that will be applied to the component’s root element. This prop is optional.

Note: The VibeCirqle component is exposed as a named export. There is no default export for this component.

## Import Patterns
- Named export:
```typescript
import { VibeCirqle } from './VibeCirqle'
```

## Usage Requirements
- No external React context providers are required; the component renders its own internal router and state management.
- The component accepts an optional `data-id` prop to set a data attribute on the root element.
- No external styling hooks are required; styling is encapsulated within the component (internal classes).

## How It Works
From a user perspective:
- When rendered, the component presents a landing view with a call-to-action to begin the vibe discovery.
- The internal flow moves through an intro screen, a 18-question quiz (each with a slider to rate responses), and a results screen that summarizes the user’s vibe.
- Upon completion, the component navigates between internal pages (via its own router) and stores quiz answers in local state. The results page presents a vibe summary and options to share the result or proceed to a waitlist flow.

## Layout & Appearance
- The component uses full-width, full-height sections with gradient backgrounds and rounded cards to present each screen.
- The internal layout includes a progress indicator, a central question card with a slider input, and action-oriented buttons.
- Visual styling is encapsulated with internal classes and gradients; external CSS theming is not exposed via props.

## Styling & Theming
- The component uses internal styling classes (no external className API is exposed to customize appearance).
- If you need to adapt visuals, you’ll need to wrap the component in a container with your own styles or modify the source; there is no public theming API exposed through props.

## Code Examples

### Example 1: Basic Usage
```tsx
import { VibeCirqle } from './VibeCirqle'

function App() {
  return (
    <div>
      <VibeCirqle />
    </div>
  )
}
```

### Example 2: Basic Usage with Identifier
```tsx
import { VibeCirqle } from './VibeCirqle'

function App() {
  return (
    <div>
      <VibeCirqle data-id="intro-quiz" />
    </div>
  )
}
```

### Example 3: Embedded in a Page Layout
```tsx
import { VibeCirqle } from './VibeCirqle'

function Page() {
  return (
    <section className="container mx-auto p-6 bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Discover Your Vibe</h2>
      <VibeCirqle />
    </section>
  )
}
```

### Example 4: Conditional Rendering in a Parent Component
```tsx
import { VibeCirqle } from './VibeCirqle'
import { useState } from 'react'

function App() {
  const [showQuiz, setShowQuiz] = useState(true)
  return (
    <div>
      <button onClick={() => setShowQuiz((s) => !s)}>
        Toggle VibeCirqle
      </button>
      {showQuiz && <VibeCirqle data-id="toggle-quiz" />}
    </div>
  )
}
```

### Example 5: Standalone, Ready for Production Embedding
```tsx
import { VibeCirqle } from './VibeCirqle'

function AppRoot() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-pink-50 p-6">
      <VibeCirqle data-id="main-quiz" />
    </div>
  )
}
```