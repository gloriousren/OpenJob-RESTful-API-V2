import clientError from './clientError.js';

class notFoundError extends clientError {
    constructor(message) {
        super(message, 404);
        this.name = 'NotFoundError';
    }
}

export default notFoundError;