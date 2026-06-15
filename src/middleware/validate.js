// 📁 src/middlewares/validate.js
const Joi = require('joi');

/**
 * Validation middleware factory
 * 
 * @param {Joi.Schema} schema - Joi schema to validate against
 * @returns {Function} Express middleware function (req, res, next)
 * 
 * @example
 * router.post('/notes', validate(createNoteSchema), createNoteController)
 */
function validate(schema) {
    // Return the actual middleware function
    return (req, res, next) => {
        // Step 1: Validate req.body against the schema
        const { error, value } = schema.validate(req.body, {
            abortEarly: false, // Get all validation errors, not just first
            stripUnknown: true, // Remove fields not in schema
            errors: {
                wrap: {
                    label: false // Don't wrap field names in quotes
                }
            }
        });

        // Step 2: If validation failed, send 400 response
        if (error) {
            // Extract a readable error message from Joi
            const errorMessage = formatJoiError(error);

            return res.status(400).json({
                success: false,
                error: errorMessage
            });
        }

        // Step 3: IMPORTANT! Replace req.body with validated value
        // This ensures defaults and transformations are applied
        req.body = value;

        // Step 4: Continue to the controller
        next();
    };
}

/**
 * Format Joi error into a readable message
 * 
 * @param {Joi.ValidationError} error - Joi validation error object
 * @returns {string} Human readable error message
 * 
 * @example
 * // Single error: "Title is required"
 * // Multiple errors: "Title is required, Content must be at least 10 characters"
 */
function formatJoiError(error) {
    if (!error || !error.details) {
        return 'Validation failed';
    }

    // Extract all error messages
    const messages = error.details.map(detail => detail.message);

    // If multiple errors, join with commas
    if (messages.length === 1) {
        return messages[0];
    }

    return messages.join(', ');
}

module.exports = validate;