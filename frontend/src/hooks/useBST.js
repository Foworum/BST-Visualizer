import { useState, useCallback } from "react";
import BSTService from "../services/BSTService";
import { getTreeStateAtStep } from "../utils/treeStateReplay";

function useBST() {
    const [root, setRoot] = useState(null);
    const [initialRoot, setInitialRoot] = useState(null);
    const [steps, setSteps] = useState([]);
    const [currentStep, setCurrentStep] = useState(-1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const executeOperation = async (operation, value) => {
        try {
            setLoading(true);
            setError(null);
            const response = await BSTService[operation](root, value);
            const result = response.data;
            if (!result.success) {
                throw new Error(result.message || "Thao tác thất bại.");
            }
            if (result.root !== undefined) {
                setRoot(result.root);
            }
            setInitialRoot(result.initialRoot ?? null);
            setSteps(result.steps || []);
            setCurrentStep(result.steps?.length ? 0 : -1);
            return result;
        } catch (err) {
            const message = err.response?.data?.message || err.message || "Đã xảy ra lỗi.";
            setError(message);
            return null;
        } finally {
            setLoading(false);
        }
    };
    const insert = (value) => executeOperation("insert", value);
    const search = (value) => executeOperation("search", value);
    const deleteNode = (value) => executeOperation("delete", value);
    const inorderTraversal = () => executeOperation("inorderTraversal");
    const preorderTraversal = () => executeOperation("preorderTraversal");
    const postorderTraversal = () => executeOperation("postorderTraversal");
    const findMin = () => executeOperation("findMin");
    const findMax = () => executeOperation("findMax");

    const nextStep = useCallback(() => {
        setCurrentStep((prev) =>
            Math.min(prev + 1, steps.length - 1)
        );
    }, [steps.length]);

    const previousStep = useCallback(() => {
        setCurrentStep((prev) => Math.max(prev - 1, -1));
    }, []);

    const restartSteps = useCallback(() => {
        setCurrentStep(-1);
    }, []);

    const reset = () => {
        setRoot(null);
        setInitialRoot(null);
        setSteps([]);
        setCurrentStep(-1);
        setError(null);
    };

    // Replay structural changes up to the selected step, including a null root.
    const displayRoot = getTreeStateAtStep(initialRoot, steps, currentStep);

    return {
        root,
        displayRoot,
        steps,
        currentStep,
        loading,
        error,
        insert,
        search,
        deleteNode,
        inorderTraversal,
        preorderTraversal,
        postorderTraversal,
        findMin,
        findMax,
        nextStep,
        previousStep,
        restartSteps,
        reset,
    };
}

export default useBST;
