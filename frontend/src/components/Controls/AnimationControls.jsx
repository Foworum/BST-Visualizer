import { useEffect, useState } from "react";

function AnimationControls({
    steps,
    currentStep,
    nextStep,
    previousStep,
    loading,
}) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);
    useEffect(() => {
        if (!isPlaying || loading || currentStep >= steps.length - 1) {
            return;
        }
        const interval = setTimeout(() => {
            nextStep();
        }, 1000 / speed);
        return () => clearTimeout(interval);
    }, [isPlaying, loading, currentStep, steps.length, speed, nextStep]);
    useEffect(() => {
        if (currentStep >= steps.length - 1) {
            setIsPlaying(false);
        }
    }, [currentStep, steps.length]);
    const handlePlay = () => {
        if (steps.length === 0) return;
        if (currentStep >= steps.length - 1) {
            previousStep();
            setIsPlaying(false);
            return;
        }
        setIsPlaying(true);
    };
    const handlePause = () => {
        setIsPlaying(false);
    };
    return (
        <div className="animation-controls">
            <h3>Animation Controls</h3>
            <div className="animation-buttons">
                <button onClick={() => { setIsPlaying(false), previousStep(); }} disabled={ loading || currentStep < 0}>
                    Previous
                </button>
                <button onClick={handlePlay} disabled={loading || steps.length === 0}>
                    Play
                </button>
                <button onClick={handlePause} disabled={!isPlaying}>
                    Pause
                </button>
                <button onClick={() => {
                    setIsPlaying(false);
                    nextStep();
                }} disabled={loading || currentStep >= steps.length - 1}>
                    Next
                </button>
            </div>
            <div className="animation-speed">
                <label>
                    Speed: {speed}x
                </label>
                <input 
                    type="range"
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