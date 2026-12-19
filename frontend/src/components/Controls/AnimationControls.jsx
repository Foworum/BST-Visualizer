import { useEffect, useState } from "react";

function AnimationControls({
    steps,
    currentStep,
    nextStep,
    previousStep,
    restartSteps,
    loading,
}) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);

    // Tự động chuyển sang bước tiếp theo
    useEffect(() => {
        if (!isPlaying || loading || currentStep >= steps.length - 1) {
            return;
        }

        const timer = setTimeout(() => {
            nextStep();
        }, 1000 / speed);

        return () => clearTimeout(timer);
    }, [
        isPlaying,
        loading,
        currentStep,
        steps.length,
        speed,
        nextStep,
    ]);

    // Tự động dừng khi đến bước cuối
    useEffect(() => {
        if (steps.length === 0 || currentStep >= steps.length - 1) {
            setIsPlaying(false);
        }
    }, [currentStep, steps.length]);

    // Phát Animation
    const handlePlay = () => {
        if (steps.length === 0 || loading) return;

        if (currentStep >= steps.length - 1) {
            restartSteps();
        }

        setIsPlaying(true);
    };

    // Tạm dừng
    const handlePause = () => {
        setIsPlaying(false);
    };

    // Chuyển bước trước
    const handlePrevious = () => {
        setIsPlaying(false);
        previousStep();
    };

    // Chuyển bước tiếp
    const handleNext = () => {
        setIsPlaying(false);
        nextStep();
    };

    return (
        <div className="animation-controls">
            <h3>Animation Controls</h3>

            <div className="animation-buttons">
                <button
                    onClick={handlePrevious}
                    disabled={loading || currentStep < 0}
                >
                    Previous
                </button>

                <button
                    onClick={handlePlay}
                    disabled={loading || steps.length === 0}
                >
                    Play
                </button>

                <button
                    onClick={handlePause}
                    disabled={!isPlaying}
                >
                    Pause
                </button>

                <button
                    onClick={handleNext}
                    disabled={loading || currentStep >= steps.length - 1}
                >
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