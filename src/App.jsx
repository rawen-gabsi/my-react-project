import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default App
const courseTitle = "CS200";
function App() {
  const [count, setCount] = useState(0)
  const student = {
  name: Rawen Gabsi,
  age: 20,
  track: "Business Analytics"
};
  return (
      <><div>
      <h1>Hey</h1>
      <p>Welcome to {CS200}, {Rawen Gabsi}!</p>
      <label htmlFor="name-input">Enter Name: </label>
      <input type="text" id="name-input" />
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Track: {student.track}</p>
    </div><>
        <div>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>Vite + React</h1>
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            count is {count}
          </button>
          <p>
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </div>
        <p className="read-the-docs">
          Click on the Vite and React logos to learn more
        </p>
      </></>
  )
}


export default App;
function sayHello() {
  return `Hello from ${student.track}, ${student.name}!`;
}

/*
REFLECTIONS - Step 8
One thing I understand well: JSX curly braces {} for embedding JavaScript variables/objects
One thing still confusing: When exactly to use state vs module-level variables in bigger apps
One mistake I made and fixed: Forgot {} around student.name - it showed literal text instead
*/