import { useState } from "react";
import "./App.css";

function App() {

  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleClick = (value) => {
    setInput(input + value);
  };


  const calculate = () => {
    try {
      const result = eval(input).toString();

      setHistory([
        ...history,
        `${input} = ${result}`
      ]);

      setInput(result);

    } catch {
      setInput("Error");
    }
  };


  const clear = () => {
    setInput("");
  };


  const backspace = () => {
    setInput(input.slice(0, -1));
  };


  return (

    <div className="container">

      <div className="calculator">

        <input 
          type="text"
          value={input}
          readOnly
        />
        


        <div className="buttons">

          <button onClick={clear}>C</button>
          <button onClick={backspace}>⌫</button>
          <button onClick={() => handleClick("%")}>%</button>
          <button onClick={() => handleClick("/")}>÷</button>


          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button onClick={() => handleClick("*")}>×</button>


          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button onClick={() => handleClick("-")}>-</button>


          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button onClick={() => handleClick("+")}>+</button>


          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick(".")}>.</button>

          <button 
            className="equal"
            onClick={calculate}
          >
            =
          </button>

        </div>
        
  <button 
    className="history-btn"
    onClick={() => setShowHistory(!showHistory)}
  >
    History
  </button>

      </div>


      {
showHistory && (
  <div className="history">

    <h3>History</h3>

    {
      history.map((item,index)=>(
        <p key={index}>
          {item}
        </p>
      ))
    }

  </div>
)
}


    </div>

  );
}

export default App;