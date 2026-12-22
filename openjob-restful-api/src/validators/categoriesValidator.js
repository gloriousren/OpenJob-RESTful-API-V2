import Joi from 'joi';

export const CategoryPayloadSchema = Joi.object({
    name: Joi.string().min(1).required(),
});