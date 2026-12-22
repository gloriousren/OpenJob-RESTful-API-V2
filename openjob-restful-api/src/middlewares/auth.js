import jwt from 'jsonwebtoken';
import AuthenticationError from '../exceptions/authenticationError.js';

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new AuthenticationError('Missing authentication token'));
    }
    
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
        req.user = decoded; // berisi { id: userId }
        return next();
    } catch {
        return next(new AuthenticationError('Invalid or expired access token'));
    }
};

export default authenticateToken;