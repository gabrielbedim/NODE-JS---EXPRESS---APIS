import express from "express"
import conectaNaDataBase from "./config/dbConnect.js"
import routes from "./routes/index.js"

const conexao = await conectaNaDataBase()

conexao.on("error", (erro) => {
    console.error("erro de conexão", erro);
})

conexao.once("open", () => {
   console.log("conexão com o banco feita com sucesso");
   
})

const app = express()
routes(app)


// app.use(express.json())

/*const livros = [
    {
        id: 1,
        titulo: "o senhor dos anéis",
    },
    {
        id:2,
        titulo: "o hobbit",
    }
]

function buscalivro(id) {
    return livros.findIndex(livro => {
        return livro.id === Number(id)
    })
}

// crud , create , read , update , delete 

//ler registros*/
// app.get("/", (req , res) => {
//      res.status(200).send("curso de node.js")
//  })

// app.get("/livros", async (req, res) => {
//        const listaLivros = await livro.find({ })
//         res.status(200).json(listaLivros)
// })

//  app.get("/livros/:id", (req, res) => {
 
//     const index = buscalivro(req.params.id)
//    res.status(200).json(livros[index])
// })

// //criar
// app.post("/livros", (req, res) => {
//     livros.push(req.body)
//     res.status(201).send("livro cadastrado com sucesso")
// })

// //atualizar
// app.put("/livros/:id", (req, res) => {
//     const index = buscalivro(req.params.id)
//     livros[index].titulo = req.body.titulo
//     res.status(200).json(livros)
// })

//deletar
app.delete("/livros/:id", (req, res) => {
    const index = buscalivro(req.params.id)
    livros.splice(index , 1)
    res.status(200).send("livro removido com sucesso")
})

export default app  

