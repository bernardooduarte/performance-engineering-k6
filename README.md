# 🚀 Performance Engineering with k6 (Performance-as-Code)

Este repositório demonstra a implementação de **Engenharia de Desempenho Contínua** utilizando o **k6**.

O objetivo é tratar testes de carga e performance como código (**Performance-as-Code**), definindo critérios de aceitação (SLOs) diretamente no repositório e impedindo que código lento chegue em produção através do **GitHub Actions**.

---

## 🛠️ Tecnologias Utilizadas

- **Node.js** — API alvo dos testes  
- **Express** — Framework web para simular endpoints rápidos e lentos  
- **k6** — Ferramental moderno de testes de carga (Go + JavaScript)  
- **GitHub Actions** — Execução automática dos testes no CI/CD  

---

## ⚙️ Como Funciona

### 1️⃣ A Aplicação
Uma API simples em Node.js com dois endpoints:

- `/api/fast` → responde instantaneamente  
- `/api/variable` → delay aleatório para simular instabilidade  

### 2️⃣ O Teste (k6)
O script `tests/performance/smoke.js` simula múltiplos usuários acessando a API.

### 3️⃣ Critérios de Performance (SLOs)

O teste falha automaticamente se:

- ❌ 95% das requisições demorarem mais de **500ms**
- ❌ A taxa de erro for maior que **1%**

---

## 🚀 Instalação e Uso Local

### 1. Pré-requisitos

- Node.js **v18+**
- [k6 instalado](https://k6.io/docs/get-started/installation/) *(opcional para execução local)*

---

### 2. Instalação

Clone o repositório e instale as dependências:

```bash
npm install
````

---

### 3. Rodando a API

Inicie o servidor local na porta **3000**:

```bash
node src/server.js
```

Acesse:

👉 [http://localhost:3000/api/fast](http://localhost:3000/api/fast)

---

### 4. Rodando o Teste de Carga

Com a API rodando, execute em outro terminal:

```bash
k6 run tests/performance/smoke.js
```

---

## 📂 Estrutura do Projeto

```bash
performance-engineering-k6/
├── src/
│   └── server.js          # API alvo (Express)
├── tests/
│   └── performance/
│       └── smoke.js       # Script de teste de carga (k6)
├── .github/workflows/     # Pipeline de CI/CD
└── package.json
```

---

## 🤖 CI/CD com GitHub Actions

Este projeto possui um workflow em:

```
.github/workflows/performance.yml
```

Sempre que ocorre um **push** ou **pull request** na branch `main`, o pipeline:

1. 🔄 Sobe a API em background
2. ⚙️ Instala o k6 no runner
3. 🚦 Executa o teste de carga
4. 🛑 **Bloqueia o PR** se os SLOs não forem atendidos

---

## 🎯 Por que Performance-as-Code?

✔ Detecta regressões de performance antes da produção
✔ Garante experiência rápida para o usuário final
✔ Integra performance ao fluxo DevOps
✔ Evita deploy de código lento

---

## 📚 Referências

* [https://k6.io/docs/](https://k6.io/docs/)
* [https://github.com/grafana/k6-action](https://github.com/grafana/k6-action)