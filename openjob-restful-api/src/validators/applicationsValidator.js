import Joi from 'joi';

export const PostApplicationPayloadSchema = Joi.object({
    user_id: Joi.string().optional(),
    job_id: Joi.string().required(),
    status: Joi.string().optional(),
});

export const PutApplicationPayloadSchema = Joi.object({
    status: Joi.string().required(),
});