import { useEffect, useState } from "react";

const ONE_DAY = 24 * 60 * 60 * 1000;

export function Timer() {
  const [timeLeft, setTimeLeft] = useState(ONE_DAY);

  useEffect(() => {
    const getTargetTime = () => {
      const saved = localStorage.getItem("countdownTarget");
      if (saved) return Number(saved);

      const target = Date.now() + ONE_DAY;
      localStorage.setItem("countdownTarget", target);
      return target;
    };

    const update = () => {
      const remaining = getTargetTime() - Date.now();

      if (remaining <= 0) {
        const newTarget = Date.now() + ONE_DAY;
        localStorage.setItem("countdownTarget", newTarget);
        setTimeLeft(ONE_DAY);
      } else {
        setTimeLeft(remaining);
      }
    };

    update(); // appel initial

    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (ms) => {
    const total = Math.floor(ms / 1000);
    const h = String(Math.floor(total / 3600)).padStart(2, "0");
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
  <div className="timer_container">
    <div className="countdown">{formatTime(timeLeft)}</div>
    <p>avant la prochaine case</p>
  </div>
  )
}
