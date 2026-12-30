<h1 align="center">Portfólio · Klayver Martins</h1>

<p align="center">
  Meu site pessoal, com projetos, experiência profissional, certificados e contato.
</p>

<p align="center">
  <a href="https://klayvermartins.vercel.app"><img alt="Ver o site" src="https://img.shields.io/badge/Ver_o_site-18181b?style=for-the-badge&logo=vercel&logoColor=white"></a>
  <a href="https://www.linkedin.com/in/klayver-paula-martins/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge"></a>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React_19-18181b?style=flat-square&logo=react">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-18181b?style=flat-square&logo=vite">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS_4-18181b?style=flat-square&logo=tailwindcss">
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-18181b?style=flat-square&logo=gsap">
</p>

<p align="center">
  <a href="https://klayvermartins.vercel.app"><img alt="Página inicial do portfólio" src="docs/desktop-home.jpg" width="900"></a>
</p>

## Prints

### Projetos

<img alt="Seção de projetos, com Catálogo Defsilk, Ordem dos livros e Dev store" src="docs/desktop-projects.jpg">

### Experiência e certificados

<table>
  <tr>
    <td width="50%"><img alt="Linha do tempo com as experiências na Lippaus e na WON" src="docs/desktop-experience.jpg"></td>
    <td width="50%"><img alt="Certificados em destaque" src="docs/desktop-certificates.jpg"></td>
  </tr>
</table>

### No celular

<table>
  <tr>
    <td width="33%"><img alt="Página inicial no celular" src="docs/mobile-home.jpg"></td>
    <td width="33%"><img alt="Projetos no celular" src="docs/mobile-projects.jpg"></td>
    <td width="33%"><img alt="Experiência no celular" src="docs/mobile-experience.jpg"></td>
  </tr>
</table>

## O que o site tem

- **Projetos** com carrossel de imagens, tela cheia e textos sobre o desafio e a solução de cada um.
- **Experiência** em linha do tempo, com a duração calculada automaticamente.
- **Certificados** com os principais em destaque e a lista completa a um clique.
- **Animações** de entrada e rolagem suave, desligadas para quem prefere menos movimento no sistema.
- **Layout responsivo** para celular, tablet e computador.

## Tecnologias

| Tecnologia | Para que uso |
| --- | --- |
| [React 19](https://react.dev) | Interface em componentes |
| [Vite](https://vite.dev) | Ambiente de desenvolvimento e build |
| [Tailwind CSS 4](https://tailwindcss.com) | Estilos |
| [GSAP](https://gsap.com) | Animações |
| [Lenis](https://github.com/darkroomengineering/lenis) | Rolagem suave |
| [Lucide](https://lucide.dev) | Ícones |
| [Vercel](https://vercel.com) | Hospedagem, com deploy a cada push na `main` |

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 20.19 ou mais recente (na linha 22, a partir da 22.12).

```bash
git clone https://github.com/klayver-dev/Portfolio.git
cd Portfolio
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Abre a versão de produção localmente |
| `npm run lint` | Verifica o código com o ESLint |

## Estrutura

```text
src/
  components/   Peças reutilizáveis (botões, texto expansível, faixa de tecnologias)
  data/         Dados das experiências
  hooks/        Animações e rolagem da página
  layout/       Navbar e Footer
  sections/     Seções da página (Hero, About, Projects, Experience...)
public/         Imagens, certificados e currículo
docs/           Prints deste README
```
