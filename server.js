require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Conexão com MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Conectado ao MongoDB Atlas'))
.catch(err => {
    console.error('❌ Erro ao conectar no MongoDB:', err);
    process.exit(1);
});

// Definição dos Schemas
const ServicoSchema = new mongoose.Schema({
    tecnico: String,
    descricao: String,
    valor: Number,
    comissao: Number,
    data: { type: Date, default: Date.now }
});

const InvestimentoSchema = new mongoose.Schema({
    tecnico: String,
    descricao: String,
    valor: Number,
    data: { type: Date, default: Date.now }
});

// Modelos
const Servico = mongoose.model('Servico', ServicoSchema);
const Investimento = mongoose.model('Investimento', InvestimentoSchema);

// Rotas
app.get('/', (req, res) => {
    res.send('🚀 API da Loja Leon funcionando!');
});

// Serviços
app.post('/servicos', async (req, res) => {
    try {
        const servico = new Servico(req.body);
        await servico.save();
        res.json(servico);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/servicos', async (req, res) => {
    const servicos = await Servico.find();
    res.json(servicos);
});

// Investimentos
app.post('/investimentos', async (req, res) => {
    try {
        const investimento = new Investimento(req.body);
        await investimento.save();
        res.json(investimento);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/investimentos', async (req, res) => {
    const investimentos = await Investimento.find();
    res.json(investimentos);
});

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
