//import http from "http"
import "dotenv/config"
import app from "./src/app.js"


const port = 3000

const rotas = {
    "/": "curso de node.js",
    "/livros": "entrei na rota livros",
    "/autores": "entrei na rota autores"
}


app.listen(port, () => {
    console.log("servidor escutando oeeeee")
})


