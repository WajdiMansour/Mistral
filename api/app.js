import "dotenv/config";
import express from "express";
import cors from "cors";
import { xss } from 'express-xss-sanitizer';
import { errorHandler } from "./middlewares/common.middleware.js";
import listRoutes from "./routes/list.routes.js";
import cardRoutes from "./routes/card.routes.js";
import tagRoutes from "./routes/tag.routes.js";
import authRoutes from './routes/auth.routes.js';
import { authenticate } from "./middlewares/auth.middleware.js";

const PORT = process.env.PORT || 3000;

const app = express();

// app.use(cors()) a appeler avant les routes
// Ca permet d'autoriser une ou plusieurs URL à accéder a l'API
// Par defaut, le serveur back (l'api) refuse tout appel qui ne viens pas de lui meme.
// Donc on précise quelles sont les URLs autorisées
app.use(cors({
  origin: "http://localhost:5173" // Autorise l'url localhost:5173 à appeler l'API
  // origin: "*" permet d'autoriser n'importe quel origine à appeler l'API
}))

app.use(express.json());
// A mettre apres le app.use(express.json()) sinon le body des requetes ne seront pas protégées
// Cela va permetre de proteger le contenu du body en modifiant et sécurisant les balises script par exemple
// express-xss-sanitizer permet de supprimer les balises script du body afin d'éviter tout risque
// Par défaut, les bibliotheques front comme Svelte, REACT.JS, Vue, Angular protègent le XSS
// Grâce à l'échappement de caractere
// Les caractères spéciaux seront transformés pour qu'ils ne s'executent pas en front
// Par exemple, <script> sera remplacé par &lt;script&gt;
app.use(xss());

app.use('/auth', authRoutes);

app.use(authenticate);

app.use("/lists", listRoutes);
app.use("/cards", cardRoutes);
app.use("/tags", tagRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
