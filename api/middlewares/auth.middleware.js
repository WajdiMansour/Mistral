import Joi from "joi";
import { checkBody } from "../utils/common.util.js";

export function validateUserFields(req, res, next) {
    const userSchema = Joi.object({
        username: Joi.string()
            .alphanum()
            .min(3)
            .max(30)
            .required(),
        password: Joi.string()
            .min(8)
            .required()
    })

    checkBody(userSchema, req.body, res, next);
}