const Joi = require('joi');

const createNoteSchema = Joi.object({
    title: Joi.string()
        .required()
        .min(1)
        .max(100),

    content: Joi.string()
        .required()
        .min(1),

    tags: Joi.array()
        .items(
            Joi.string()
            .trim()
            .lowercase()
        )
        .max(10)
        .default([]),

    pinned: Joi.boolean()
        .default(false),
}).options({ stripUnknown: true });

const updateNoteSchema = Joi.object({
        title: Joi.string()
            .min(1)
            .max(100),

        content: Joi.string()
            .min(1),

        tags: Joi.array()
            .items(
                Joi.string()
                .trim()
                .lowercase()
            )
            .max(10),

        pinned: Joi.boolean(),
    })
    .min(1)
    .options({ stripUnknown: true });

module.exports = {
    createNoteSchema,
    updateNoteSchema,
};