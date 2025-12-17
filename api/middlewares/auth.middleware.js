import Joi from "joi";
import { checkBody } from "../utils/common.util.js";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { Role } from "../models/role.model.js";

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

export function isAllowed(requiredRole) {
    return async (req, res, next) => {
        const { user_id } = req.user;
        // On récupère l'utilisateur grâce a son ID qui se trouve dans la request
        // Il est dans req grâce au middleware authenticate qui rajoute le JWT décodé dans la request
        const user = await User.findByPk(user_id, {
            include: {
                model: Role,
                as: "role"
            }
        });

        if (!user) {
            return res.status(StatusCodes.FORBIDDEN).json({ error: "Access denied" });
        }

        // Si l'utilisateur est admin, alors par defaut il a accès à toutes les routes
        // Dons si role === admin, alors on passe a la suite, au controller par exemple.
        if (user.role.name === "admin") {
            return next();
        }

        // Si le role de l'utilisateur connecté ne correspond pas au role demandé
        if (user.role.name !== requiredRole) {
            // Alors on renvois une 403 car l'accès au contenu est interdit.
            return res.status(StatusCodes.FORBIDDEN).json({ error: "Access denied" });
        }

        next();
    }
}