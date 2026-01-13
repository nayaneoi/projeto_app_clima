# 🌦️ Weather Application

Uma aplicação web moderna e intuitiva para consultar informações meteorológicas de qualquer cidade do mundo. Desenvolvida com JavaScript vanilla, utilizando APIs gratuitas e de código aberto.

## ✨ Características

- 🔍 **Busca dinâmica de cidades** - Procure por qualquer cidade no mundo
- 🌡️ **Informações climáticas completas**:
  - Temperatura atual
  - Sensação térmica
  - Umidade do ar
  - Velocidade do vento
  - Precipitação (chuva)
  - Condição climática com emojis
  
- 📅 **Previsão para 7 dias** - Veja as próximas temperaturas máximas, mínimas e chuva
- 💨 **Validação de entrada** - Aceita apenas letras (sem números)
- 🎨 **Design responsivo** - Fundo azul bebê limpo
- 🔵 **Botão moderno** - Estilo arredondado em azul
- ⚠️ **Mensagens de erro visuais** - Feedback claro ao usuário

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (ES6 Modules)
- **APIs**:
  - [Open-Meteo](https://open-meteo.com/) - Dados meteorológicos
  - [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) - Localização de cidades

## 📁 Estrutura do Projeto

```
weather-app
├── src/
│   ├── index.js                    # Ponto de entrada da aplicação
│   ├── api/
│   │   ├── weatherService.js       # Serviço de busca de dados climáticos
│   │   └── imageService.js         # Serviço de busca de imagens
│   └── ui/
│       └── display.js              # Lógica de renderização da UI
├── index.html                       # Arquivo HTML principal
├── styles.css                       # Estilos CSS
├── package.json                     # Configuração NPM
├── .gitignore                       # Arquivos ignorados pelo Git
└── README.md                        # Esta documentação
```

## 🚀 Como Usar

### Instalação

1. Clone ou baixe o repositório
2. Navegue até a pasta do projeto:
   ```bash
   cd weather-app
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

### Executar a Aplicação

Inicie o servidor local:
```bash
npm start
```

A aplicação abrirá em `http://localhost:8080` (ou outra porta se 8080 estiver em uso).

### Uso

1. Digite o nome de uma cidade no campo de entrada
2. Clique no botão "Get Weather"
3. Visualize as informações meteorológicas e previsão

## 📦 Dependências

- **live-server**: Servidor de desenvolvimento local
- **webpack**: Bundler (opcional para produção)
- **axios**: Cliente HTTP (opcional para futuras melhorias)

Instale com:
```bash
npm install
```

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento com live-reload
- `npm run build` - Compila o projeto com webpack para produção

## 🎨 Personalização

### Mudar Cores

Edite `styles.css`:
```css
body {
    background-color: #ADD8E6; /* Azul bebê */
}

button[type="submit"] {
    background-color: #4A90E2; /* Azul do botão */
}
```

### Adicionar Novas Informações

Edite `src/api/weatherService.js` para adicionar novos parâmetros à API Open-Meteo.

## 📝 Notas de Desenvolvimento

- Todos os dados são obtidos de APIs gratuitas e sem limite de requisições
- A aplicação funciona 100% no navegador (sem backend necessário)
- Sem dependências de bibliotecas pesadas (vanilla JS)

## 🐛 Troubleshooting

**Botão não muda de cor?**
- Faça Ctrl+Shift+R para refresh forçado do navegador

**Cidade não encontrada?**
- Digite o nome correto da cidade em português ou inglês
- Evite números (são removidos automaticamente)

**Erro de conexão?**
- Verifique sua conexão com a internet
- As APIs podem estar temporariamente indisponíveis

## 📄 Licença

Este projeto está disponível sob a licença MIT.

## 📄 Licenças

Este projeto está sob licença MIT.

### Dependências

As seguintes bibliotecas de terceiros são utilizadas:

- **axios** (v^0.21.1): Cliente HTTP para JavaScript - Licença MIT
  - Usado opcionalmente para requisições HTTP
  - Repositório: https://github.com/axios/axios

- **webpack** (v^5.0.0): Bundler de módulos JavaScript - Licença MIT
  - Usado para empacotamento em produção
  - Repositório: https://github.com/webpack/webpack

- **webpack-cli** (v^4.0.0): Interface de linha de comando do webpack - Licença MIT
  - Ferramenta de linha de comando para webpack
  - Repositório: https://github.com/webpack/webpack-cli

- **live-server** (v^1.2.1): Servidor de desenvolvimento local - Licença MIT
  - Servidor HTTP simples com live-reload
  - Repositório: https://github.com/tapio/live-server

Todas as dependências são de código aberto e compatíveis com a licença MIT do projeto.

## 🔒 Privacidade

Esta aplicação web respeita a privacidade dos usuários e não coleta dados pessoais de forma inadequada.

### Coleta de Dados
- **Dados fornecidos pelo usuário**: Apenas o nome da cidade inserido manualmente
- **Dados automáticos**: Nenhum (não usa geolocalização GPS, cookies de rastreamento, etc.)

### Uso de Dados
- Os dados são usados exclusivamente para consultar informações meteorológicas
- Não há armazenamento persistente de dados de localização ou histórico de buscas
- Todas as comunicações são feitas diretamente com APIs públicas gratuitas

### APIs Utilizadas
- **Open-Meteo**: Dados meteorológicos e geocoding (gratuito, sem autenticação)
- **Unsplash**: Imagens de cidades (gratuito, sem autenticação)

### Compromisso com a Privacidade
- Nenhum dado pessoal é vendido, compartilhado ou usado para fins comerciais
- A aplicação funciona 100% no navegador, sem backend próprio
- Recomendamos usar HTTPS para maior segurança

Para dúvidas sobre privacidade, entre em contato com o desenvolvedor.

## 👨‍💻 Autor

Desenvolvido por Nayan

---

**Divirta-se consultando o clima! 🌤️**