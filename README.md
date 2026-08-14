<div align="center">

# 🏋️ CoachFlow

### Painel de gestão de treinos para personal trainers — clientes, planos, biblioteca de exercícios e exportação em PDF/Stories, tudo em um PWA instalável.

[![Stars](https://img.shields.io/github/stars/codennomad/CoachFlow?style=for-the-badge)](https://github.com/codennomad/CoachFlow/stargazers)
[![Forks](https://img.shields.io/github/forks/codennomad/CoachFlow?style=for-the-badge)](https://github.com/codennomad/CoachFlow/network/members)
[![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](./LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/codennomad/CoachFlow?style=for-the-badge)](https://github.com/codennomad/CoachFlow/commits)
[![Top language](https://img.shields.io/github/languages/top/codennomad/CoachFlow?style=for-the-badge)](https://github.com/codennomad/CoachFlow)

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-2D3748?style=for-the-badge&logo=react&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

Backend companion → **[CoachFlow-api](https://github.com/codennomad/CoachFlow-api)**

</div>

---

## 📖 Sobre

**CoachFlow** é um aplicativo web progressivo (PWA) para **personal trainers** gerenciarem seus alunos e prescreverem treinos com rapidez, direto do celular. Em vez de planilhas soltas ou blocos de anotação, o treinador tem um painel único onde cadastra clientes, monta planos de treino por dia (com foco muscular, séries e repetições), consulta uma biblioteca de exercícios pronta e exporta o treino final — seja como **PDF** para enviar ao aluno, seja como **imagens de Stories** prontas para o Instagram.

O app é **single-user**: um treinador, protegido por um PIN. Toda a interface é em português (pt-BR), pensada para uso mobile-first e instalável na tela inicial como um app nativo.

> **Por que existe:** ferramentas genéricas de treino não cabem no fluxo de um personal que atende muitos alunos e divulga resultados nas redes. O CoachFlow junta cadastro, prescrição e material de divulgação (PDF + Stories com identidade visual) em um só lugar.

## ✨ Features

- 👥 **Gestão de clientes** — cadastro com nome, contato, objetivo, data de início, observações e foto.
- 📋 **Construtor de treinos** — planos com múltiplos dias, cada dia com foco muscular, exercícios, séries, repetições e notas.
- 🏋️ **Biblioteca de exercícios** — catálogo pré-carregado por grupo muscular (quadríceps, glúteos, costas, peito, ombro, etc.) + exercícios customizados.
- 📄 **Exportação em PDF** — treino formatado e com marca, pronto para enviar ao aluno (via `jsPDF`).
- 📱 **Exportação em Stories** — gera imagens 1080×1920 com identidade visual para postar no Instagram (via Canvas).
- 🔐 **Acesso por PIN** — autenticação simples single-user com token JWT e expiração automática.
- ⚡ **PWA offline-first** — instalável, com service worker (`vite-plugin-pwa`) e cache de API `NetworkFirst`.
- 🎨 **UI mobile-first** — visual glassmorphism roxo, navegação inferior no mobile e sidebar no desktop.

## 🛠️ Tech Stack

| Camada | Tecnologia |
|---|---|
| Framework | **React 19** + **TypeScript** |
| Build | **Vite 6** |
| Estilo | **Tailwind CSS 4** (via `@tailwindcss/vite`, sem `tailwind.config`) |
| Estado | **Zustand 5** |
| Rotas | **React Router 7** |
| Ícones | **lucide-react** |
| PDF | **jsPDF** + **html2canvas** |
| PWA | **vite-plugin-pwa** (Workbox) |
| Cache local | **idb** (IndexedDB) |

## 🏗️ Architecture

```
Navegador (PWA instalável)
   │
   ├── React 19 SPA (Vite)
   │     ├── Zustand stores  → auth / clients / workouts / exercises
   │     ├── src/api/client  → fetch com Bearer JWT (localStorage: mc_token)
   │     └── libs            → pdf.ts (jsPDF) · story.ts (Canvas → Stories)
   │
   └── /api  (proxy Vite em dev → :3006)
         └── CoachFlow-api (Fastify + PostgreSQL)
```

- O front conversa com o backend só via `/api`, com o token JWT no header `Authorization`.
- Em desenvolvimento, o Vite faz proxy de `/api` para o backend local; em produção, o proxy é feito na borda (mesma origem, sem CORS).
- Estado global separado por domínio em stores Zustand; a UI é puramente de apresentação.

## 🚀 Getting Started

### Pré-requisitos
- Node.js 20+
- Uma instância do [CoachFlow-api](https://github.com/codennomad/CoachFlow-api) rodando (padrão: `http://localhost:3006`)

### Instalação

```bash
git clone https://github.com/codennomad/CoachFlow.git
cd CoachFlow
npm install
```

### Desenvolvimento

```bash
npm run dev        # servidor de dev → http://localhost:5175
```

> O proxy de `/api` aponta para `http://localhost:3006` em `vite.config.ts`. Ajuste o `target` caso seu backend rode em outra porta.

### Build de produção

```bash
npm run build      # tsc + vite build → dist/
npm run preview    # pré-visualiza o build
npm run lint       # ESLint
```

## 📁 Project Structure

```
CoachFlow/
├── public/icons/            # ícones do PWA (192/512 + svg)
├── src/
│   ├── api/client.ts        # cliente HTTP (auth, clients, workouts, exercises)
│   ├── components/
│   │   ├── clients/         # ClientForm
│   │   ├── export/          # ExportModal (PDF / Stories)
│   │   ├── layout/          # AppShell, Sidebar, BottomNav
│   │   ├── ui/              # Button, Card, Input, Modal, Toast, Badge
│   │   └── workouts/        # ExerciseRow, ExerciseLibraryModal
│   ├── lib/
│   │   ├── pdf.ts           # geração de PDF (jsPDF)
│   │   └── story.ts         # geração de Stories 1080×1920 (Canvas)
│   ├── pages/               # Dashboard, Clients, ClientDetail, WorkoutBuilder,
│   │                        #   Exercises, Settings, Setup, Unlock
│   ├── store/               # stores Zustand: auth, clients, workouts, exercises
│   ├── types/index.ts       # tipos de domínio (Client, WorkoutPlan, …)
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── vite.config.ts
```

## 📸 Screenshots

> Screenshots coming soon.

## 📝 License

Distribuído sob a licença **MIT**. Veja [`LICENSE`](./LICENSE) para mais informações.

---

<div align="center">
Feito com 💜 — parte da frota <a href="https://github.com/codennomad">codennomad</a>.
</div>
