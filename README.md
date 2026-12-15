# Portfólio — Arthur Silva (`{Arthur. DEV}`)

Site pessoal para apresentar minha trajetória, experiência em TI, habilidades técnicas e projetos de desenvolvimento, com foco em back-end Java e Spring Boot.

**Acesse online:** https://arthurfreitasys.github.io/portfolio-arthur.dev/

## O que tem na página

- **Início:** apresentação direta, atalhos para GitHub, LinkedIn e currículo em PDF, além de um resumo em cards da minha atuação atual como Estagiário de TI (Faculdade Franco Montoro), graduação em ADS (FATEC Mogi Mirim) e stack principal.
- **Sobre mim:** contexto sobre a faculdade, o estágio em suporte de TI e meu foco de estudos em APIs REST com Java e Spring Boot.
- **Projetos:**
  - **[LutaCerta - API](https://github.com/arthurfreitasys/LutaCerta):** API REST em Java 21 e Spring Boot para gerenciar lutadores, eventos e lutas de MMA/UFC, com preview interativo de endpoints (`POST`, `GET` paginado e suítes Mockito) direto no card.
  - **[Projeto Sanquim - API](https://github.com/arthurfreitasys/ProjetoSanquim):** API REST de gestão escolar feita em grupo na FATEC com controle de acesso por perfis (`GESTAO`, `PROFESSOR` e `ALUNO`) usando Spring Security e JWT.
  - **[Portfólio Pessoal](https://github.com/arthurfreitasys/portfolio-arthur.dev):** este site, prototipado no Figma e publicado no GitHub Pages.
- **Habilidades técnicas:** separadas em *Linguagens, Frameworks e Bancos de Dados* (`Java`, `Spring Boot`, `PostgreSQL`, `SQL Server`, `HTML5`, `CSS3`) e *Ferramentas de desenvolvimento* (`Git`, `GitHub`, `Postman`, `Figma`).
- **Contato:** e-mail com botão de cópia rápida (`arthur.freitasys@gmail.com`), currículo em PDF, LinkedIn e GitHub.

## Recursos implementados

- Modo claro e modo escuro com preferência salva em `localStorage`.
- Layout responsivo para desktop e mobile (com menu hambúrguer acessível).
- Preview interativo de endpoints da `LutaCerta - API` em JavaScript puro.
- Destaque automático da seção ativa no menu durante a rolagem.
- Cópia rápida de e-mail para a área de transferência.

## Stack do site

- HTML5 semântico
- CSS3 (CSS Variables, Grid e Flexbox)
- JavaScript puro (sem frameworks ou etapa de build)
- Devicon (ícones SVG) e Google Fonts (`Newsreader`, `Archivo`, `Geist Mono`)
- Hospedagem no GitHub Pages

## Rodando localmente

Como o projeto é estático, basta clonar o repositório e abrir o `index.html` com o **Live Server** no VS Code ou subir um servidor local:

```bash
git clone https://github.com/arthurfreitasys/portfolio-arthur.dev.git
cd portfolio-arthur.dev
python -m http.server 4173
```

Depois, abra `http://localhost:4173` no navegador.

## Histórico de versões

- **`v1-antigo`:** primeira versão do portfólio, preservada como tag no Git.
- **`main`:** redesign atualizado com foco em back-end Java/Spring Boot.
