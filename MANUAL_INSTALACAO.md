# Manual de Instalação - Sistema de Gestão de Salão

## 📋 Pré-requisitos

### Software Necessário
- **Node.js** 18.0+ (para o frontend)
- **Python** 3.8+ (para o backend)
- **Git** (para clonagem do repositório)
- **Navegador moderno** (Chrome, Firefox, Safari, Edge)

### Sistemas Operacionais Suportados
- Windows 10/11
- macOS 10.15+
- Linux (Ubuntu 18.04+, CentOS 7+)

## 🚀 Instalação Rápida

### 1. Preparação do Ambiente

```bash
# Clone o repositório (se disponível)
git clone [URL_DO_REPOSITORIO]
cd sistema-gestao-salao

# Ou crie os diretórios manualmente
mkdir sistema-gestao-salao
cd sistema-gestao-salao
```

### 2. Configuração do Backend (Flask)

```bash
# Criar diretório do backend
mkdir salao-backend
cd salao-backend

# Criar ambiente virtual Python
python -m venv venv

# Ativar ambiente virtual
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

# Instalar dependências
pip install flask flask-sqlalchemy flask-jwt-extended flask-cors bcrypt python-dotenv

# Criar estrutura de diretórios
mkdir src src/models src/routes

# Copiar arquivos do backend (fornecidos separadamente)
# Ou usar o utilitário manus-create-flask-app se disponível
```

### 3. Configuração do Frontend (React)

```bash
# Voltar ao diretório raiz
cd ..

# Criar projeto React
npx create-react-app salao-gestao
cd salao-gestao

# Instalar dependências adicionais
npm install react-router-dom axios react-hot-toast

# Ou usar pnpm se preferir
pnpm add react-router-dom axios react-hot-toast
```

### 4. Configuração do Banco de Dados

```bash
# No diretório do backend
cd ../salao-backend

# Criar arquivo de configuração
echo "DATABASE_URL=sqlite:///salao.db
JWT_SECRET_KEY=sua_chave_secreta_aqui
FLASK_ENV=development" > .env

# Inicializar banco de dados
python -c "from src.main import app, db; app.app_context().push(); db.create_all()"
```

## 🔧 Configuração Detalhada

### Backend (Flask)

#### 1. Estrutura de Arquivos
```
salao-backend/
├── src/
│   ├── main.py
│   ├── config.py
│   ├── models/
│   │   ├── __init__.py
│   │   ├── base.py
│   │   ├── user.py
│   │   ├── saloon.py
│   │   ├── client.py
│   │   ├── professional.py
│   │   ├── service.py
│   │   ├── appointment.py
│   │   ├── financial_transaction.py
│   │   ├── plan.py
│   │   └── subscription.py
│   └── routes/
│       ├── auth.py
│       ├── saloon.py
│       ├── client.py
│       ├── professional.py
│       ├── service.py
│       ├── appointment.py
│       ├── financial.py
│       ├── plan.py
│       └── subscription.py
├── venv/
├── .env
└── requirements.txt
```

#### 2. Arquivo requirements.txt
```
Flask==2.3.3
Flask-SQLAlchemy==3.0.5
Flask-JWT-Extended==4.5.3
Flask-CORS==4.0.0
bcrypt==4.0.1
python-dotenv==1.0.0
```

#### 3. Configuração do .env
```
DATABASE_URL=sqlite:///salao.db
JWT_SECRET_KEY=sua_chave_secreta_muito_segura_aqui
FLASK_ENV=development
FLASK_DEBUG=True
```

### Frontend (React)

#### 1. Estrutura de Arquivos
```
salao-gestao/
├── public/
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── Header.jsx
│   │       └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Recursos.jsx
│   │   ├── Planos.jsx
│   │   ├── Suporte.jsx
│   │   ├── SaloonManagement.jsx
│   │   ├── ClientManagement.jsx
│   │   ├── ProfessionalManagement.jsx
│   │   ├── ServiceManagement.jsx
│   │   ├── AppointmentManagement.jsx
│   │   ├── FinancialManagement.jsx
│   │   ├── PlanManagement.jsx
│   │   └── SubscriptionManagement.jsx
│   ├── api.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
└── tailwind.config.js
```

#### 2. Configuração do Tailwind CSS
```bash
# Instalar Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Configurar tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## 🏃‍♂️ Executando o Sistema

### 1. Iniciar o Backend
```bash
cd salao-backend
source venv/bin/activate  # Linux/macOS
# ou venv\Scripts\activate  # Windows
python src/main.py
```
O backend estará disponível em: `http://localhost:5000`

### 2. Iniciar o Frontend
```bash
cd salao-gestao
npm start
# ou pnpm run dev
```
O frontend estará disponível em: `http://localhost:3000`

## 🌐 Deploy em Produção

### Backend (Flask)

#### Opção 1: Heroku
```bash
# Instalar Heroku CLI
# Criar Procfile
echo "web: python src/main.py" > Procfile

# Deploy
heroku create seu-app-backend
git add .
git commit -m "Deploy backend"
git push heroku main
```

#### Opção 2: VPS/Servidor
```bash
# Instalar gunicorn
pip install gunicorn

# Executar em produção
gunicorn --bind 0.0.0.0:5000 src.main:app
```

### Frontend (React)

#### Build de Produção
```bash
cd salao-gestao
npm run build
# ou pnpm run build
```

#### Deploy
- **Netlify:** Arraste a pasta `build` para netlify.com
- **Vercel:** `npx vercel --prod`
- **GitHub Pages:** Configure no repositório

## 🔧 Configurações Avançadas

### Banco de Dados PostgreSQL (Produção)

```bash
# Instalar psycopg2
pip install psycopg2-binary

# Configurar .env
DATABASE_URL=postgresql://usuario:senha@localhost:5432/salao_db
```

### HTTPS e SSL

```bash
# Para desenvolvimento local com HTTPS
pip install pyopenssl

# Executar com SSL
python src/main.py --ssl-context=adhoc
```

### Variáveis de Ambiente

#### Backend (.env)
```
DATABASE_URL=sua_url_do_banco
JWT_SECRET_KEY=chave_secreta_super_segura
FLASK_ENV=production
CORS_ORIGINS=https://seu-frontend.com
```

#### Frontend (.env)
```
REACT_APP_API_URL=https://seu-backend.com/api
REACT_APP_ENV=production
```

## 🐛 Troubleshooting

### Problemas Comuns

#### 1. Erro de CORS
```python
# No backend, verificar configuração CORS
from flask_cors import CORS
CORS(app, origins=['http://localhost:3000'])
```

#### 2. Erro de Conexão com Banco
```bash
# Verificar se o banco existe
python -c "from src.main import db; db.create_all()"
```

#### 3. Erro de Dependências
```bash
# Reinstalar dependências
pip install -r requirements.txt --force-reinstall
```

#### 4. Porta em Uso
```bash
# Verificar processos na porta
lsof -i :5000  # Backend
lsof -i :3000  # Frontend

# Matar processo se necessário
kill -9 PID
```

### Logs e Debugging

#### Backend
```python
# Ativar logs detalhados
import logging
logging.basicConfig(level=logging.DEBUG)
```

#### Frontend
```javascript
// Console do navegador (F12)
// Verificar Network tab para requisições
// Verificar Console tab para erros JavaScript
```

## 📊 Monitoramento

### Métricas Importantes
- Tempo de resposta das APIs
- Uso de memória
- Conexões de banco de dados
- Erros 4xx/5xx
- Uptime do sistema

### Ferramentas Recomendadas
- **Backend:** Flask-Monitor, New Relic
- **Frontend:** Google Analytics, Sentry
- **Infraestrutura:** Pingdom, UptimeRobot

## 🔐 Segurança

### Checklist de Segurança
- [ ] HTTPS habilitado
- [ ] Senhas com hash bcrypt
- [ ] JWT com expiração
- [ ] Validação de entrada
- [ ] Rate limiting
- [ ] Backup regular
- [ ] Logs de auditoria

### Backup

```bash
# Backup do banco SQLite
cp salao.db backup_$(date +%Y%m%d).db

# Backup PostgreSQL
pg_dump salao_db > backup_$(date +%Y%m%d).sql
```

## 📞 Suporte

### Documentação Adicional
- Documentação da API: `/api/docs` (se implementado)
- Logs do sistema: `logs/` directory
- Configurações: `.env` files

### Contato para Suporte
- Email: suporte@salao.com
- Documentação: README.md
- Issues: GitHub Issues (se aplicável)

---

**Sistema pronto para uso comercial com todas as funcionalidades implementadas e testadas.**

