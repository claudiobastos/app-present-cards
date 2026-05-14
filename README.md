# PresentForm

> Um sistema terapêutico offline-first que transforma regulação emocional em rituais cognitivos imprimíveis.

---

## O que é o PresentForm?

PresentForm é uma aplicação web minimalista criada para ajudar pessoas a se prepararem, atravessarem e refletirem sobre situações emocionalmente difíceis usando cartões de reflexão terapêutica em formato A6.

O projeto combina:

* princípios de Terapia Cognitivo-Comportamental (TCC)
* autorregulação emocional
* rituais de reflexão
* arquitetura offline-first
* engenharia de UX focada em impressão
* design intencional e emocionalmente acolhedor

Ao invés de criar mais uma plataforma de produtividade ou journaling digital, o PresentForm possui um único propósito:

> ajudar pessoas a permanecerem emocionalmente presentes durante situações reais da vida.

---

## Filosofia

O PresentForm foi desenhado intencionalmente sobre alguns princípios centrais.

### O momento presente importa mais do que acumular dados

A aplicação evita:

* loops viciantes de engajamento
* sistemas de streak
* gamificação
* pontuação emocional
* arquivos infinitos de registros pessoais

O objetivo não é coletar dados emocionais.

O objetivo é apoiar consciência emocional.

---

### Impressão é uma funcionalidade principal

O cartão impresso é o produto final.

A aplicação existe para gerar ferramentas físicas de reflexão que possam acompanhar alguém:

* antes de conversas difíceis
* durante situações estressantes
* após experiências emocionalmente intensas

---

### Offline-first desde a origem

O PresentForm foi concebido para funcionar sem dependência de infraestrutura em nuvem.

As funcionalidades centrais operam totalmente offline.

Recursos opcionais de IA são complementares — nunca obrigatórios.

---

## Funcionalidades

### Funcionalidades atuais / planejadas

* Cartões terapêuticos imprimíveis em formato A6
* Layout A4 com 4 cartões A6 por página
* Sistema de conteúdo baseado em Markdown
* PWA com funcionamento offline
* Temas visuais emocionalmente adaptativos
* Templates organizados por categorias
* Geração opcional de prompts via IA
* Arquitetura leve
* Deploy simplificado no Cloudflare Pages
* Engine de impressão com CSS especializado
* Design com foco em acessibilidade

---

## Exemplos de Categorias

* Família
* Trabalho
* Estudos
* Trânsito
* Eventos Sociais
* Relacionamentos
* Saúde Mental
* Combate a Vícios
* Resolução de Conflitos
* Exaustão Emocional
* Voluntariado
* Parentalidade
* Solidão

---

## Estrutura de Reflexão

Cada cartão contém:

```txt
Situação

Gatilhos

Antes
  - preparação
  - aterramento emocional
  - intencionalidade

Durante
  - consciência
  - regulação emocional
  - interrupção de impulsos

Depois
  - reflexão
  - responsabilização
  - aprendizado
```

---

## Stack Tecnológica

### Frontend

* Vite
* TypeScript
* Vanilla CSS ou TailwindCSS

### Arquitetura

* SPA (Single Page Application)
* PWA offline-first
* Sistema de conteúdo em Markdown
* Deploy estático

### Hospedagem

* Cloudflare Pages

---

## Objetivos do Projeto

O PresentForm busca ser:

* psicologicamente acolhedor
* tecnicamente sustentável
* arquiteturalmente resiliente
* otimizado para impressão
* intencionalmente simples
* emocionalmente ergonômico

---

## Objetivos de Design

A aplicação deve transmitir:

* leveza
* estabilidade
* acolhimento
* estrutura
* segurança emocional

A interface evita intencionalmente:

* poluição visual
* dashboards densos
* excesso de controles
* sobre-estimulação

---

## Estrutura do Repositório

```txt
/src
  /components
  /features
    /print
    /themes
    /templates
    /ai
  /styles
  /content
  /schemas
  /pwa
```

---

## Sistema de Conteúdo

Os templates de reflexão são armazenados como arquivos Markdown.

Exemplo:

```txt
/content
  /categories
    /family
      difficult-conversation.md
    /work
      stressful-meeting.md
```

Exemplo de template:

```md
---
id: stressful-meeting
category: work
title: Reunião Estressante
emotion_tags:
  - ansiedade
  - defensividade
recommended_theme: serenity-water
---

## Antes

Respire antes de entrar na reunião.

## Durante

Observe a aceleração emocional.

## Depois

Reflita sem autopunição.
```

---

## Sistema de Impressão

O PresentForm trata engenharia de impressão como uma preocupação de primeira classe.

### Objetivos de Impressão

* Layout A4 preciso
* 4 cartões A6 por página
* Marcas de corte
* Temas econômicos em tinta
* Tipografia legível
* Espaços confortáveis para escrita manual

---

## Integração com IA

O suporte a IA é opcional.

Usuários podem fornecer suas próprias API Keys para gerar:

* orientações situacionais
* prompts de preparação emocional
* sugestões de reflexão

A aplicação nunca deve depender de IA para funcionar.

---

## Não Objetivos

Este projeto evita intencionalmente:

* mecânicas de rede social
* loops de retenção
* pontuação de produtividade
* dependência de sincronização em nuvem
* gamificação
* persistência excessiva
* complexidade desnecessária de backend

---

## Acessibilidade

O projeto busca oferecer suporte a:

* navegação por teclado
* redução de movimento
* temas de alto contraste
* layouts impressos legíveis
* leitores de tela

---

## Status

🚧 Em fase inicial de arquitetura e definição de produto.

O foco atual está em:

* refinamento da arquitetura
* construção da engine de impressão
* definição do schema de conteúdo
* estruturação da base offline-first

---

## Visão

O PresentForm foi concebido para se tornar:

> um instrumento leve de regulação emocional disfarçado de aplicação web imprimível.

Uma ferramenta para ajudar pessoas a:

* pausar
* preparar-se
* responder de maneira mais consciente
* reconectar-se com comportamentos intencionais

---

## Licença

MIT License

---

## Contribuição

Contribuições são bem-vindas desde que preservem a filosofia do projeto:

* simplicidade
* ergonomia emocional
* sustentabilidade técnica
* resiliência offline
* pensamento print-first

Antes de contribuir, evite introduzir:

* complexidade desnecessária
* frameworks pesados
* UX orientada à retenção
* dependências de backend

---

## Nota Final

A tecnologia moderna costuma ser otimizada para velocidade, estímulo e retenção.

O PresentForm segue na direção oposta.

Ele foi criado para ajudar pessoas a desacelerarem o suficiente para responder com consciência ao invés de impulso.
