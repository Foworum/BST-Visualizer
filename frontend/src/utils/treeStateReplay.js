// Rebuild the displayed tree from the initial state and structural snapshots.
export function getTreeStateAtStep(initialRoot, steps, currentStep) {
    let root = initialRoot;
    const lastIndex = Math.min(currentStep, steps.length - 1);
    for (let index = 0; index <= lastIndex; index++) {
        if (Object.prototype.hasOwnProperty.call(steps[index], "root")) {
            root = steps[index].root;
        }
    }
    return root;
}
