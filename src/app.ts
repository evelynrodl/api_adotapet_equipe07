// IMPORTANDO O EXPRESS E BIBLIOTECAS
import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';

// IMPORTANDO DOCUMENTAÇÃO, ROTAS E MIDDLEWARES INTERNOS
import { swaggerDocument } from './docs/swagger.js';
import animalRoutes from './routes/animalRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';

const app = express();

// 1. MIDDLEWARES GLOBAIS E DE SEGURANÇA (Sempre antes das rotas)
app.use(helmet());
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());
app.set('json spaces', 2);

// 2. ROTA DA DOCUMENTAÇÃO INTERATIVA (SWAGGER)
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// 3. ROTA BASE
app.get('/', (req: Request, res: Response) => {
  res.status(200).send('Plataforma de Adoção de Animais');
});

// 4. REGISTRAR AS ROTAS DA APLICAÇÃO
app.use(animalRoutes);
app.use(authRoutes);

// 5. REGISTRAR AS ROTAS DE ERROS (Sempre por último)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
