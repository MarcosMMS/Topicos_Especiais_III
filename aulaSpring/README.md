# 🏠 Aula Spring - Sistema de Gerenciamento de Pessoas

Este projeto é uma aplicação web completa com **Spring Boot** (backend) e **React** (frontend) para gerenciamento de pessoas.

## 🚀 Funcionalidades

- ✅ **CRUD completo** de pessoas (Criar, Ler, Atualizar, Deletar)
- ✅ **Interface moderna** e responsiva
- ✅ **Validação de dados** no frontend e backend
- ✅ **Banco de dados PostgreSQL** com JPA/Hibernate
- ✅ **API REST** com CORS configurado
- ✅ **Design responsivo** para mobile e desktop

## 🛠️ Tecnologias Utilizadas

### Backend
- **Spring Boot 3.x**
- **Spring Data JPA**
- **PostgreSQL**
- **Maven**

### Frontend
- **React 18**
- **Vite**
- **Axios** (para requisições HTTP)
- **CSS3** (design moderno)

## 📋 Pré-requisitos

- **Java 17+**
- **Node.js 16+**
- **PostgreSQL** (ou Docker)
- **Maven** (ou use o wrapper incluído)

## 🚀 Como Executar o Projeto

### **Opção 1: Execução Completa com Docker (Recomendado)**

```bash
# 1. Navegue para o diretório aulaSpring
cd aulaSpring

# 2. Execute o docker-compose para subir o banco
docker-compose up -d

# 3. Execute o backend Spring Boot
cd projeto
./mvnw spring-boot:run
# ou no Windows:
mvnw.cmd spring-boot:run

# 4. Em outro terminal, execute o frontend
cd ../frontend
npm install
npm run dev
```

### **Opção 2: Execução Manual**

#### **1. Configurar o Banco de Dados**

```bash
# Subir PostgreSQL com Docker
cd aulaSpring
docker-compose up -d
```

Ou configure um PostgreSQL local com:
- **Host:** localhost
- **Porta:** 5432
- **Database:** bd_spring
- **Usuário:** root
- **Senha:** root

#### **2. Executar o Backend**

```bash
cd aulaSpring/projeto
./mvnw spring-boot:run
```

O backend estará disponível em: `http://localhost:8080`

#### **3. Executar o Frontend**

```bash
# Em um novo terminal
cd aulaSpring/frontend
npm install
npm run dev
```

O frontend estará disponível em: `http://localhost:3000`

## 🌐 URLs de Acesso

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080
- **API Endpoints:**
  - `GET /pessoas` - Listar todas as pessoas
  - `GET /pessoas/{id}` - Buscar pessoa por ID
  - `POST /pessoas` - Criar nova pessoa
  - `PUT /pessoas/{id}` - Atualizar pessoa
  - `DELETE /pessoas/{id}` - Deletar pessoa

## 📁 Estrutura do Projeto

```
aulaSpring/
├── projeto/                 # Backend Spring Boot
│   ├── src/main/java/
│   │   └── com/example/projeto/
│   │       ├── controller/  # Controllers REST
│   │       ├── model/       # Entidades JPA
│   │       ├── repository/  # Repositórios JPA
│   │       └── service/     # Serviços de negócio
│   └── pom.xml
├── frontend/                # Frontend React
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── services/        # Serviços de API
│   │   └── App.jsx
│   └── package.json
└── docker-compose.yml       # Configuração do PostgreSQL
```

## 🔧 Configurações

### **Backend (application.properties)**
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/bd_spring
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
```

### **Frontend (vite.config.js)**
```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true
    }
  }
}
```

## 🐛 Solução de Problemas

### **Erro de Conexão com Banco**
- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no `application.properties`

### **Erro CORS no Frontend**
- O backend já está configurado com `@CrossOrigin`
- Verifique se o backend está rodando na porta 8080

### **Erro de Dependências**
```bash
# Backend
./mvnw clean install

# Frontend
npm install
```

## 📝 Exemplo de Uso

1. **Acesse** http://localhost:3000
2. **Clique** em "Nova Pessoa"
3. **Preencha** nome e idade
4. **Salve** a pessoa
5. **Visualize** na lista
6. **Edite** ou **exclua** conforme necessário

## 🎯 Próximos Passos

- [ ] Adicionar validações mais robustas
- [ ] Implementar paginação
- [ ] Adicionar filtros de busca
- [ ] Implementar autenticação
- [ ] Adicionar testes unitários

---

**Desenvolvido com ❤️ usando Spring Boot e React**
