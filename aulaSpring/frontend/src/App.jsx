import React, { useState, useEffect } from 'react';
import PessoaForm from './components/PessoaForm';
import PessoaList from './components/PessoaList';
import { pessoaService } from './services/api';

function App() {
  const [pessoas, setPessoas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingPessoa, setEditingPessoa] = useState(null);

  // Carregar pessoas ao inicializar
  useEffect(() => {
    carregarPessoas();
  }, []);

  const carregarPessoas = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await pessoaService.listarPessoas();
      setPessoas(data);
    } catch (err) {
      setError('Erro ao carregar pessoas. Verifique se o backend está rodando.');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePessoa = async (pessoaData) => {
    try {
      setError('');
      setSuccess('');
      await pessoaService.criarPessoa(pessoaData);
      setSuccess('Pessoa criada com sucesso!');
      setShowForm(false);
      carregarPessoas();
    } catch (err) {
      setError('Erro ao criar pessoa. Tente novamente.');
      console.error('Erro:', err);
    }
  };

  const handleEditPessoa = async (pessoaData) => {
    try {
      setError('');
      setSuccess('');
      await pessoaService.atualizarPessoa(editingPessoa.id, pessoaData);
      setSuccess('Pessoa atualizada com sucesso!');
      setShowForm(false);
      setEditingPessoa(null);
      carregarPessoas();
    } catch (err) {
      setError('Erro ao atualizar pessoa. Tente novamente.');
      console.error('Erro:', err);
    }
  };

  const handleDeletePessoa = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta pessoa?')) {
      try {
        setError('');
        setSuccess('');
        await pessoaService.deletarPessoa(id);
        setSuccess('Pessoa excluída com sucesso!');
        carregarPessoas();
      } catch (err) {
        setError('Erro ao excluir pessoa. Tente novamente.');
        console.error('Erro:', err);
      }
    }
  };

  const handleEdit = (pessoa) => {
    setEditingPessoa(pessoa);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPessoa(null);
  };

  const handleSubmit = (pessoaData) => {
    if (editingPessoa) {
      handleEditPessoa(pessoaData);
    } else {
      handleCreatePessoa(pessoaData);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🏠 Sistema de Gerenciamento de Pessoas</h1>
        <p>Gerencie pessoas com Spring Boot e React</p>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="grid">
        <div>
          {!showForm ? (
            <div className="card">
              <h2>Gerenciar Pessoas</h2>
              <p>Adicione, edite ou visualize as pessoas cadastradas no sistema.</p>
              <button 
                className="btn" 
                onClick={() => setShowForm(true)}
              >
                ➕ Nova Pessoa
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={carregarPessoas}
                style={{ marginLeft: '0.5rem' }}
              >
                🔄 Atualizar Lista
              </button>
            </div>
          ) : (
            <PessoaForm
              pessoa={editingPessoa}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isEditing={!!editingPessoa}
            />
          )}
        </div>

        <div>
          <PessoaList
            pessoas={pessoas}
            onEdit={handleEdit}
            onDelete={handleDeletePessoa}
            loading={loading}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem', textAlign: 'center' }}>
        <h3>📊 Estatísticas</h3>
        <p>Total de pessoas cadastradas: <strong>{pessoas.length}</strong></p>
        {pessoas.length > 0 && (
          <p>
            Idade média: <strong>
              {Math.round(pessoas.reduce((acc, p) => acc + p.idade, 0) / pessoas.length)} anos
            </strong>
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
