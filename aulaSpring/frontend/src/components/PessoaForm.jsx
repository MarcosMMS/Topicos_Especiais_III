import React, { useState } from 'react';

const PessoaForm = ({ pessoa, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    nome: pessoa?.nome || '',
    idade: pessoa?.idade || ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar erro quando o usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }

    if (!formData.idade || formData.idade <= 0) {
      newErrors.idade = 'Idade deve ser um número positivo';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const pessoaData = {
        nome: formData.nome.trim(),
        idade: parseInt(formData.idade)
      };
      
      onSubmit(pessoaData);
    }
  };

  return (
    <div className="card">
      <h2>{isEditing ? 'Editar Pessoa' : 'Nova Pessoa'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nome">Nome:</label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Digite o nome da pessoa"
            className={errors.nome ? 'error' : ''}
          />
          {errors.nome && <div className="error" style={{marginTop: '0.5rem', padding: '0.5rem'}}>{errors.nome}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="idade">Idade:</label>
          <input
            type="number"
            id="idade"
            name="idade"
            value={formData.idade}
            onChange={handleChange}
            placeholder="Digite a idade"
            min="1"
            max="150"
            className={errors.idade ? 'error' : ''}
          />
          {errors.idade && <div className="error" style={{marginTop: '0.5rem', padding: '0.5rem'}}>{errors.idade}</div>}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" className="btn">
            {isEditing ? 'Atualizar' : 'Criar'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default PessoaForm;
