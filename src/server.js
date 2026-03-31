const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // 1. Importa o CORS

const app = express(); // 2. CRIA a variável 'app' PRIMEIRO

// 3. AGORA SIM você pode usar o 'app' para habilitar o CORS e o JSON
app.use(cors()); 
app.use(express.json());

// ==========================================
// 1. ARQUIVO DE CONFIGURAÇÃO (Conexão)
// ==========================================
mongoose.connect('mongodb://localhost:27017/test').then(() => {
    console.log("Conexão com MongoDB realizada com sucesso!");
}).catch((err) => {
    console.log("Erro de conexão: ", err);
});

// ==========================================
// 2. CRIAÇÃO DO MODEL (Pode ser global aqui)
// ==========================================
const UsuarioSchema = new mongoose.Schema({
    nome: String,
    email: String,
    idade: Number
});

// Criando o modelo e disponibilizando globalmente neste arquivo
const UsuarioModel = mongoose.model('Usuario', UsuarioSchema);

// ==========================================
// 3. ROTAS / CONTROLADORES
// ==========================================

// Rota POST: localhost:8080/pessoa
// Objetivo: Receber um JSON e salvar no MongoDB
app.post('/pessoa', async (req, res) => {
    try {
        // Pegamos os dados que vieram no corpo da requisição
        const { nome, email, idade } = req.body;

        // Criamos a instância do novo usuário usando o Model
        const novoUsuario = new UsuarioModel({
            nome: nome,
            email: email,
            idade: idade
        });

        // Salvamos no banco
        await novoUsuario.save();

        // Devolvemos um JSON confirmando o sucesso (Status 201 - Created)
        res.status(201).json({ 
            mensagem: "Usuário salvo com sucesso!", 
            dados: novoUsuario 
        });

    } catch (err) {
        res.status(500).json({ 
            mensagem: "Erro ao salvar no banco de dados.", 
            erro: err.message 
        });
    }
});

// Rota GET: localhost:8080/pessoa
// Objetivo: Buscar todos os cadastros no MongoDB e devolver em JSON
app.get('/pessoa', async (req, res) => {
    try {
        // Realiza a busca de todos os documentos na coleção 'usuarios'
        const usuarios = await UsuarioModel.find();
        
        // Devolve o array de usuários encontrados em formato JSON (Status 200 - OK)
        res.status(200).json(usuarios);

    } catch (err) {
        res.status(500).json({ 
            mensagem: "Erro ao buscar dados.", 
            erro: err.message 
        });
    }
});

// ==========================================
// 4. INICIALIZAÇÃO DO SERVIDOR
// ==========================================
app.listen(8080, () => {
    console.log("Servidor backend rodando na porta http://localhost:8080");
});