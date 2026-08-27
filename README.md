# yt-dlp Local

> Interface web local e simplificada para downloads utilizando `yt-dlp`, com suporte a vídeo, áudio, playlists, seleção de qualidade e acompanhamento do progresso.

![Python](https://img.shields.io/badge/Python-3.11%2B-blue)
![Flask](https://img.shields.io/badge/Backend-Flask-green)
![yt--dlp](https://img.shields.io/badge/Downloader-yt--dlp-red)
![FFmpeg](https://img.shields.io/badge/Media-FFmpeg-purple)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Sumário

* [Sobre o projeto](#-sobre-o-projeto)
* [Objetivos](#-objetivos)
* [Funcionalidades](#-funcionalidades)
* [Tecnologias](#-tecnologias)
* [Arquitetura](#-arquitetura)
* [Fluxograma](#-fluxograma)
* [Estrutura do projeto](#-estrutura-do-projeto)
* [Requisitos](#-requisitos)
* [Instalação](#-instalação)

  * [Linux](#linux)
  * [Windows](#windows)
  * [macOS](#macos)
* [Instalação do FFmpeg](#-instalação-do-ffmpeg)
* [Instalação do projeto](#-instalação-do-projeto)
* [Execução](#-execução)
* [Primeiro uso](#-primeiro-uso)
* [Pasta de downloads](#-pasta-de-downloads)
* [Formatos e qualidades](#-formatos-e-qualidades)
* [API](#-api)
* [Tratamento de erros](#-tratamento-de-erros)
* [Segurança](#-segurança)
* [Solução de problemas](#-solução-de-problemas)
* [Desenvolvimento](#-desenvolvimento)
* [Roadmap](#-roadmap)
* [Contribuição](#-contribuição)
* [Licença](#-licença)
* [Aviso de uso](#-aviso-de-uso)

---

# 📌 Sobre o projeto

O **yt-dlp Local** é uma aplicação local que fornece uma interface web simples para utilizar o `yt-dlp` sem precisar trabalhar diretamente com comandos no terminal.

A aplicação é dividida em duas partes:

```text
┌─────────────────────────────────────────────┐
│                  FRONTEND                   │
│                                             │
│ HTML + CSS + JavaScript                     │
│                                             │
│ • URL                                       │
│ • Formato                                   │
│ • Qualidade                                 │
│ • Botão de download                         │
│ • Status / progresso                        │
└──────────────────────┬──────────────────────┘
                       │
                       │ HTTP / JSON
                       ▼
┌─────────────────────────────────────────────┐
│                  BACKEND                    │
│                                             │
│ Python + Flask                              │
│                                             │
│ • Validação                                │
│ • Jobs                                      │
│ • yt-dlp                                   │
│ • FFmpeg                                   │
│ • Controle de downloads                    │
└──────────────────────┬──────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────┐
│              DOWNLOADS_YTDLP                │
│                                             │
│ • vídeos                                    │
│ • áudios                                    │
│ • playlists                                 │
└─────────────────────────────────────────────┘
```

O projeto foi pensado principalmente para **uso local**, sem necessidade de servidor externo, banco de dados ou serviços de terceiros.

---

# 🎯 Objetivos

O projeto busca oferecer uma experiência simples:

1. Abrir a aplicação no navegador.
2. Colar uma URL.
3. Escolher vídeo ou áudio.
4. Escolher a qualidade.
5. Iniciar o download.
6. Acompanhar o progresso.
7. Encontrar o arquivo automaticamente na pasta de downloads.

---

# ✨ Funcionalidades

## Atualmente

* [x] Interface web local
* [x] Campo para URL
* [x] Download de vídeos
* [x] Download de áudio
* [x] MP4
* [x] MP3
* [x] Melhor qualidade disponível
* [x] 1080p
* [x] 720p
* [x] 480p
* [x] 360p
* [x] Suporte a playlists pelo yt-dlp
* [x] Barra de progresso
* [x] Status do download
* [x] Tratamento de erros
* [x] Verificação do FFmpeg
* [x] Criação automática da pasta de downloads
* [x] API REST local
* [x] Execução em `127.0.0.1`

## Planejado

* [ ] Preview do vídeo
* [ ] Thumbnail
* [ ] Título antes do download
* [ ] Duração
* [ ] Fila de downloads
* [ ] Cancelamento
* [ ] Pausar/retomar
* [ ] Histórico
* [ ] Download simultâneo
* [ ] Configuração da pasta de destino
* [ ] Qualidade 1440p
* [ ] Qualidade 2160p
* [ ] Seleção de bitrate do MP3
* [ ] Interface de configurações
* [ ] Tema claro/escuro
* [ ] Empacotamento para `.exe`
* [ ] Empacotamento para Linux
* [ ] Empacotamento para macOS
* [ ] Atualização automática do yt-dlp
* [ ] Logs detalhados
* [ ] Testes automatizados

---

# 🛠 Tecnologias

## Backend

* Python
* Flask
* yt-dlp
* FFmpeg
* Threading

## Frontend

* HTML5
* CSS3
* JavaScript
* Fetch API

## Comunicação

```text
Frontend
   │
   │ HTTP
   │ JSON
   ▼
Flask API
```

---

# 🏗 Arquitetura

A aplicação segue uma arquitetura simples:

```text
                    ┌───────────────┐
                    │   Browser     │
                    └───────┬───────┘
                            │
                            │ HTTP
                            ▼
                    ┌───────────────┐
                    │    Flask      │
                    │     API       │
                    └───────┬───────┘
                            │
                    ┌───────▼───────┐
                    │  Downloader   │
                    │    Python     │
                    └───────┬───────┘
                            │
                  ┌─────────┴─────────┐
                  ▼                   ▼
             ┌─────────┐       ┌─────────┐
             │ yt-dlp  │       │ FFmpeg  │
             └────┬────┘       └────┬────┘
                  │                 │
                  └────────┬────────┘
                           ▼
                  ┌────────────────┐
                  │ Downloads_YTDLP│
                  └────────────────┘
```

---

# 🔄 Fluxograma

```text
                    INÍCIO
                       │
                       ▼
              ┌─────────────────┐
              │ Abrir aplicação │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │ Inserir URL     │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │ URL válida?     │
              └──────┬─────┬────┘
                     │     │
                    NÃO   SIM
                     │     │
                     ▼     ▼
                ┌──────┐ ┌───────────────┐
                │ Erro │ │ Escolher      │
                └──────┘ │ formato       │
                         └───────┬───────┘
                                 │
                                 ▼
                         ┌───────────────┐
                         │ Escolher      │
                         │ qualidade     │
                         └───────┬───────┘
                                 │
                                 ▼
                         ┌───────────────┐
                         │ Iniciar job   │
                         └───────┬───────┘
                                 │
                                 ▼
                         ┌───────────────┐
                         │ Verificar     │
                         │ FFmpeg        │
                         └───────┬───────┘
                                 │
                         ┌───────┴───────┐
                         │               │
                        NÃO             SIM
                         │               │
                         ▼               ▼
                     ┌───────┐    ┌─────────────┐
                     │ Erro  │    │ Executar    │
                     └───────┘    │ yt-dlp      │
                                  └──────┬──────┘
                                         │
                                         ▼
                                  ┌─────────────┐
                                  │ Atualizar   │
                                  │ progresso   │
                                  └──────┬──────┘
                                         │
                                         ▼
                                  ┌─────────────┐
                                  │ Download    │
                                  │ concluído?  │
                                  └──────┬──────┘
                                         │
                                    ┌────┴────┐
                                   NÃO      SIM
                                    │        │
                                    └───┐    ▼
                                        │  ┌──────────┐
                                        │  │ Arquivo  │
                                        │  │ salvo    │
                                        │  └────┬─────┘
                                        │       │
                                        └───────┤
                                                ▼
                                              FIM
```

---

# 📁 Estrutura do projeto

```text
yt-dlp-local/
│
├── backend/
│   │
│   ├── app.py
│   │
│   ├── downloader.py
│   │
│   └── requirements.txt
│
├── frontend/
│   │
│   ├── index.html
│   │
│   ├── style.css
│   │
│   └── app.js
│
├── downloads/
│
├── .gitignore
│
└── README.md
```

> A pasta `downloads/` é opcional no repositório. A implementação atual cria automaticamente `Downloads_YTDLP` na HOME do usuário.

---

# 💻 Requisitos

## Mínimos

| Requisito | Versão                        |
| --------- | ----------------------------- |
| Python    | 3.11+                         |
| Flask     | 3.x+                          |
| yt-dlp    | versão atual                  |
| FFmpeg    | versão compatível             |
| Navegador | Chrome, Firefox, Edge, Safari |
| RAM       | 2 GB+                         |
| Internet  | Necessária                    |

Recomenda-se utilizar um ambiente virtual Python para manter as dependências do projeto isoladas do restante do sistema.

---

# 📥 Instalação

# Linux

## 1. Atualizar o sistema

Ubuntu/Debian:

```bash
sudo apt update
sudo apt upgrade -y
```

## 2. Instalar Python

```bash
sudo apt install python3 python3-pip python3-venv -y
```

Verifique:

```bash
python3 --version
pip3 --version
```

## 3. Instalar FFmpeg

Em distribuições baseadas em Debian/Ubuntu:

```bash
sudo apt install ffmpeg -y
```

Verifique:

```bash
ffmpeg -version
```

## 4. Clonar o projeto

```bash
git clone <URL_DO_REPOSITORIO>
```

Depois:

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
pip install --upgrade pip
pip install -r backend/requirements.txt
```

## 8. Executar

```bash
cd backend
python app.py
```

Abra no navegador:

```text
http://127.0.0.1:5000
```

---

# 🪟 Windows

## 1. Instalar Python

Instale Python 3.11 ou superior.

Durante a instalação, marque:

```text
Add Python to PATH
```

Verifique:

```powershell
python --version
```

---

## 2. Instalar FFmpeg

Instale uma distribuição compilada do FFmpeg e coloque os executáveis no PATH do Windows.

Depois abra um novo PowerShell e execute:

```powershell
ffmpeg -version
```

Se aparecer a versão do FFmpeg, a instalação está correta.

---

## 3. Obter o projeto

```powershell
git clone <URL_DO_REPOSITORIO>
```

Entre na pasta:

```powershell
cd yt-dlp-local
```

---

## 4. Criar ambiente virtual

```powershell
python -m venv .venv
```

---

## 5. Ativar ambiente

PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

CMD:

```cmd
.venv\Scripts\activate.bat
```

---

## 6. Instalar dependências

```powershell
python -m pip install --upgrade pip
python -m pip install -r backend\requirements.txt
```

---

## 7. Executar

```powershell
cd backend
python app.py
```

Abra:

```text
http://127.0.0.1:5000
```

---

## ⚠️ Problema com PowerShell

Se o PowerShell bloquear o script de ativação, você pode executar o Python do ambiente diretamente:

```powershell
.venv\Scripts\python.exe backend\app.py
```

Isso evita depender da ativação do ambiente.

---

# 🍎 macOS

## 1. Verificar Python

```bash
python3 --version
```

Caso não esteja instalado, instale uma versão recente do Python.

---

## 2. Instalar FFmpeg

Se estiver utilizando Homebrew:

```bash
brew install ffmpeg
```

Verifique:

```bash
ffmpeg -version
```

---

## 3. Obter o projeto

```bash
git clone <URL_DO_REPOSITORIO>
```

Entre:

```bash
cd yt-dlp-local
```

---

## 4. Criar ambiente virtual

```bash
python3 -m venv .venv
```

---

## 5. Ativar

```bash
source .venv/bin/activate
```

---

## 6. Instalar dependências

```bash
python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt
```

---

## 7. Executar

```bash
cd backend
python app.py
```

Abra:

```text
http://127.0.0.1:5000
```

---

# 🎞 Instalação do FFmpeg

O FFmpeg é especialmente importante para:

* juntar vídeo e áudio;
* converter formatos;
* extrair áudio;
* gerar MP3;
* produzir MP4 quando vídeo e áudio são baixados separadamente.

## Verificação

Execute:

```bash
ffmpeg -version
```

Se funcionar:

```text
ffmpeg version ...
```

O sistema está pronto.

Se aparecer algo como:

```text
command not found: ffmpeg
```

ou no Windows:

```text
'ffmpeg' is not recognized...
```

o executável não está instalado ou não está disponível no `PATH`.

---

# 📦 Instalação do yt-dlp

O projeto utiliza a biblioteca Python:

```text
yt-dlp
```

Ela é instalada pelo:

```bash
pip install -r backend/requirements.txt
```

Também é possível instalar o executável do yt-dlp separadamente, mas isso não é necessário para a versão atual do projeto, pois o backend utiliza a biblioteca Python.

Para verificar a versão instalada:

```bash
python -m pip show yt-dlp
```

---

# 🚀 Instalação do projeto

Depois que Python e FFmpeg estiverem configurados:

```bash
git clone <URL_DO_REPOSITORIO>

cd yt-dlp-local
```

Crie o ambiente:

### Linux/macOS

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### Windows

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Instale:

```bash
python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt
```

---

# ▶️ Execução

Entre no backend:

```bash
cd backend
```

Execute:

```bash
python app.py
```

O terminal deverá apresentar algo semelhante a:

```text
==================================================
yt-dlp Local
==================================================
Pasta de downloads: /home/usuario/Downloads_YTDLP
FFmpeg: OK
Servidor: http://127.0.0.1:5000
==================================================
```

Abra:

```text
http://127.0.0.1:5000
```

---

# 🌐 Acesso

Por padrão, o servidor utiliza:

```text
127.0.0.1:5000
```

Isso significa que a aplicação foi configurada para ser acessível apenas localmente.

## Por que não utilizar `0.0.0.0`?

Porque esta aplicação foi projetada inicialmente para uso local.

Não é recomendável expor diretamente o servidor Flask para a Internet sem adicionar:

* autenticação;
* autorização;
* HTTPS;
* limitação de requisições;
* validação de entrada;
* gerenciamento de processos;
* proteção contra abuso.

---

# 📂 Pasta de downloads

A aplicação cria automaticamente:

```text
Downloads_YTDLP
```

na pasta HOME do usuário.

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

A aplicação não precisa criar manualmente essa pasta.

---

# 🎥 Formatos

## MP4

Selecionando:

```text
Formato: MP4
```

o sistema utiliza vídeo + áudio e solicita ao FFmpeg a combinação/conversão necessária.

---

## MP3

Selecionando:

```text
Formato: MP3
```

o yt-dlp baixa o melhor áudio disponível e o FFmpeg realiza a conversão para MP3.

---

# 📺 Qualidade

Atualmente:

```text
Melhor disponível
1080p
720p
480p
360p
```

A seleção não significa necessariamente que a fonte possui exatamente aquela resolução.

Por exemplo:

```text
Até 1080p
```

significa que o sistema tenta selecionar a melhor combinação disponível sem ultrapassar 1080p.

---

# 📋 Playlists

URLs de playlists podem ser processadas pelo yt-dlp.

Exemplo conceitual:

```text
Playlist
   │
   ├── Vídeo 01
   ├── Vídeo 02
   ├── Vídeo 03
   ├── Vídeo 04
   └── ...
```

O projeto pode evoluir posteriormente para mostrar:

```text
Download

████████████████░░░░ 80%

4 / 5 vídeos
```

---

# 🔌 API

A aplicação possui uma API REST simples.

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
    "download_directory": "/home/user/Downloads_YTDLP"
}
```

---

# ⬇️ Criar download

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

Resposta:

```json
{
    "success": true,
    "job_id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
}
```

---

# 📊 Consultar download

```http
GET /api/download/<job_id>
```

Resposta possível:

```json
{
    "id": "xxxxxxxx",
    "status": "downloading",
    "progress": 62.4,
    "error": null
}
```

Estados possíveis:

```text
queued
starting
downloading
processing
completed
error
```

---

# 📁 Listar arquivos

```http
GET /api/files
```

Resposta:

```json
{
    "directory": "/home/user/Downloads_YTDLP",
    "files": [
        {
            "name": "video.mp4",
            "size": 123456789
        }
    ]
}
```

---

# ⚙️ Fluxo de uma requisição

Quando o usuário clica em:

```text
[ Iniciar download ]
```

acontece:

```text
1. JavaScript coleta formulário
          │
          ▼
2. POST /api/download
          │
          ▼
3. Flask valida os dados
          │
          ▼
4. Cria job_id
          │
          ▼
5. Inicia thread
          │
          ▼
6. yt-dlp inicia download
          │
          ▼
7. progress_hook()
          │
          ▼
8. Estado do job atualizado
          │
          ▼
9. Frontend consulta /api/download/<id>
          │
          ▼
10. Barra de progresso atualizada
          │
          ▼
11. Download finalizado
```

---

# ❌ Tratamento de erros

O backend trata situações como:

### URL vazia

```text
Informe a URL do vídeo ou playlist.
```

### URL inválida

```text
URL inválida.
```

### Formato inválido

```text
Formato inválido.
```

### Qualidade inválida

```text
Qualidade inválida.
```

### FFmpeg ausente

```text
FFmpeg não foi encontrado.
Instale o FFmpeg e adicione-o ao PATH.
```

### Erro do yt-dlp

O erro retornado pelo yt-dlp é armazenado no job:

```json
{
    "status": "error",
    "error": "..."
}
```

---

# 🧪 Verificação da instalação

Antes de testar pela interface, execute:

```bash
python --version
```

Depois:

```bash
ffmpeg -version
```

Depois:

```bash
python -m pip show flask
```

E:

```bash
python -m pip show yt-dlp
```

Todos devem retornar informações válidas.

---

# 🔍 Checklist

## Linux

```text
[ ] Python instalado
[ ] pip instalado
[ ] python3-venv instalado
[ ] FFmpeg instalado
[ ] Projeto clonado
[ ] .venv criado
[ ] .venv ativado
[ ] requirements.txt instalado
[ ] Flask funcionando
[ ] yt-dlp funcionando
[ ] Aplicação iniciada
```

## Windows

```text
[ ] Python instalado
[ ] Python adicionado ao PATH
[ ] FFmpeg instalado
[ ] FFmpeg adicionado ao PATH
[ ] Projeto clonado
[ ] .venv criado
[ ] Ambiente ativado
[ ] requirements.txt instalado
[ ] Aplicação iniciada
```

## macOS

```text
[ ] Python instalado
[ ] Homebrew disponível, se utilizado
[ ] FFmpeg instalado
[ ] Projeto clonado
[ ] .venv criado
[ ] Ambiente ativado
[ ] requirements.txt instalado
[ ] Aplicação iniciada
```

---

# 🐛 Solução de problemas

## `python: command not found`

Tente:

```bash
python3 --version
```

Se funcionar:

```bash
python3 -m venv .venv
```

---

## `pip: command not found`

Utilize:

```bash
python -m pip
```

ou:

```bash
python3 -m pip
```

---

## `ffmpeg: command not found`

Instale o FFmpeg e confirme que ele está no `PATH`.

Depois reinicie o terminal.

Teste:

```bash
ffmpeg -version
```

---

## Windows não reconhece FFmpeg

Verifique:

```powershell
where.exe ffmpeg
```

Se nenhum caminho aparecer, o Windows não está encontrando o executável.

Adicione a pasta que contém `ffmpeg.exe` ao `PATH` e abra um novo terminal.

---

## PowerShell bloqueando `.venv`

Em vez de ativar:

```powershell
.venv\Scripts\Activate.ps1
```

execute diretamente:

```powershell
.venv\Scripts\python.exe backend\app.py
```

---

## Erro ao instalar dependências

Atualize o pip:

```bash
python -m pip install --upgrade pip
```

Depois:

```bash
python -m pip install -r backend/requirements.txt
```

---

## Porta 5000 ocupada

Se a porta estiver sendo utilizada por outro programa, altere:

```python
app.run(
    host="127.0.0.1",
    port=5000,
    debug=True
)
```

para:

```python
app.run(
    host="127.0.0.1",
    port=5001,
    debug=True
)
```

Então utilize:

```text
http://127.0.0.1:5001
```

---

# 🔐 Segurança

O projeto foi desenvolvido para uso local.

## Recomendações

Não exponha diretamente:

```text
0.0.0.0:5000
```

para a Internet.

Não coloque a aplicação diretamente atrás de um domínio público sem implementar:

* autenticação;
* autorização;
* HTTPS;
* rate limiting;
* validação rigorosa;
* controle de processos;
* limites de tamanho;
* logs;
* proteção contra abuso.

---

# 🧹 `.gitignore`

Recomenda-se utilizar:

```gitignore
# Ambiente virtual
.venv/
venv/

# Python
__pycache__/
*.py[cod]

# Logs
*.log

# Downloads
downloads/
Downloads_YTDLP/

# Sistema operacional
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Testes
.pytest_cache/

# Ambiente
.env
```

---

# 🧪 Testes futuros

O projeto pode evoluir para uma estrutura de testes:

```text
tests/
├── test_api.py
├── test_downloader.py
├── test_validation.py
└── test_health.py
```

Exemplo:

```text
Teste
 │
 ├── URL válida
 │      └── deve criar job
 │
 ├── URL vazia
 │      └── deve retornar 400
 │
 ├── formato inválido
 │      └── deve retornar 400
 │
 ├── qualidade inválida
 │      └── deve retornar 400
 │
 └── FFmpeg
        └── deve detectar instalação
```

---

# 🧱 Melhorias arquiteturais futuras

A implementação inicial utiliza `threading` para manter o projeto simples.

Para uma versão mais robusta, recomenda-se separar:

```text
Frontend
    │
    ▼
Flask API
    │
    ▼
Job Manager
    │
    ├── Queue
    │
    ├── Worker 1
    ├── Worker 2
    └── Worker 3
            │
            ▼
          yt-dlp
            │
            ▼
          FFmpeg
```

Uma futura versão poderia utilizar:

```text
Redis
Celery / RQ
SQLite
WebSocket / SSE
```

para gerenciamento de tarefas e progresso.

---

# 📈 Roadmap

## v0.1 — MVP

* [x] Interface
* [x] Flask
* [x] yt-dlp
* [x] FFmpeg
* [x] MP4
* [x] MP3
* [x] Qualidade
* [x] Status
* [x] Pasta automática

## v0.2 — UX

* [ ] Preview
* [ ] Thumbnail
* [ ] Informações do vídeo
* [ ] Histórico
* [ ] Lista de downloads
* [ ] Cancelamento

## v0.3 — Gerenciador

* [ ] Fila
* [ ] Downloads simultâneos
* [ ] Retry automático
* [ ] Logs
* [ ] Persistência SQLite

## v0.4 — Desktop

* [ ] Windows `.exe`
* [ ] Linux AppImage
* [ ] macOS `.app`
* [ ] Atalho no menu
* [ ] Ícone
* [ ] Inicialização simplificada

## v1.0

* [ ] Interface completa
* [ ] Configurações
* [ ] Gerenciamento de downloads
* [ ] Atualizações
* [ ] Testes
* [ ] Documentação completa

---

# 📦 Possível versão desktop

No futuro, o projeto pode ser empacotado como aplicativo.

Arquitetura:

```text
┌───────────────────────────────┐
│       yt-dlp Local             │
│       Desktop App              │
│                               │
│  ┌─────────────────────────┐  │
│  │       Interface         │  │
│  │         WebView         │  │
│  └────────────┬────────────┘  │
│               │               │
│  ┌────────────▼────────────┐  │
│  │       Flask/Python      │  │
│  └────────────┬────────────┘  │
│               │               │
│       ┌───────┴───────┐       │
│       ▼               ▼       │
│    yt-dlp          FFmpeg     │
│                               │
└───────────────────────────────┘
```

Tecnologias possíveis:

* PyInstaller
* Tauri
* Electron
* PyWebView

Para manter o projeto leve, uma alternativa interessante é **PyInstaller + PyWebView**.

---

# 🧑‍💻 Desenvolvimento

Clone o projeto:

```bash
git clone <URL_DO_REPOSITORIO>
cd yt-dlp-local
```

Crie o ambiente:

```bash
python -m venv .venv
```

Ative:

### Linux/macOS

```bash
source .venv/bin/activate
```

### Windows

```powershell
.venv\Scripts\Activate.ps1
```

Instale:

```bash
pip install -r backend/requirements.txt
```

Execute:

```bash
python backend/app.py
```

---

# 📐 Convenções de código

## Python

Seguir:

```text
PEP 8
```

Preferir:

```python
def start_download(url, format_type, quality):
    ...
```

em vez de funções excessivamente grandes.

---

## JavaScript

Utilizar:

```javascript
const
let
async
await
```

Evitar variáveis globais desnecessárias.

---

## Git

Sugestão:

```text
main
│
├── develop
│
├── feature/*
├── fix/*
└── release/*
```

Commits:

```text
feat: adiciona suporte a playlists
fix: corrige validação da URL
docs: atualiza README
refactor: reorganiza downloader
test: adiciona testes da API
```

---

# 🤝 Contribuição

1. Faça um fork.
2. Crie uma branch.

```bash
git checkout -b feature/nova-funcionalidade
```

3. Faça as alterações.
4. Teste.
5. Faça commit.

```bash
git commit -m "feat: adiciona nova funcionalidade"
```

6. Envie a branch.

```bash
git push origin feature/nova-funcionalidade
```

7. Abra um Pull Request.

---

# 📝 Licença

Este projeto pode ser distribuído sob a licença MIT.

Exemplo:

```text
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files, to deal in the Software
without restriction, including without limitation the rights to use, copy,
modify, merge, publish, distribute, sublicense, and/or sell copies of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
```

---

# ⚠️ Aviso de uso

O `yt-dlp Local` é uma interface para uma ferramenta de download.

O usuário é responsável por:

* possuir autorização para baixar o conteúdo;
* respeitar direitos autorais;
* respeitar os termos de uso dos serviços utilizados;
* utilizar o software de maneira legal;
* não utilizar a aplicação para contornar mecanismos de proteção ou restrições de acesso.

O projeto não concede direitos sobre conteúdos de terceiros.

---

# 📚 Documentação técnica

Para informações atualizadas sobre o `yt-dlp`, consulte a documentação oficial do projeto.

Para ambientes virtuais Python, consulte a documentação oficial do `venv`.

Para FFmpeg, consulte a documentação oficial do projeto.

---

# ⭐ Resumo rápido

Depois de instalar Python e FFmpeg:

### Linux/macOS

```bash
git clone <URL_DO_REPOSITORIO>
cd yt-dlp-local

python3 -m venv .venv
source .venv/bin/activate

python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt

python backend/app.py
```

### Windows

```powershell
git clone <URL_DO_REPOSITORIO>
cd yt-dlp-local

python -m venv .venv
.venv\Scripts\Activate.ps1

python -m pip install --upgrade pip
python -m pip install -r backend\requirements.txt

python backend\app.py
```

Depois:

```text
http://127.0.0.1:5000
```

---

# 🚀 Resultado

Ao final da instalação, o usuário terá:

```text
                    yt-dlp Local
                         │
                         ▼
                ┌─────────────────┐
                │ Interface Web   │
                └────────┬────────┘
                         │
               ┌─────────┴─────────┐
               │                   │
               ▼                   ▼
             MP4                  MP3
               │                   │
               └─────────┬─────────┘
                         ▼
                    FFmpeg
                         │
                         ▼
                 Downloads_YTDLP
```

**Projeto local, simples, multiplataforma e preparado para evoluir para um gerenciador completo de downloads.**
