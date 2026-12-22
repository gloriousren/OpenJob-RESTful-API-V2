import clientError from './clientError.js';

class authenticationError extends clientError {
    constructor(message) {
        super(message, 401);
        this.name = 'AuthenticationError';
    }
}

export default authenticationError;