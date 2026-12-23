import { useCallback, useState } from "react";
import BSTService from "../services/BSTService";

function useBST() {
    const [root, setRoot] = useState(null);
    const [steps, setSteps] = useState([]);
    const [currentStep, setCurrentStep] = useState(-1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [result, setResult] = useState(null);

    const executeOperation = async (operation, value) => {
        try {
            setLoading(true);
            setError(null);
            const response = await BSTService[operation](root, value);
            const data = response.data;
            if (!data.success) {
                throw new Error(data.message || "Thao tác thất bại.");
            }
            if (data.root !== undefined) {
                setRoot(data.root);
            }
            setResult({ operation: data.operation, data: data.data });
            setSteps(data.steps || []);
            setCurrentStep(-1);
            return data;
        } catch (err) {
            const message = err.response?.data?.message ||
                (err.request ? "Không kết nối được backend. Kiểm tra máy chủ rồi thử lại." : err.message) ||
                "Đã xảy ra lỗi.";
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
        setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }, [steps.length]);

    const previousStep = useCallback(() => {
        setCurrentStep((prev) => Math.max(prev - 1, -1));
    }, []);
    const restartSteps = useCallback(() => setCurrentStep(-1), []);
    const clearError = () => setError(null);

    const reset = () => {
        setRoot(null);
        setSteps([]);
        setCurrentStep(-1);
        setError(null);
        setResult(null);
    };

    return {
        root,
        steps,
        currentStep,
        loading,
        error,
        result,
        clearError,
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
