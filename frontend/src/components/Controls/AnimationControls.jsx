import { useEffect, useState } from "react";

function AnimationControls({
    steps,
    currentStep,
    nextStep,
    previousStep,
    restartSteps,
    loading,
}) {
    const [playingSteps, setPlayingSteps] = useState(null);
    const [speed, setSpeed] = useState(1);
    const isPlaying = playingSteps === steps && steps.length > 0 && currentStep < steps.length - 1;
    useEffect(() => {
        if (!isPlaying || loading || currentStep >= steps.length - 1) {
            return;
        }
        const interval = setTimeout(() => {
            nextStep();
        }, 1000 / speed);
        return () => clearTimeout(interval);
    }, [isPlaying, loading, currentStep, steps.length, speed, nextStep]);
    const handlePlay = () => {
        if (steps.length === 0 || loading) return;
        if (currentStep >= steps.length - 1) {
            restartSteps();
        }
        setPlayingSteps(steps);
    };
    const handlePause = () => {
        setPlayingSteps(null);
    };
    return (
        <div className="animation-controls">
            <h3>Animation Controls</h3>
            <div className="animation-buttons">
                <button onClick={() => { setPlayingSteps(null); previousStep(); }} disabled={loading || currentStep < 0}>
                    Previous
                </button>
                <button onClick={handlePlay} disabled={loading || steps.length === 0}>
                    Play
                </button>
                <button onClick={handlePause} disabled={!isPlaying}>
                    Pause
                </button>
                <button onClick={() => {
                    setPlayingSteps(null);
                    nextStep();
                }} disabled={loading || currentStep >= steps.length - 1}>
                    Next
                </button>
            </div>
            <div className="animation-speed">
                <label htmlFor="playback-speed">
                    Speed: {speed}x
                </label>
                <input 
                    type="range"
                    id="playback-speed"
                    min="0.5"
                    max="2"
                    step="0.5"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                />
            </div>
            <p>
                Step: {steps.length === 0 ? 0 : currentStep + 1}
                {" / "}
                {steps.length}
            </p>
        </div>
    );
}

export default AnimationControls;
