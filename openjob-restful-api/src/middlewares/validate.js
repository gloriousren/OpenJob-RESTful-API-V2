import InvariantError from '../exceptions/invariantError.js';

const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body);
        if (error) {
            return next(new InvariantError(error.message));
        }
        return next();
};

export default validate;