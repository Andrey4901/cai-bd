import React, { useState, useEffect } from 'react';

function App() {
  // Estados para o formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');
  
  // Estado para armazenar a lista vinda do banco de dados
  const [pessoas, setPessoas] = useState([]);

  // Função para buscar as pessoas no backend (GET)
  const listarPessoas = async () => {
    try {
      const response = await fetch('http://localhost:8080/pessoa');
      const data = await response.json();
      setPessoas(data); // Guarda o array de pessoas no estado do React
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
    }
  };

  // useEffect para carregar a lista automaticamente ao abrir a página
  useEffect(() => {
    listarPessoas();
  }, []);

  // Função para enviar os dados do formulário para o backend (POST)
  const salvarPessoa = async (e) => {
    e.preventDefault(); // Evita que a página recarregue ao enviar o form

    // Monta o JSON exatamente como o seu Node.js está esperando
    const novaPessoa = { 
      nome: nome, 
      email: email, 
      idade: Number(idade) // Garante que a idade vá como número
    };

    try {
      const response = await fetch('http://localhost:8080/pessoa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Avisa o Node que estamos mandando um JSON
        },
        body: JSON.stringify(novaPessoa)
      });

      if (response.ok) {
        alert('Pessoa salva com sucesso no MongoDB!');
        // Limpa os campos do formulário
        setNome('');
        setEmail('');
        setIdade('');
        // Atualiza a lista exibida na tela automaticamente
        listarPessoas();
      } else {
        alert('Erro ao salvar. Verifique o console.');
      }
    } catch (error) {
      console.error('Erro de conexão ao salvar:', error);
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto' }}>
      <h2>Cadastro de Pessoas</h2>
      
      {/* Formulário de Inserção */}
      <form onSubmit={salvarPessoa} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <input 
          type="text" 
          placeholder="Nome" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
          required 
          style={{ padding: '8px' }}
        />
        <input 
          type="email" 
          placeholder="E-mail" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: '8px' }}
        />
        <input 
          type="number" 
          placeholder="Idade" 
          value={idade} 
          onChange={(e) => setIdade(e.target.value)} 
          required 
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          Salvar no Banco
        </button>
      </form>

      <hr />

      {/* Lista de Exibição */}
      <h2>Pessoas Cadastradas</h2>
      {pessoas.length === 0 ? (
        <p>Nenhuma pessoa cadastrada ainda.</p>
      ) : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {pessoas.map((pessoa) => (
            <li key={pessoa._id} style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '5px' }}>
              <strong>{pessoa.nome}</strong> - {pessoa.email} ({pessoa.idade} anos)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;