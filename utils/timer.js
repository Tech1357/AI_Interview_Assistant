// src/utils/timer.js
export function startTimer(duration, onTick, onFinish) {
  let remaining = duration;
  onTick(remaining);
  const interval = setInterval(() => {
    remaining -= 1;
    onTick(remaining);
    if (remaining <= 0) {
      clearInterval(interval);
      onFinish();
    }
  }, 1000);
  return () => clearInterval(interval); // cleanup function
}
