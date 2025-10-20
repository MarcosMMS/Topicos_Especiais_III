import React from 'react';

const PessoaList = ({ pessoas, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="card">
        <h2>Lista de Pessoas</h2>
        <div className="loading">Carregando pessoas...</div>
      </div>
    );
  }

  if (!pessoas || pessoas.length === 0) {
    return (
      <div className="card">
        <h2>Lista de Pessoas</h2>
        <div className="empty-state">
          <h3>Nenhuma pessoa cadastrada</h3>
          <p>Adicione uma nova pessoa usando o formulário ao lado.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Lista de Pessoas ({pessoas.length})</h2>
      <div>
        {pessoas.map((pessoa) => (
          <div key={pessoa.id} className="pessoa-item">
            <div className="pessoa-info">
              <h3>{pessoa.nome}</h3>
              <p>ID: {pessoa.id} | Idade: {pessoa.idade} anos</p>
            </div>
            <div className="pessoa-actions">
              <button 
                className="btn btn-secondary" 
                onClick={() => onEdit(pessoa)}
              >
                Editar
              </button>
              <button 
                className="btn btn-danger" 
                onClick={() => onDelete(pessoa.id)}
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PessoaList;
