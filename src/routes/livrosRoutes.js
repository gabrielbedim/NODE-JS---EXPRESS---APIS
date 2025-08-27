
import express from 'express';
import LivroController from '../controllers/livroController.js';
import livroController from '../controllers/livroController.js';

const routes =   express.Router();

routes.get("/livros", LivroController.listaLivros);
routes.get("/livros/busca", livroController.listarLivrosPorEditora)
routes.get("/livros/:id", LivroController.listaLivrosPorId);
routes.post("/livros", LivroController.cadastrarLivro);
routes.put("/livros/:id", LivroController.atualizarLivros);
routes.delete("/livros/:id", LivroController.deletarLivros);

export default routes;         