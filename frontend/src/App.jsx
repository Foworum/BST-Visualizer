import { useState } from "react";
import useBST from "./hooks/useBST";

import TreeCanvas from "./components/Tree/TreeCanvas";
import ControlPanel from "./components/Controls/ControlPanel";
import AnimationControls from "./components/Controls/AnimationControls";
import TreeSetupControls from "./components/Controls/TreeSetupControls";
import TreeDetails from "./components/Tree/TreeDetails";
import OperationResult from "./components/OperationResult";

import "./styles/App.css";

function App() {
    const bst = useBST();
    const [selectedValue, setSelectedValue] = useState(null);
    const buildTree = async (values) => {
        const result = await bst.buildTree(values);
        if (result) setSelectedValue(null);
        return result;
    };
    const reset = () => {
        setSelectedValue(null);
        bst.reset();
    };
    return (
        <div className="app">
            <header className="app-header">
                <h1>BST Visualizer</h1>
                <p>
                    Interactive Binary Search Tree Visualization
                </p>
            </header>
            <main className="app-main">
                <section className="control-section">
                    <TreeSetupControls buildTree={buildTree} loading={bst.loading} />
                </section>
                {/* Khu vuc dieu khien */}
                <section className="control-section">
                    <ControlPanel
                        insert={bst.insert}
                        search={bst.search}
                        deleteNode={bst.deleteNode}
                        inorderTraversal={bst.inorderTraversal}
                        preorderTraversal={bst.preorderTraversal}
                        postorderTraversal={bst.postorderTraversal}
                        findMax={bst.findMax}
                        findMin={bst.findMin}
                        reset={reset}
                        loading={bst.loading}
                    />
                </section>

                {/* Khu vuc hien thi cay */}
                <section className="tree-section">
                    <TreeCanvas
                        root={bst.displayRoot}
                        step={bst.steps[bst.currentStep]}
                        selectedValue={selectedValue}
                        onSelectNode={setSelectedValue}
                    />
                </section>

                <TreeDetails root={bst.displayRoot} selectedValue={selectedValue} />
                <OperationResult result={bst.operationResult} />

                <section className="step-info">
                    <h3>Current Operation</h3>

                    {bst.steps[bst.currentStep] ? (
                        <p>{bst.steps[bst.currentStep].message}</p>
                    ) : (
                        <p>Press Play or Next to start visualization.</p>
                    )}
                </section>

                <section className="animation-section">
                    <AnimationControls
                        steps={bst.steps}
                        currentStep={bst.currentStep}
                        nextStep={bst.nextStep}
                        previousStep={bst.previousStep}
                        restartSteps={bst.restartSteps}
                        loading={bst.loading}
                    />
                </section>

                {/* Hien thi loi */}
                {bst.error && (
                    <div className="error-message">
                        {bst.error}
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
