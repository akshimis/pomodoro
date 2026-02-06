// import { useState, useEffect } from 'react'

// // timer logic
// export const useTimer = (initialTime: number = 1500) => { // set initial time to 25 minutes (1500 seconds)
//     const [time, setTime] = useState(initialTime);
//     const [isRunning, setIsRunning] = useState(false);

//     useEffect(() => {
//         let timer: NodeJS.Timeout | null = null;

//         if (isRunning) {
//             timer = setInterval(() => {
//                 setTime(prevTime => prevTime - 1);
//             }, 1000);
//         } else if (!isRunning && time !== 0) {
//             if (timer) clearInterval(timer);
//         }

//         return () => {
//             if (timer) clearInterval(timer);
//         };
//     }, [isRunning, time]);
// };