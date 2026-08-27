# ✦ yt-dlp Local

Uma interface web local, moderna e simplificada para utilização do
[yt-dlp](https://github.com/yt-dlp/yt-dlp), permitindo baixar vídeos, áudios
e playlists através de uma interface gráfica.

O projeto foi pensado para uso **local**, com foco em simplicidade,
privacidade, facilidade de instalação e uma experiência visual moderna.

---

## 📌 Índice

- [Sobre o projeto](#-sobre-o-projeto)
- [Principais recursos](#-principais-recursos)
- [Interface e identidade visual](#-interface-e-identidade-visual)
- [Tema claro e escuro](#-tema-claro-e-escuro)
- [Fundo Slime / Lava Lamp](#-fundo-slime--lava-lamp)
- [Arquitetura](#-arquitetura)
- [Fluxograma](#-fluxograma)
- [Tecnologias](#-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Requisitos](#-requisitos)
- [Instalação no Linux](#-instalação-no-linux)
- [Instalação no Windows](#-instalação-no-windows)
- [Instalação no macOS](#-instalação-no-macos)
- [Execução](#-execução)
- [Configuração](#-configuração)
- [API](#-api)
- [Diretório de downloads](#-diretório-de-downloads)
- [FFmpeg](#-ffmpeg)
- [Validação e segurança](#-validação-e-segurança)
- [Tratamento de erros](#-tratamento-de-erros)
- [Solução de problemas](#-solução-de-problemas)
- [Testes](#-testes)
- [Performance](#-performance)
- [Acessibilidade](#-acessibilidade)
- [Roadmap](#-roadmap)
- [Contribuição](#-contribuição)
- [Reportando problemas](#-reportando-problemas)
- [Licença](#-licença)
- [Uso responsável](#-uso-responsável)

---

# 🎯 Sobre o projeto

O **yt-dlp Local** funciona como uma camada visual sobre o `yt-dlp`.

Em vez de executar comandos manualmente no terminal, o usuário acessa uma
interface web local, cola a URL do conteúdo, escolhe o formato e a qualidade
e inicia o download.

### Fluxo básico

```text
┌──────────────────────────────────────────────┐
│                  yt-dlp Local                │
├──────────────────────────────────────────────┤
│                                              │
│  URL do vídeo ou playlist                    │
│  ┌────────────────────────────────────────┐  │
│  │ https://exemplo.com/video              │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  Formato             Qualidade               │
│  ┌──────────────┐    ┌──────────────────┐    │
│  │ MP4 - Vídeo  │    │ Melhor disponível│    │
│  └──────────────┘    └──────────────────┘    │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │         ↓  Iniciar download         →  │  │
│  └────────────────────────────────────────┘  │
│                                              │
└──────────────────────────────────────────────┘
```

---

# ✨ Principais recursos

## 🎬 Downloads

- Download de vídeos.
- Download de áudio.
- Suporte a playlists.
- Escolha do formato.
- Escolha da qualidade.
- Melhor qualidade disponível.
- Qualidades específicas.
- Processamento utilizando `yt-dlp`.
- Conversão/processamento utilizando `FFmpeg` quando necessário.
- Área de feedback e status.
- Diretório dedicado para os arquivos baixados.

## 🎞️ Formatos

A interface pode oferecer:

- MP4 — vídeo.
- MP3 — áudio.

O suporte a outros formatos pode ser adicionado posteriormente.

## 📺 Qualidades

A interface pode disponibilizar:

- Melhor disponível.
- 2160p / 4K.
- 1440p.
- 1080p.
- 720p.
- 480p.
- 360p.

A disponibilidade real depende do conteúdo e dos formatos oferecidos pela
fonte.

---

# 🎨 Interface e identidade visual

A interface utiliza uma identidade visual inspirada em:

```text
NEON + CYBER + SLIME + LAVA LAMP
```

A proposta é criar uma aplicação:

- moderna;
- limpa;
- minimalista;
- tecnológica;
- fluida;
- visualmente marcante;
- sem excesso de elementos.

## 🎨 Paleta oficial

| Nome | HEX | Uso |
|---|---|---|
| Roxo Neon | `#BF00FF` | Ações, bordas e destaques |
| Rosa Neon | `#FF4FD8` | Destaques secundários e gradientes |
| Roxo Muito Escuro | `#1B0033` | Fundo do tema escuro |
| Roxo Intermediário | `#2E0A4F` | Cards e superfícies |
| Branco Lilás | `#F8F2FF` | Texto e superfícies do tema claro |

### Variáveis CSS sugeridas

```css
:root {
    --primary: #BF00FF;
    --secondary: #FF4FD8;
    --background-dark: #1B0033;
    --surface-dark: #2E0A4F;
    --light: #F8F2FF;
}
```

---

# 🌙 Tema claro e escuro

A aplicação possui suporte a:

```text
☀️ Tema claro
🌙 Tema escuro
```

A troca de tema deve ocorrer sem recarregar a página.

O CSS utiliza variáveis para permitir que os componentes se adaptem
automaticamente.

Exemplo:

```css
:root {
    --background: #F8F2FF;
    --surface: #ffffff;
    --text: #1B0033;
}

[data-theme="dark"] {
    --background: #1B0033;
    --surface: #2E0A4F;
    --text: #F8F2FF;
}
```

## 💾 Persistência

A preferência do usuário pode ser armazenada no `localStorage`.

Exemplo:

```text
localStorage
│
├── theme
│   └── dark
│
└── slimeAnimation
    └── true
```

Dessa forma, a preferência continua disponível após fechar e abrir novamente
o navegador.

---

# 🫧 Fundo Slime / Lava Lamp

O fundo da aplicação possui um efeito visual orgânico inspirado em uma
lâmpada de lava.

O efeito é construído com elementos posicionados no fundo e utiliza:

- gradientes;
- blur;
- transparência;
- glow;
- `transform`;
- escala;
- rotação;
- movimentação;
- animações CSS;
- diferentes velocidades;
- diferentes trajetórias.

Exemplo conceitual:

```text
                 ╭──────────╮
              ╭──╯  SLIME   ╰──╮
             ╱                  ╲
            │       ●            │
            │   ╭──────╮         │
            │  ╱        ╲        │
            │ │          │       │
            │  ╲   ●    ╱        │
            │   ╰──────╯         │
            │                    │
             ╲                  ╱
              ╰────────────────╯
```

O objetivo não é criar uma animação pesada, mas um movimento suave e
discreto que complemente a interface.

---

# 🎞️ Controle da animação

A animação vem **ativada por padrão**.

O usuário pode desativá-la através de um interruptor na interface.

Exemplo:

```text
┌────────────────────────┐
│ ✦ Animação      ●───── │
└────────────────────────┘
```

Quando desativada:

```text
┌────────────────────────┐
│ ✦ Animação      ─────● │
└────────────────────────┘
```

O estado pode ser controlado adicionando uma classe ao documento:

```css
.animations-disabled .blob {
    animation-play-state: paused !important;
}
```

Também é possível utilizar:

```css
@media (prefers-reduced-motion: reduce) {
    .blob {
        animation: none;
    }
}
```

---

# 🏗️ Arquitetura

O projeto segue uma arquitetura simples separando apresentação e
processamento.

```text
┌──────────────────────────────┐
│          NAVEGADOR           │
│                              │
│       HTML / CSS / JS        │
└──────────────┬───────────────┘
               │
               │ HTTP / JSON
               ▼
┌──────────────────────────────┐
│          BACKEND             │
│                              │
│       Python + Flask         │
│                              │
│  ┌────────────────────────┐  │
│  │ API de Download        │  │
│  │ API de Status          │  │
│  │ Health Check           │  │
│  └────────────────────────┘  │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│            yt-dlp            │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│            FFmpeg            │
│                              │
│ Conversão / processamento    │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│       Downloads_YTDLP        │
│                              │
│       Arquivos finais        │
└──────────────────────────────┘
```

---

# 🔄 Fluxograma

```mermaid
flowchart TD

    A[Usuário abre a aplicação] --> B[Interface Web]

    B --> C[Colar URL]

    C --> D[Escolher formato]

    D --> E[Escolher qualidade]

    E --> F[Clicar em Iniciar Download]

    F --> G{URL válida?}

    G -- Não --> H[Exibir erro]

    G -- Sim --> I[Criar tarefa de download]

    I --> J[yt-dlp]

    J --> K{FFmpeg necessário?}

    K -- Sim --> L[FFmpeg]

    K -- Não --> M[Processamento]

    L --> M

    M --> N[Salvar em Downloads_YTDLP]

    N --> O[Atualizar progresso]

    O --> P{Download concluído?}

    P -- Não --> O

    P -- Sim --> Q[Exibir Download Concluído]
```

---

# 🧩 Tecnologias

## Frontend

- HTML5
- CSS3
- JavaScript
- CSS Variables
- CSS Animations
- Fetch API
- LocalStorage
- Responsive Design

## Backend

- Python 3.10+
- Flask
- yt-dlp

## Processamento

- FFmpeg

## Testes

- pytest

---

# 📁 Estrutura do projeto

Estrutura recomendada:

```text
yt-dlp-local/
│
├── README.md
├── LICENSE
├── requirements.txt
├── .gitignore
│
├── backend/
│   ├── __init__.py
│   ├── app.py
│   ├── downloader.py
│   ├── config.py
│   └── utils.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── docs/
│   ├── architecture.md
│   └── screenshots/
│       ├── dark.png
│       ├── light.png
│       └── slime.png
│
├── tests/
│   ├── test_api.py
│   └── test_downloader.py
│
└── Downloads_YTDLP/
```

A pasta `Downloads_YTDLP` pode ser criada automaticamente durante a
inicialização.

---

# 📦 Requisitos

Antes de executar o projeto, tenha instalado:

### Obrigatórios

- Python 3.10 ou superior.
- pip.
- yt-dlp.
- FFmpeg.

### Recomendados

- Git.
- Navegador moderno.
- Ambiente virtual Python.
- pytest para testes.

---

# 🐧 Instalação no Linux

## 1. Atualizar os pacotes

Ubuntu/Debian:

```bash
sudo apt update
```

## 2. Instalar Python

```bash
sudo apt install python3 python3-pip python3-venv
```

Verificar:

```bash
python3 --version
pip3 --version
```

## 3. Instalar FFmpeg

```bash
sudo apt install ffmpeg
```

Verificar:

```bash
ffmpeg -version
```

## 4. Clonar o projeto

```bash
git clone https://github.com/Ivanzitus/Visual-para-o-YT-dlp
```

```bash
cd yt-dlp-local
```

## 5. Criar ambiente virtual

```bash
python3 -m venv .venv
```

## 6. Ativar ambiente virtual

```bash
source .venv/bin/activate
```

## 7. Instalar dependências

```bash
pip install -r requirements.txt
```

## 8. Executar

```bash
python3 backend/app.py
```

A aplicação deverá estar disponível em:

```text
http://127.0.0.1:5000
```

---

# 🪟 Instalação no Windows

## 1. Instalar Python

Instale Python 3.10 ou superior.

Durante a instalação, marque:

```text
☑ Add Python to PATH
```

Verifique:

```powershell
python --version
```

## 2. Instalar FFmpeg

Com `winget`:

```powershell
winget install Gyan.FFmpeg
```

Verifique:

```powershell
ffmpeg -version
```

Se o comando não for encontrado imediatamente, feche e abra novamente o
terminal.

## 3. Clonar o projeto

```powershell
git clone https://github.com/Ivanzitus/Visual-para-o-YT-dlp
```

```powershell
cd yt-dlp-local
```

## 4. Criar ambiente virtual

```powershell
python -m venv .venv
```

## 5. Ativar

PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Se houver bloqueio de execução:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Depois:

```powershell
.venv\Scripts\Activate.ps1
```

## 6. Instalar dependências

```powershell
pip install -r requirements.txt
```

## 7. Executar

```powershell
python backend/app.py
```

Acesse:

```text
http://127.0.0.1:5000
```

---

# 🍎 Instalação no macOS

## 1. Instalar Homebrew

Caso ainda não possua:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

## 2. Instalar Python

```bash
brew install python
```

Verificar:

```bash
python3 --version
```

## 3. Instalar FFmpeg

```bash
brew install ffmpeg
```

Verificar:

```bash
ffmpeg -version
```

## 4. Clonar o projeto

```bash
git clone https://github.com/Ivanzitus/Visual-para-o-YT-dlp
```

```bash
cd yt-dlp-local
```

## 5. Criar ambiente virtual

```bash
python3 -m venv .venv
```

## 6. Ativar

```bash
source .venv/bin/activate
```

## 7. Instalar dependências

```bash
pip install -r requirements.txt
```

## 8. Executar

```bash
python3 backend/app.py
```

Acesse:

```text
http://127.0.0.1:5000
```

---

# ⚡ Quick Start

Se Python e FFmpeg já estiverem instalados:

## Linux/macOS

```bash
git clone https://github.com/Ivanzitus/Visual-para-o-YT-dlp
cd yt-dlp-local
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python3 backend/app.py
```

## Windows

```powershell
git clone https://github.com/Ivanzitus/Visual-para-o-YT-dlp
cd yt-dlp-local
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python backend/app.py
```

Depois abra:

```text
http://127.0.0.1:5000
```

---

# ▶️ Execução

## Linux/macOS

```bash
source .venv/bin/activate
python3 backend/app.py
```

## Windows

```powershell
.venv\Scripts\Activate.ps1
python backend/app.py
```

Para sair do ambiente virtual:

```bash
deactivate
```

---

# ⚙️ Configuração

As configurações podem ser centralizadas em:

```text
backend/config.py
```

Exemplo:

```python
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

DOWNLOAD_DIR = BASE_DIR / "Downloads_YTDLP"

HOST = "127.0.0.1"

PORT = 5000
```

Uma configuração mais avançada pode permitir:

```text
DOWNLOAD_DIR
HOST
PORT
MAX_CONCURRENT_DOWNLOADS
DEFAULT_FORMAT
DEFAULT_QUALITY
```

---

# 📂 Diretório de downloads

A aplicação utiliza uma pasta dedicada:

```text
Downloads_YTDLP/
```

Exemplos:

### Linux

```text
/home/usuario/Downloads_YTDLP
```

### macOS

```text
/Users/usuario/Downloads_YTDLP
```

### Windows

```text
C:\Users\Usuario\Downloads_YTDLP
```

A pasta deve ser criada automaticamente caso ainda não exista.

Exemplo:

```python
DOWNLOAD_DIR.mkdir(parents=True, exist_ok=True)
```

---

# 🔌 API

O frontend conversa com o backend através de HTTP/JSON.

---

## Health Check

```http
GET /api/health
```

Exemplo:

```json
{
    "status": "ok",
    "ffmpeg": true,
    "ytdlp": true,
    "download_directory": "/home/user/Downloads_YTDLP"
}
```

---

# ⬇️ Iniciar download

```http
POST /api/download
```

Body:

```json
{
    "url": "https://exemplo.com/video",
    "format": "mp4",
    "quality": "1080"
}
```

Resposta esperada:

```json
{
    "job_id": "abc123",
    "status": "queued"
}
```

---

# 📊 Status do download

```http
GET /api/download/<job_id>
```

Exemplo:

```json
{
    "job_id": "abc123",
    "status": "downloading",
    "progress": 45.2,
    "speed": "4.2MiB/s",
    "eta": "00:31"
}
```

Possíveis estados:

```text
queued
starting
downloading
processing
completed
error
cancelled
```

---

# 🧠 Fluxo interno do download

```text
POST /api/download
        │
        ▼
Validar dados
        │
        ▼
Validar URL
        │
        ▼
Criar Job
        │
        ▼
yt-dlp
        │
        ├──────────────┐
        │              │
        ▼              ▼
   Download       FFmpeg
        │              │
        └──────┬───────┘
               ▼
       Downloads_YTDLP
               │
               ▼
       Atualizar status
               │
               ▼
           Frontend
```

---

# 🛡️ Validação e segurança

O projeto foi pensado inicialmente para execução local.

O servidor deve utilizar:

```text
127.0.0.1
```

em vez de disponibilizar a API publicamente.

## Não executar comandos arbitrários

O backend não deve montar comandos de shell diretamente com dados fornecidos
pelo usuário.

Evite:

```python
os.system(user_input)
```

e:

```python
subprocess.run(user_input, shell=True)
```

Prefira argumentos estruturados:

```python
subprocess.run(
    [
        "yt-dlp",
        "--format",
        format_value,
        url
    ],
    check=True
)
```

Sempre valide e normalize os parâmetros recebidos.

---

# 🔗 Validação de URL

O backend deve verificar:

- URL vazia;
- formato inválido;
- protocolo;
- domínio quando aplicável;
- caracteres inesperados;
- parâmetros de download permitidos.

Fluxo:

```text
URL recebida
     │
     ▼
URL vazia?
 ┌───┴────┐
Sim       Não
 │         │
 ▼         ▼
Erro    Validar URL
           │
           ▼
        URL válida?
        ┌───┴────┐
       Não       Sim
        │         │
        ▼         ▼
       Erro     yt-dlp
```

---

# ⚠️ FFmpeg

O FFmpeg é importante para operações como:

- conversão de áudio;
- geração de MP3;
- mesclagem de vídeo e áudio;
- processamento de streams separados;
- conversão de formatos.

Verifique:

```bash
ffmpeg -version
```

Se estiver ausente, o backend deve informar uma mensagem clara.

Exemplo:

```text
FFmpeg não encontrado.

Instale o FFmpeg para utilizar determinados formatos.
```

---

# 🧪 Verificação do ambiente

O backend pode verificar:

```text
Python
  │
  ├── Flask
  │
  ├── yt-dlp
  │
  └── FFmpeg
```

O endpoint:

```http
GET /api/health
```

pode retornar o estado desses componentes.

---

# ❌ Tratamento de erros

A aplicação deve converter erros técnicos em mensagens compreensíveis.

## URL inválida

```text
Não foi possível processar esta URL.
Verifique o endereço informado.
```

## FFmpeg ausente

```text
FFmpeg não encontrado.
Instale o FFmpeg para utilizar este formato.
```

## yt-dlp ausente

```text
yt-dlp não encontrado.
Verifique a instalação das dependências.
```

## Conteúdo indisponível

```text
O conteúdo não está disponível ou não pôde ser acessado.
```

## Download interrompido

```text
O download foi interrompido.
Você pode tentar novamente.
```

---

# 🛠️ Solução de problemas

## Python não encontrado

Linux/macOS:

```bash
python3 --version
```

Windows:

```powershell
python --version
```

Instale Python caso o comando não exista.

---

## pip não encontrado

Linux/macOS:

```bash
python3 -m pip --version
```

Windows:

```powershell
python -m pip --version
```

---

## yt-dlp não encontrado

Dentro do ambiente virtual:

```bash
pip install yt-dlp
```

Teste:

```bash
yt-dlp --version
```

---

## Flask não encontrado

```bash
pip install Flask
```

Ou:

```bash
pip install -r requirements.txt
```

---

## FFmpeg não encontrado

Teste:

```bash
ffmpeg -version
```

Se falhar, instale o FFmpeg conforme o seu sistema operacional.

---

## Porta 5000 ocupada

Altere:

```python
app.run(
    host="127.0.0.1",
    port=5001
)
```

Depois acesse:

```text
http://127.0.0.1:5001
```

---

## PowerShell bloqueando o ambiente virtual

Execute:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Depois:

```powershell
.venv\Scripts\Activate.ps1
```

---

# 🧹 Recriando o ambiente virtual

## Linux/macOS

```bash
deactivate
rm -rf .venv
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Windows

```powershell
deactivate
Remove-Item -Recurse -Force .venv
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

---

# 📋 requirements.txt

Exemplo mínimo:

```text
Flask>=3.0
yt-dlp
```

Para testes:

```text
pytest
```

Um `requirements.txt` inicial:

```text
Flask>=3.0
yt-dlp
pytest
```

Dependências adicionais podem ser incluídas conforme o backend evoluir.

---

# 🧪 Testes

Os testes podem ser executados com:

```bash
pytest
```

Estrutura:

```text
tests/
├── test_api.py
└── test_downloader.py
```

## Categorias recomendadas

### API

- Health check.
- URL vazia.
- URL inválida.
- Formato inválido.
- Qualidade inválida.
- Criação de job.
- Consulta de status.

### Downloader

- Inicialização.
- Diretório de download.
- Detecção do yt-dlp.
- Detecção do FFmpeg.
- Tratamento de erro.
- Atualização de progresso.

---

# ⚡ Performance

A interface deve priorizar animações eficientes.

Para os elementos Slime, dê preferência a:

```css
transform
opacity
```

em vez de alterar constantemente:

```css
top
left
width
height
```

Exemplo:

```css
.blob {
    will-change: transform;
}
```

A aplicação também permite desligar completamente a animação.

Isso ajuda em:

- notebooks;
- celulares;
- dispositivos com bateria limitada;
- computadores mais antigos;
- usuários que preferem uma interface estática.

---

# ♿ Acessibilidade

A interface deve respeitar:

```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

Também são recomendados:

- contraste adequado;
- foco visível;
- navegação por teclado;
- `aria-label` em controles;
- textos claros;
- botões com estados visuais;
- mensagens de erro compreensíveis.

---

# 📱 Responsividade

A interface deve funcionar em:

```text
Desktop
├── 1920px
├── 1440px
└── 1024px

Tablet
├── 768px
└── 600px

Mobile
├── 480px
└── 360px
```

Em telas pequenas:

- formulário passa para uma coluna;
- botões ocupam maior área;
- cards se adaptam;
- textos são redimensionados;
- elementos decorativos podem ser reduzidos;
- controles continuam acessíveis.

---

# 💾 Preferências do usuário

Preferências visuais podem ser armazenadas no navegador.

Exemplo:

```javascript
localStorage.setItem("theme", "dark");
localStorage.setItem("slimeAnimation", "true");
```

Ao carregar:

```javascript
const theme = localStorage.getItem("theme");
const slimeAnimation = localStorage.getItem("slimeAnimation");
```

O comportamento padrão recomendado é:

```text
Tema:
→ seguir preferência salva
→ caso não exista, usar preferência do sistema

Slime:
→ ativado
```

---

# 🎨 Organização do CSS

Uma organização recomendada:

```text
style.css
│
├── Variáveis
├── Reset
├── Base
├── Background
├── Slime
├── Header
├── Cards
├── Formulário
├── Inputs
├── Selects
├── Buttons
├── Status
├── Progress
├── Theme
├── Animation Toggle
├── Responsive
└── Accessibility
```

Isso facilita a manutenção da identidade visual.

---

# 🧱 Organização do JavaScript

O `app.js` pode ser dividido conceitualmente em:

```text
app.js
│
├── Inicialização
├── Tema
├── Animação
├── Formulário
├── Validação
├── API
├── Download
├── Status
└── Feedback
```

---

# 🔄 Ciclo de vida de um download

```text
           ┌──────────────┐
           │    QUEUED    │
           └──────┬───────┘
                  │
                  ▼
           ┌──────────────┐
           │   STARTING   │
           └──────┬───────┘
                  │
                  ▼
           ┌──────────────┐
           │  DOWNLOADING │
           └──────┬───────┘
                  │
                  ▼
           ┌──────────────┐
           │  PROCESSING  │
           └──────┬───────┘
                  │
            ┌─────┴─────┐
            ▼           ▼
     ┌────────────┐ ┌────────────┐
     │ COMPLETED  │ │   ERROR    │
     └────────────┘ └────────────┘
```

---

# 📊 Progresso

O frontend pode apresentar:

```text
Download
██████████████░░░░░░ 72%

Velocidade:
4.2 MiB/s

Restante:
00:31
```

Quando finalizado:

```text
✓ Download concluído

Arquivo salvo em:
Downloads_YTDLP/
```

---

# 📸 Screenshots

As imagens da documentação podem ficar em:

```text
docs/screenshots/
├── dark.png
├── light.png
└── slime.png
```

Exemplo:

## 🌙 Tema escuro

![yt-dlp Local - Dark Mode](docs/screenshots/dark.png)

## ☀️ Tema claro

![yt-dlp Local - Light Mode](docs/screenshots/light.png)

## 🫧 Slime / Lava Lamp

![yt-dlp Local - Slime](docs/screenshots/slime.png)

> As imagens acima são opcionais. Adicione os arquivos ao repositório para
> que apareçam no GitHub.

---

# 🗺️ Roadmap

## Interface

- [x] Interface web básica
- [x] Tema claro
- [x] Tema escuro
- [x] Identidade visual Neon
- [x] Paleta personalizada
- [x] Fundo Slime
- [x] Controle de animação
- [x] Persistência de preferências
- [ ] Preview da mídia
- [ ] Thumbnail
- [ ] Informações do vídeo
- [ ] Histórico
- [ ] Fila visual
- [ ] Botão para abrir diretório

## Download

- [x] MP4
- [x] MP3
- [x] Seleção de qualidade
- [ ] WebM
- [ ] M4A
- [ ] MKV
- [ ] WAV
- [ ] OGG
- [ ] Seleção de codec
- [ ] Seleção de FPS
- [ ] Seleção de bitrate

## Backend

- [x] API básica
- [x] Integração yt-dlp
- [x] Diretório automático
- [x] Health check
- [ ] Fila de downloads
- [ ] Cancelamento
- [ ] Downloads simultâneos
- [ ] WebSocket
- [ ] Logs estruturados
- [ ] Sistema de jobs persistente

## Qualidade de software

- [ ] Testes unitários completos
- [ ] Testes de integração
- [ ] CI/CD
- [ ] Lint
- [ ] Formatação automática
- [ ] Empacotamento
- [ ] Instalador para Windows
- [ ] AppImage para Linux
- [ ] Aplicativo macOS

---

# 🚀 Futuras versões

## v0.1 — MVP

- Interface básica.
- Flask.
- yt-dlp.
- MP4.
- MP3.
- Qualidade.
- Download local.

## v0.2 — UI

- Tema claro.
- Tema escuro.
- Nova identidade visual.
- Slime animado.
- Controle de animação.
- Responsividade.

## v0.3 — Download Manager

- Fila.
- Progresso.
- Cancelamento.
- Histórico.
- Downloads simultâneos.

## v0.4 — Informações da mídia

- Thumbnail.
- Título.
- Duração.
- Tamanho estimado.
- Formatos disponíveis.

## v1.0 — Release estável

- Instaladores.
- Testes completos.
- Documentação.
- Melhor tratamento de erros.
- Empacotamento multiplataforma.

---

# 🤝 Contribuição

Contribuições são bem-vindas.

## 1. Faça um fork

Crie um fork do projeto.

## 2. Clone

```bash
git clone https://github.com/Ivanzitus/Visual-para-o-YT-dlp
```

## 3. Crie uma branch

```bash
git checkout -b feature/minha-feature
```

## 4. Faça as alterações

Desenvolva e teste a funcionalidade.

## 5. Execute os testes

```bash
pytest
```

## 6. Commit

```bash
git add .
git commit -m "feat: adiciona nova funcionalidade"
```

## 7. Push

```bash
git push origin feature/minha-feature
```

Depois abra um Pull Request.

---

# 📝 Convenção de commits

Sugestão baseada em Conventional Commits:

```text
feat: nova funcionalidade
fix: correção de bug
docs: documentação
style: alterações visuais
refactor: refatoração
test: testes
chore: manutenção
perf: melhoria de performance
```

Exemplos:

```bash
git commit -m "feat: adiciona tema escuro"
```

```bash
git commit -m "fix: corrige progresso do download"
```

```bash
git commit -m "style: melhora animação slime"
```

---

# 🐛 Reportando problemas

Ao abrir uma issue, informe:

```text
Sistema operacional:
Versão do Python:
Versão do yt-dlp:
Versão do FFmpeg:
Versão do projeto:

Descrição:

Passos para reproduzir:

Resultado esperado:

Resultado obtido:

Mensagem de erro:
```

Nunca publique senhas, tokens, cookies ou outras informações sensíveis.

---

# 🔐 Privacidade

O projeto foi projetado para execução local.

Os arquivos baixados são armazenados na máquina do usuário.

O backend não precisa enviar os arquivos baixados para um servidor externo.

Ainda assim, o comportamento final depende da implementação e das fontes
utilizadas pelo usuário.

---

# ⚖️ Uso responsável

O `yt-dlp Local` é uma interface para o `yt-dlp`.

O usuário é responsável por utilizar a ferramenta de acordo com:

- legislação aplicável;
- direitos autorais;
- termos de serviço das plataformas;
- permissões necessárias para realizar downloads.

Baixe somente conteúdos que você tenha autorização para baixar.

O projeto não concede direitos sobre conteúdos protegidos por direitos
autorais e não deve ser utilizado para burlar controles de acesso ou
restrições aplicáveis.

---

# 📜 Licença

Defina a licença do projeto no arquivo:

```text
LICENSE
```

Algumas opções comuns para software open-source incluem:

```text
MIT
Apache-2.0
GPL-3.0
```

Escolha a licença de acordo com a forma como o projeto será distribuído e
com as obrigações das dependências utilizadas.

---

# 📚 Referências

- [yt-dlp](https://github.com/yt-dlp/yt-dlp)
- [Python](https://www.python.org/)
- [Flask](https://flask.palletsprojects.com/)
- [FFmpeg](https://ffmpeg.org/)

---

# ✦ yt-dlp Local

```text
             ╭─────────────────────╮
             │      yt-dlp Local   │
             ╰──────────┬──────────╯
                        │
            ┌───────────┴───────────┐
            │                       │
         Frontend                Backend
            │                       │
      HTML/CSS/JS                 Flask
            │                       │
            └───────────┬───────────┘
                        │
                      yt-dlp
                        │
                      FFmpeg
                        │
                        ▼
                Downloads_YTDLP
```

### Desenvolvido com

```text
HTML
CSS
JavaScript
Python
Flask
yt-dlp
FFmpeg
```

**Uma interface simples para uma ferramenta poderosa.**
