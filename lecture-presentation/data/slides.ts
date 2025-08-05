"use client"

export type SlideContent =
  | { type: "title"; subtitle: string; description: string }
  | { type: "content"; points: string[]; analogy?: string; code?: string; example?: string }
  | {
      type: "comparison"
      left: { title: string; code: string; points?: string[] }
      right: { title: string; code: string; points?: string[] }
    }
  | { type: "demo"; steps: string[]; code?: string; components?: string[] }
  | {
      type: "structure"
      parts?: { name: string; description: string; code: string }[]
      files?: { name: string; description: string; code?: string }[]
    }
  | { type: "examples"; traditional: string[]; spa: string[] }

export interface Slide {
  title: string
  type: string
  content: SlideContent
}

export const lectureSlides: Slide[] = [
  {
    title: "Lecture 1: Introduction to React.js",
    type: "title",
    content: {
      type: "title",
      subtitle: "Understanding the Core Concepts of React Development",
      description: "Explore what React is, why it's used, and how to get started with your first React application.",
    },
  },
  {
    title: "What is React.js?",
    type: "content",
    content: {
      type: "content",
      points: [
        "⚛️ A JavaScript library for building user interfaces.",
        "💡 Developed and maintained by Facebook (now Meta).",
        "🚀 Focuses on declarative UI development: describe what you want, and React handles how to render it.",
        "🧩 Component-based architecture: build encapsulated components that manage their own state.",
        "⚡ Uses a Virtual DOM for efficient UI updates.",
      ],
      analogy:
        "Imagine building with LEGOs. React is like having a vast collection of pre-made, customizable LEGO bricks (components) that you can snap together to build complex structures (user interfaces) quickly and efficiently.",
    },
  },
  {
    title: "Why Use React? (Industry Importance)",
    type: "content",
    content: {
      type: "content",
      points: [
        "📈 **High Demand**: One of the most popular and in-demand frontend technologies in the industry.",
        "🌐 **Scalability**: Ideal for building large, complex single-page applications (SPAs).",
        "🚀 **Performance**: Efficient updates with the Virtual DOM lead to fast user experiences.",
        "🔄 **Reusable Components**: Speeds up development and ensures consistency across the application.",
        "🤝 **Strong Community & Ecosystem**: Abundant resources, libraries, and tools available.",
        "📱 **Cross-Platform**: Can be used for web, mobile (React Native), and even desktop apps.",
      ],
    },
  },
  {
    title: "React vs. Plain JavaScript",
    type: "comparison",
    content: {
      type: "comparison",
      left: {
        title: "Plain JavaScript (Imperative)",
        code: `// Imperative approach
const button = document.createElement('button');
button.textContent = 'Click Me';
button.addEventListener('click', () => {
  alert('Hello from JS!');
});
document.getElementById('app').appendChild(button);`,
        points: [
          "**Imperative**: You tell the browser *how* to do things step-by-step.",
          "Directly manipulates the DOM (Document Object Model).",
          "Can become complex and hard to manage for large UIs.",
        ],
      },
      right: {
        title: "React (Declarative)",
        code: `// Declarative approach
function MyButton() {
  return (
    <button onClick={() => alert('Hello from React!')}>
      Click Me
    </button>
  );
}
// React handles rendering MyButton to the DOM`,
        points: [
          "**Declarative**: You describe *what* you want the UI to look like.",
          "React handles the underlying DOM manipulation efficiently.",
          "Simplifies UI development, especially for dynamic interfaces.",
          "Focuses on components and their state.",
        ],
      },
    },
  },
  {
    title: "Websites: Traditional HTML/JS vs. React SPAs",
    type: "examples",
    content: {
      type: "examples",
      traditional: [
        "Old blogs (e.g., early WordPress sites)",
        "Simple static company websites",
        "Basic informational pages",
        "Many government websites",
      ],
      spa: [
        "Facebook, Instagram, WhatsApp Web",
        "Netflix, Airbnb, Uber",
        "Gmail, Google Docs",
        "Many modern dashboards and SaaS platforms",
      ],
    },
  },
  {
    title: "Creating a React App with Vite",
    type: "demo",
    content: {
      type: "demo",
      steps: [
        "**Vite**: A next-generation frontend tooling that provides an extremely fast development experience.",
        "Open your terminal or command prompt.",
        "Run the command to create a new React project using Vite.",
        "Follow the prompts to name your project and select 'React' as the framework.",
        "Navigate into your new project directory.",
        "Install the necessary dependencies.",
        "Start the development server.",
      ],
      code: `npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev`,
    },
  },
  {
    title: "React Project Folder Structure",
    type: "structure",
    content: {
      type: "structure",
      files: [
        {
          name: "`node_modules/`",
          description:
            "Contains all installed npm packages (dependencies) for your project. You typically don't modify files here directly.",
        },
        {
          name: "`public/`",
          description:
            "Holds static assets like `index.html` (the entry point for your app), images, and other files that are served directly.",
        },
        {
          name: "`src/`",
          description:
            "This is where most of your application's source code resides (React components, styles, logic).",
        },
        {
          name: "`package.json`",
          description:
            "Defines project metadata, scripts (like `start`, `build`), and lists all project dependencies and devDependencies. **npm** (Node Package Manager) uses this file to manage packages.",
        },
        {
          name: "`package-lock.json`",
          description:
            "Automatically generated by npm, it records the exact versions of every package installed, ensuring consistent installations across environments.",
        },
        {
          name: "`vite.config.js`",
          description: "Configuration file for Vite, where you can customize build options, plugins, etc.",
        },
        {
          name: "`.gitignore`",
          description:
            "Specifies intentionally untracked files that Git should ignore (e.g., `node_modules/`, build outputs).",
        },
      ],
    },
  },
  {
    title: "Main Application File: `App.jsx` / `App.tsx`",
    type: "content",
    content: {
      type: "content",
      points: [
        "In a typical React project, `src/App.jsx` (or `App.tsx` for TypeScript) is often the main component.",
        "It serves as the root component where other components are imported and composed.",
        "This file defines the overall layout and content of your application.",
      ],
      code: `// src/App.jsx (or App.tsx)
import React from 'react';
import './App.css'; // Import styles

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Hello React!</h1>
        <p>This is your main application component.</p>
      </header>
    </div>
  );
}

export default App;`,
    },
  },
  {
    title: "Making Changes in `App.jsx`",
    type: "demo",
    content: {
      type: "demo",
      steps: [
        "Open `src/App.jsx` (or `App.tsx`).",
        "Locate the `return (...)` statement, which contains the JSX for your component.",
        "Modify the HTML-like structure and content within the JSX.",
        "Add new elements, change text, or apply CSS classes.",
        "Save the file, and your development server will automatically update the browser.",
      ],
      code: `// src/App.jsx (Example of changes)
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to My First React App!</h1> {/* Changed text */}
        <p>I'm learning to build dynamic user interfaces.</p> {/* New paragraph */}
        <button className="my-custom-button">Click Me!</button> {/* New button */}
      </header>
    </div>
  );
}

export default App;`,
    },
  },
]
