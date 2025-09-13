import React from 'react';
import { useState, useRef } from 'react';
import './App.css';

export default function App() {
  const [title, setTitle] = useState("Let's focus!");
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);


  function getTitleStyle() {
  if (timeLeft === 0) {
    return { color: '#FF5722', fontSize: '2.2rem', fontWeight: 'bold' };
  }
  if (isRunning) {
    return { color: '#4CAF50', fontSize: '2rem' };
  }
  return { color: '#2196F3', fontSize: '2rem' };
}

  function startTimer() {
    if (intervalRef.current !== null) return; // timer is already running
    setTitle('You are doing great!');
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setTimeLeft((timeLeft) => {
        if (timeLeft >= 1) return timeLeft - 1;
        resetTimer();
        return 0;
      });
    }, 1000);
  }

  function stopTimer() {
    clearInterval(intervalRef.current); 
    intervalRef.current = null; 
    setTitle('Keep going!');
    setIsRunning(false);
  }

  function resetTimer() {
    clearInterval(intervalRef.current);
    intervalRef.current = null; 
    setTitle('Ready to go again?');
    setTimeLeft(25 * 60);
    setIsRunning(false);
  }

  const minutes = Math.floor(timeLeft / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (timeLeft - minutes * 60).toString().padStart(2, '0');

  return (
    <div className="app">
      <h2 style={getTitleStyle()}>{title}</h2>

      <div className="timer">
        <span>{minutes}</span>
        <span>:</span>
        <span>{seconds}</span>
      </div>

      <div className="buttons">
        {!isRunning && <button onClick={startTimer}>Start</button>}
        {isRunning && <button onClick={stopTimer}>Stop</button>}
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}
