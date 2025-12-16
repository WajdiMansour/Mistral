import Joi from "joi";
import { checkBody } from "../utils/common.util.js";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";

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

export function authenticate(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(StatusCodes.UNAUTHORIZED)
            .json({ error: "Authorization token missing or invalid" });
    }


    // Soit on remplace "Bearer " par une chaine de caractere vide afin de récupérer uniquement le token
    // const token = header.replace("Bearer ", '');
    // Soit on peux spliter la chaine en 2 au niveau de l'espace et prendre la 2eme partie
    // Donc dans le tableau, on a [0] qui est "Bearer" et [1] qui est le token
    const token = header.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(StatusCodes.UNAUTHORIZED).json({
            error: "Invalid or expired token"
        })
    }
}