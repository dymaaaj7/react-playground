# React Notes

Study notes for the SuperSimpleDev React course. They follow the projects in this repo:

| Lessons | Project | Topics |
| --- | --- | --- |
| 1–2 | `react-basics.html`, `chatbot.html` (now removed, see git history) | React, ReactDOM, JSX |
| 3–4 | `chatbot.html`, `react-dev-learn/` | Components, props, state, events, lists, hooks |
| 5 | `supersimpledev-course/chatbot-project/` | Vite, one file per component, modules, assets |
| 6 | `supersimpledev-course/e-commerce/` | Converting HTML to React, React Router, shared components |

---

## Table of contents

1. [React and JSX](#1-react-and-jsx)
2. [Components and props](#2-components-and-props)
3. [Conditional rendering](#3-conditional-rendering)
4. [Rendering lists](#4-rendering-lists)
5. [State with `useState`](#5-state-with-usestate)
6. [Events and controlled inputs](#6-events-and-controlled-inputs)
7. [`useRef` and `useEffect`](#7-useref-and-useeffect)
8. [Vite projects and modules](#8-vite-projects-and-modules)
9. [React Router](#9-react-router)
10. [Common mistakes](#10-common-mistakes)

---

## 1. React and JSX

- **React** builds the user interface from JavaScript.
- **ReactDOM** puts that interface on the page.
- **JSX** is HTML-like syntax inside JavaScript. A build tool (Babel, later Vite) turns it into plain JS.

```jsx
const div = (
  <div>
    <button>Click Me</button>
    <p>This is a paragraph</p>
  </div>
);

const container = document.querySelector(".js-container");
ReactDOM.createRoot(container).render(div);
```

### JSX rules

| Rule | Example |
| --- | --- |
| A JSX element is a value, so you can store it in a variable | `const button = <button>Hi</button>;` |
| Wrap multi-line JSX in `( )` | see above |
| Return **one** parent element, or a fragment `<>...</>` | `<><Header /><main /></>` |
| Use `className`, not `class` | `<div className="header">` |
| Close every tag | `<img />`, `<input />` |
| Insert JS values with `{ }` | `<p>{message}</p>` |
| Use camelCase event names | `onClick`, `onChange` |

---

## 2. Components and props

A **component** is a function that returns JSX. Its name must start with a capital letter.

```jsx
function ChatMessage({ message, sender }) {
  return <div className="chat-message-text">{message}</div>;
}

// use it like an HTML tag
<ChatMessage message="Hello!" sender="user" />
```

- **Props** are a component's inputs. You pass them like attributes and read them by destructuring the first parameter.
- Props are **read-only**: a component never changes its own props.
- Components nest inside each other to build the UI tree:

```
App
├── ChatMessages
│   └── ChatMessage (one per message)
└── ChatInput
```

---

## 3. Conditional rendering

**Ternary** (`? :`) chooses between two values:

```jsx
<div className={sender === "user" ? "chat-message-user" : "chat-message-robot"}>
```

**`&&`** renders something only when the condition is true:

```jsx
{sender === "robot" && <img src={RobotProfileImage} className="chat-message-profile" />}
```

---

## 4. Rendering lists

Turn an array of data into an array of components with `.map()`:

```jsx
{chatMessages.map((chatMessage) => (
  <ChatMessage
    message={chatMessage.message}
    sender={chatMessage.sender}
    key={chatMessage.id}
  />
))}
```

- Every item needs a **`key`** that is unique and stable, such as an `id` or `crypto.randomUUID()`.
- React uses the key to tell which item changed, was added or was removed.
- Avoid using the array index as a key when items can be reordered or deleted.

---

## 5. State with `useState`

**State** is data that changes over time. When it changes, React re-renders the component.

```jsx
import { useState } from "react";

const [chatMessages, setChatMessages] = useState([]);
//     value         setter function      initial value
```

### Never mutate state; replace it

```jsx
// ✅ arrays: spread into a new array
setChatMessages([...chatMessages, newMessage]);

// ✅ or copy first, then change the copy (tic-tac-toe)
const next = squares.slice();
next[i] = "X";
setSquares(next);

// ❌ changes the old array; React does not notice
chatMessages.push(newMessage);
```

### Lifting state up

When several components need the same data, keep the state in their **closest common parent** and pass it down as props, together with the setter:

```jsx
function App() {
  const [chatMessages, setChatMessages] = useState([...]);

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages} />
    </div>
  );
}
```

---

## 6. Events and controlled inputs

Pass a **function** to the event prop; don't call it:

```jsx
<button onClick={sendMessage}>Send</button>          // ✅ passes the function
<button onClick={sendMessage()}>Send</button>        // ❌ calls it on every render

// need an argument? wrap it in an arrow function
<Square onSquareClick={() => handleClick(0)} />
```

A **controlled input** gets its value from state and updates the state on every change:

```jsx
const [inputText, setInputText] = useState("");

<input
  value={inputText}
  onChange={(event) => setInputText(event.target.value)}
/>

// clearing the input is just a state update
setInputText("");
```

> A form field with `value` or `checked` but no `onChange` is read-only.
> For a starting value only, use `defaultValue` / `defaultChecked`.

---

## 7. `useRef` and `useEffect`

**`useRef`** holds a reference to a DOM element (or any value that should survive re-renders without causing one):

```jsx
const chatMessagesRef = useRef(null);

<div className="chat-messages-container" ref={chatMessagesRef}>
// chatMessagesRef.current is the <div>
```

**`useEffect`** runs code **after** React renders, again whenever a value in the dependency array changes:

```jsx
useEffect(() => {
  const containerElem = chatMessagesRef.current;
  if (containerElem) {
    containerElem.scrollTop = containerElem.scrollHeight; // auto-scroll to bottom
  }
}, [chatMessages]); // run when chatMessages changes
```

| Dependency array | Runs |
| --- | --- |
| none | after every render |
| `[]` | once, after the first render |
| `[a, b]` | after the first render and whenever `a` or `b` changes |

---

## 8. Vite projects and modules

### Create and run a project

```bash
npm create vite@latest my-app   # choose React + JavaScript
cd my-app
npm install
npm run dev      # dev server
npm run lint     # ESLint
npm run build    # production build into dist/
```

### Project structure

```
src/
├── main.jsx          # entry point: renders <App /> into #root
├── App.jsx           # top-level component
├── components/       # reusable components, each with its own CSS
│   ├── Header.jsx
│   └── Header.css
├── pages/            # one component per page (with React Router)
└── assets/           # images imported from JS
public/               # files served as-is, e.g. /images/logo.png
```

```jsx
// main.jsx
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

### Imports and exports

| Export | Import |
| --- | --- |
| `export default function Header() {}` | `import Header from "./Header";` (no braces, any name) |
| `export function useState() {}` (named) | `import { useState } from "react";` (braces, exact name) |
| CSS file | `import "./Header.css";` |
| Image in `src/assets` | `import RobotProfileImage from "../assets/robot-avatar.jpg";` |

Libraries such as `react` and `react-router` use **named** exports, so they go in `{ }`.

### Images: `src/assets` vs `public/`

- `src/assets/x.jpg`: import it, then use `src={x}`. Vite bundles it and adds a hash to the name.
- `public/images/x.jpg`: reference it by path, `src="/images/x.jpg"`. Start the path with `/` so it still works on nested routes.

### npm packages

```bash
npm install supersimpledev
```
```jsx
import { Chatbot } from "supersimpledev";
const response = Chatbot.getResponse(inputText);
```

---

## 9. React Router

Install it, and import from **`react-router`**. Since v7 it includes everything that used to be in `react-router-dom`.

```bash
npm install react-router
```

**1. Wrap the app** in `main.jsx`:

```jsx
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
```

**2. Define routes** in `App.jsx`:

```jsx
import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route index element={<HomePage />} />                 {/* "/" */}
      <Route path="checkout" element={<CheckoutPage />} />   {/* "/checkout" */}
      <Route path="orders" element={<Orders />} />
      <Route path="tracking" element={<Tracking />} />
    </Routes>
  );
}
```

**3. Navigate with `<Link>`**, not `<a href>`:

```jsx
import { Link } from "react-router";

<Link className="orders-link header-link" to="/orders">Orders</Link>
```

`<a href>` reloads the whole page. `<Link>` only swaps the component, so navigation is instant and state is kept.

### Converting an HTML page to React

1. Copy the page's `<body>` content into a page component's `return ( <>...</> )`.
2. Replace `class=` with `className=`; ESLint's `--fix` can do this.
3. Close void tags (`<img />`, `<input />`).
4. Import the page's CSS at the top of the file.
5. Replace internal `<a href>` links with `<Link to>`.
6. Extract repeated parts, such as the header, into `components/`.
7. Set the tab title with `<title>` right inside the component (React 19).

---

## 10. Common mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| ESLint: `Unknown property 'class' found` | HTML `class` in JSX | `className` |
| `Parsing error: Unexpected token <` | unclosed tag, e.g. `<BrowserRouter` without `>` | close the tag |
| `does not provide an export named 'default'` | default import of a named export: `import Routes from "react-router"` | `import { Routes } from "react-router"` |
| Radio button / input can't be changed | `checked` or `value` without `onChange` | `defaultChecked` / `defaultValue`, or add state and `onChange` |
| Page fully reloads on navigation | `<a href="/orders">` | `<Link to="/orders">` |
| Images disappear on nested routes | relative path `src="images/x.png"` | absolute path `src="/images/x.png"` |
| Component doesn't update | state was mutated (`push`, `arr[i] = ...`) | create a new array or object |
| Warning about missing `key` | `.map()` items without `key` | add a unique, stable `key` |
| Function runs on every render | `onClick={fn()}` | `onClick={fn}` or `onClick={() => fn(x)}` |
