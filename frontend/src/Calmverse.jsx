
import { useEffect, useState } from "react";
import { Moon, Play, Pause, RotateCcw, Wind, Sparkles } from "lucide-react";

export default function Calmverse() {
  const [duration, setDuration] = useState(1);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setElapsed(value => {
        if (value + 1 >= duration * 60) {
          setRunning(false);
          return duration * 60;
        }
        return value + 1;
      });

      setRemaining(value => Math.max(0, value - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [running, duration]);

  const phaseTime = elapsed % 14;
  const phase = phaseTime < 4
    ? "Breathe In"
    : phaseTime < 8
      ? "Hold"
      : "Breathe Out";

  const progress = duration * 60 > 0
    ? Math.round((elapsed / (duration * 60)) * 100)
    : 0;

  const formatTime = seconds =>
    `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;

  const chooseDuration = value => {
    setDuration(value);
    setElapsed(0);
    setRemaining(value * 60);
    setRunning(false);
  };

  const reset = () => {
    setRunning(false);
    setElapsed(0);
    setRemaining(duration * 60);
  };

  const toggleSession = () => {
    if (remaining === 0) {
      reset();
      setRunning(true);
    } else {
      setRunning(value => !value);
    }
  };

  return (
    <section className="universe-page calmverse-page">
      <div className="calm-hero">
        <div className="calm-icon"><Moon size={36} /></div>
        <div className="eyebrow">WELCOME TO CALMVERSE</div>
        <h1>Find your inner calm.</h1>
        <p>Slow down, breathe deeply and give yourself a peaceful moment.</p>
      </div>

      <div className="calm-layout">
        <div className="calm-breathing-card">
          <div className="eyebrow">GUIDED BREATHING</div>
          <h2>Your breathing space</h2>
          <p className="calm-instruction">
            Follow the circle and relax at your own pace.
          </p>

          <div className={`breathing-orbit ${running ? "breathing-active" : ""}`}>
            <div className="breathing-circle">
              <Wind size={28} />
              <strong>{running ? phase : remaining === 0 ? "Completed" : "Ready?"}</strong>
              <span>{running ? "Follow the rhythm" : "Take a deep breath"}</span>
            </div>
          </div>

          <div className="calm-timer">{formatTime(remaining)}</div>
          <div className="calm-progress">
            <div style={{ width: `${progress}%` }} />
          </div>
          <p className="calm-progress-label">{progress}% completed</p>

          <div className="calm-controls">
            <button className="calm-start-button" onClick={toggleSession}>
              {running ? <Pause size={18} /> : <Play size={18} />}
              {running ? "Pause" : remaining === 0 ? "Start Again" : "Start Session"}
            </button>
            <button className="calm-reset-button" onClick={reset}>
              <RotateCcw size={17} /> Reset
            </button>
          </div>
        </div>

        <div className="calm-side">
          <div className="calm-duration-card">
            <div className="eyebrow">YOUR SESSION</div>
            <h3>Choose your time</h3>
            <p>Start with a duration that feels comfortable.</p>

            <div className="calm-duration-options">
              {[1, 3, 5].map(value => (
                <button
                  key={value}
                  className={duration === value ? "duration-selected" : ""}
                  onClick={() => chooseDuration(value)}
                >
                  <strong>{value}</strong>
                  <span>MIN</span>
                </button>
              ))}
            </div>
          </div>

          <div className="calm-tip-card">
            <div className="calm-tip-icon"><Sparkles size={22} /></div>
            <h3>A gentle reminder</h3>
            <p>
              Find a comfortable position. Relax your shoulders.
              Breathe naturally and stop if you feel uncomfortable.
            </p>
          </div>

          <div className="calm-steps-card">
            <h3>Your breathing rhythm</h3>
            <div><span className="step-dot inhale-dot" /> <strong>4 seconds</strong> — Inhale</div>
            <div><span className="step-dot hold-dot" /> <strong>4 seconds</strong> — Hold</div>
            <div><span className="step-dot exhale-dot" /> <strong>6 seconds</strong> — Exhale</div>
          </div>
        </div>
      </div>
    </section>
  );
}
