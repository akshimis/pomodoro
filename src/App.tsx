// import { useState } from 'react'
import './App.css'
// import { useTimer } from './hooks/useTimer';

function App() {
  // const { time, isRunning, startTimer, pauseTimer, resetTimer } = useTimer(1500);

  return (
    <>
    <div className='font-mono'>
      {/* settings */}
        <div className="right-0 top-0 p-4 absolute">
          <button className='bg-gray-100 mt-2 p-2 rounded hover:bg-gray-200'>Settings</button>
        </div>

      {/* main component */}
        <div className="flex flex-col items-center justify-center h-screen">
          <h1 className='text-2xl cursor-default'>Pomodoro Timer</h1>

          <div className="text-6xl mt-4 cursor-default">
            <span>25</span>
            <span>:</span>
            <span>00</span>
          </div>

          <div className="flex gap-4 mt-4">
            <button className='bg-green-200 mt-2 p-2 rounded hover:bg-green-300'>Start</button>
            <button className='bg-red-200 mt-2 p-2 rounded hover:bg-red-300'>Pause</button>
            <button className='bg-gray-200 mt-2 p-2 rounded hover:bg-gray-300'>Reset</button>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
