import argon2 from "argon2";
import bcrypt from "bcrypt";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";
import { User } from '../models/user.model.js';
import { Role } from '../models/role.model.js';
import { BaseController } from './base.controller.js';

class AuthController extends BaseController {
    constructor() {
        super(User);
        this.resourceName = 'User';
    }

    register = async (req, res) => {
        const { username, password } = req.body;
        try {
            // https://www.cnil.fr/fr/securite-chiffrement-hachage-signature
            // argon2 est un des algorithmes de hash, de sécurisation de mot de passe (entre autres)
            // utiliser argon2.hash sur un mot de passe permet de générer son hash.
            // https://www.npmjs.com/package/argon2
            const hash = await argon2.hash(password);

            // bcrypt est aussi un algo de hash, très utilisé en node.js
            // Il prend 2 parametre, le 1er: le mot de passe en clair
            // Le 2eme : Soit un salt (une chaine de caractere unique) soit un nombre de round (le nombre de fois qu'il passe dans l'algo)
            // Le salt permet de générer un hash unique pour un mot de passe
            // Commme ça si 2 utilisateurs ont le meme mot de passe, le hash sera différent
            // https://www.npmjs.com/package/bcrypt
            const hash2 = await bcrypt.hash(password, 10);

            // Dans tous les cas, dans le hash généré, il y a les informations de comment le mot de passe à été hash
            // ce qui permettra de comparer le mot de passe en clair et le mot de passe hashé
            // En re-hashant le mot de passe en clair de la meme manière que le mot de passe en base de donnée.
            // pour bcrypt, on compare les 2 mot de passe avec :
            // bcrypt.compare(motDePasseEnClair, motDePasseHashé)
            // Pour argon2, on compare avec :
            // argon2.verify(motDePasseHashé, motDePasseEnClair)
            // Exemple de composition de hash:
            // https://asecuritysite.com/public/bc.png

            const userRole = await Role.findOne({ where: { name: "user" } });

            if (!userRole) {
                return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                    error: "Internal Server Error"
                })
            }

            const user = await this.model.create({
                username,
                // On stock uniquement la version hashé du mot de passe en base de donnée.
                // JAMAIS le mot de passe en clair.
                password: hash,
                role_id: userRole.id
            });

            res.status(StatusCodes.CREATED).json(user)
        } catch {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                error: "Internal server error"
            })
        }
    }

    login = async (req, res) => {
        const { username, password } = req.body;

        try {
            const user = await this.model.findOne({ where: { username } });
            if (!user) {
                return res.status(StatusCodes.NOT_FOUND).json({
                    error: "User not found."
                });
            }

            const match = await argon2.verify(user.password, password);

            if (!match) {
                return res.status(StatusCodes.UNAUTHORIZED).json({
                    error: "Invalid username or password"
                })
            }

            // Si le mot de passe en clair et le mot de passe hashé matchent grâce à la méthode verify d'argon2
            // Je crée un json web token, qui me permettra de stocker l'utilisateur connecté dans une chaine de caractère chiffré
            const token = jwt.sign({ user_id: user.id }, process.env.JWT_SECRET, {
                expiresIn: "1h"
            })

            res.status(StatusCodes.OK).json({ token })

        } catch (error) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                error: "Internal server error"
            })
        }
    }

    getLoggedUserInfos = async (req, res) => {
        // Récupéré du JWT l'id de l'utilisateur
        const { user_id } = req.user;

        try {
            // Grâce à son ID, on récupère l'utilisateur complet
            const user = await this.model.findByPk(user_id, {
                // Uniquement, son ID et son Username, car on ne veux pas du mot de passe
                attributes: ["id", "username"],
                include: {
                    model: Role,
                    as: "role"
                }
            });

            // Si on ne trouve pas de user associé à l'id
            if (!user) {
                // On renvoit une 404
                return res.status(StatusCodes.NOT_FOUND).json({ error: "User not found." });
            }

            // Si tout se passe bien, on renvois l'objet user au front.
            res.status(StatusCodes.OK).json(user);
        } catch {
            // Si jamais il y a une exception, une erreur inattendue, alors on renvoit une 500
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal Server Error" });
        }
    }
}

const authController = new AuthController();

export default authController;