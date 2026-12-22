import clientError from './clientError.js';

class invariantError extends clientError {
    constructor(message) {
        super(message, 400);
        this.name = 'InvariantError';
    }
}

export default invariantError;