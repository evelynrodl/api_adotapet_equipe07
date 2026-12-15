// IMPORTANDO O EXPRESS
import express from "express";
import type { Request, Response } from "express";
import animalRoutes from "./routes/animalRoutes.js";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./docs/swagger.js";
import authRoutes from "./routes/authRoutes.js";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";

const app = express();

// MIDDLEWARE
app.use(express.json());
app.set("json spaces", 2);

//ROTA DA DOCUMENTAÇÃO INTERATIVA (SWAGGER)
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


//ROTA BASE
app.get("/", (req: Request, res: Response) => {
    res.status(200).send("Plataforma de Adoção de Animais");
});


//REGISTRAR AS ROTAS NA APLICAÇÃO
app.use(animalRoutes);
app.use(authRoutes);

//REGISTRAR AS ROTAS DE ERROS
app.use(notFoundHandler);
app.use(errorHandler);


export default app;