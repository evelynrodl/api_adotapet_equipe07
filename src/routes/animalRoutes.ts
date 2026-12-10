//IMPORTA O MÉTODO ROUTER DO EXPRESS (GERENCIAR ROTAS)
import { Router } from "express";

///IMPORTA O CONTROLLER DE ANIMAIS
import AnimalController from "../controllers/animalController.js";

//IMPORTA O MIDDLEWARE (VALIDAÇÃO DE DADOS E PROTEÇÃO DE DADOS)
import { validarDados } from "../middlewares/dataValidator.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

//IMPORTA OS SCHEMAS DO ZOD (VALIDADOR)
import { criarAnimalValidator, atualizarAnimalValidator } from "../validators/animalValidator.js";


//INICIALIZAR O GERENCIADOR DE ROTAS DO EXPRESS
const router = Router();

//1º - ROTAS FIXAS E DE BUSCA
router.get("/animais", (req, res) => AnimalController.listar(req, res));
router.get("/animais/busca", (req, res) => AnimalController.buscarPorFiltro(req, res));

//2º - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
router.get("/animais/:id", (req, res) => AnimalController.buscarPorId(req, res));

//3º  - ROTAS DE ESCRITA E REMOÇÃO (ESTÁTICAS E DINÂMICAS)
router.post("/animais", authMiddleware, validarDados(criarAnimalValidator), (req, res) => AnimalController.cadastrar(req, res));
router.put("/animais/:id", authMiddleware, validarDados(criarAnimalValidator), (req, res) => AnimalController.atualizar(req, res));
router.patch("/animais/:id", authMiddleware, validarDados(atualizarAnimalValidator), (req, res) => AnimalController.atualizarParcial(req, res));
router.delete("/animais/:id", authMiddleware, (req, res) => AnimalController.deletar(req, res));

//EXPORTA AS ROTAS CONFIGURADAS PARA SEREM USADAS NO APP.TS
export default router;