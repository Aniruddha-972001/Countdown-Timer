import { useState , useEffect } from "react";
import "./CountDownTimer.css";


function CountDownTimer() {

    const [minutes , setMinutes] = useState("");
    const [seconds , setSeconds] = useState("");
    const [timeLeft , setTimeLeft] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [initialTime, setInitialTime] = useState(0);


    useEffect(() => {
        if (!isRunning) return;
      
        if (timeLeft === 0) {
          setIsRunning(false);
          return;
        }
      
        const interval = setInterval(() => {
          setTimeLeft((prev) => prev - 1);
        }, 1000);
      
        return () => clearInterval(interval);
      }, [isRunning, timeLeft]);



    const handleStart = () => {
        const mins = parseInt(minutes) || 0;
        const secs = parseInt(seconds) || 0;
        const totalSeconds = mins * 60 + secs;
        if(totalSeconds <= 0)   return;
        setTimeLeft(totalSeconds);
        setInitialTime(totalSeconds);
        setIsRunning(true);
    }

    const handlePauseResume = () => {
        if (timeLeft === 0) return;
      
        setIsRunning((prev) => !prev);
    };

    const handleReset = () => {
        setIsRunning(false);
        setTimeLeft(initialTime);
    };


    const displayMinutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const displaySeconds = String(timeLeft % 60).padStart(2, "0");

    return (
        <div className="timer-container">
        <h1 className="timer-title">Countdown Timer</h1>
  
        <div className="timer-inputs">
          <input
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            placeholder="MM"
            min="0"
          />
          <span>Minutes</span>
  
          <input
            type="number"
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
            placeholder="SS"
            min="0"
          />
          <span>Seconds</span>
        </div>
  
        <div className="timer-buttons">
          <button onClick={handleStart}>START</button>
  
          <button onClick={handlePauseResume} disabled={timeLeft === 0}>
            {isRunning ? "PAUSE" : "RESUME"}
          </button>
  
          <button onClick={handleReset} disabled={initialTime === 0}>
            RESET
          </button>
        </div>
  
        <h2 className="timer-display">
          {displayMinutes}:{displaySeconds}
        </h2>
      </div>
    );
  }
  
export default CountDownTimer;