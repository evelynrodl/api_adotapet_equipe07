import { Router, type Request, type Response } from "express";
import AnimalController from "../controllers/animalController.js";
import { PostgresAnimalRepository } from "../repositories/PostgresAnimalRepositorys.js"; 
import { validarDados } from "../middlewares/dataValidator.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { criarAnimalValidator, atualizarAnimalValidator } from "../validators/animalValidator.js";

const router = Router();

const animalRepository = new PostgresAnimalRepository();
const animalController = new AnimalController(animalRepository);

// 1º - ROTAS FIXAS E DE BUSCA
router.get("/animais", (req, res) => animalController.listar(req, res));
router.get("/animais/busca", (req, res) => AnimalController.buscarPorFiltro(req, res));

// 2º - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
router.get("/animais/:id", (req, res) => animalController.buscarPorId(req, res));

// 3º - ROTAS DE ESCRITA E REMOÇÃO
router.post("/animais", authMiddleware, validarDados(criarAnimalValidator), (req, res) => animalController.cadastrar(req, res));

router.put(
  "/animais/:id",
  authMiddleware,
  validarDados(criarAnimalValidator),
  (req: Request<{ id: string }>, res: Response) => animalController.atualizar(req, res)
);

router.patch(
  "/animais/:id",
  authMiddleware,
  validarDados(atualizarAnimalValidator),
  (req: Request<{ id: string }>, res: Response) => animalController.atualizarParcial(req, res)
);

router.delete(
  "/animais/:id",
  authMiddleware,
  (req: Request<{ id: string }>, res: Response) => animalController.deletar(req, res)
);

export default router;
