function createStep(type, data, message) {
    return {
        type: type,
        data: data,
        message: message
    };
}

module.exports = createStep;