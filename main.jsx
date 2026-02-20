import React, {
  useState,
  useEffect,
  useContext,
  useRef,
  createContext
} from "react";
import { createRoot } from "react-dom/client";

/* ============================
   1. CARD COMPONENT + PROPS
============================ */

function Card({ title, desc }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

/* ============================
   2. CONDITIONAL RENDERING
============================ */

function ConditionalExample() {
  const isLoggedIn = true;
  return <p>{isLoggedIn ? "Welcome back!" : "Please log in"}</p>;
}

/* ============================
   3. LIST RENDERING
============================ */

function ListExample() {
  const fruits = ["Apple", "Banana", "Orange"];
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

/* ============================
   4. CLICK EVENTS + useState
============================ */

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

/* ============================
   5. ONCHANGE EVENT
============================ */

function InputExample() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        placeholder="Type name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello {name}</p>
    </div>
  );
}

/* ============================
   6. COLOR PICKER APP
============================ */

function ColorPicker() {
  const [color, setColor] = useState("#000000");

  return (
    <div>
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
      <div
        style={{
          marginTop: 10,
          width: 100,
          height: 50,
          backgroundColor: color
        }}
      />
    </div>
  );
}

/* ============================
   7. TODO LIST APP
============================ */

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

/* ============================
   8. useEffect + DIGITAL CLOCK
============================ */

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <h3>{time.toLocaleTimeString()}</h3>;
}

/* ============================
   9. useContext
============================ */

const ThemeContext = createContext();

function ContextChild() {
  const theme = useContext(ThemeContext);
  return <p style={{ color: theme }}>Context Text</p>;
}

/* ============================
   10. useRef + STOPWATCH
============================ */

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const start = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const reset = () => {
    stop();
    setSeconds(0);
  };

  return (
    <div>
      <p>{seconds} seconds</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

/* ============================
   MAIN APP
============================ */

function App() {
  return (
    <ThemeContext.Provider value="blue">
      <div style={styles.container}>
        <h1>React Full Course Combined</h1>

        <Card title="Card 1" desc="This is a card" />
        <ConditionalExample />
        <ListExample />
        <Counter />
        <InputExample />
        <ColorPicker />
        <TodoApp />
        <DigitalClock />
        <ContextChild />
        <Stopwatch />
      </div>
    </ThemeContext.Provider>
  );
}

/* ============================
   STYLES
============================ */

const styles = {
  container: {
    fontFamily: "Arial",
    padding: "20px"
  },
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px"
  }
};

/* ============================
   RENDER
============================ */

createRoot(document.getElementById("root")).render(<App />);