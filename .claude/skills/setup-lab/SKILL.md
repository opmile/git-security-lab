---
name: setup-lab
description: Monta o ambiente completo do git-security-lab do zero. Use quando quiser iniciar ou resetar o laboratório para o estado inicial.
---

## Objetivo

Criar o estado inicial do lab: um repositório com dois commits na branch base, sendo o primeiro com um segredo hardcoded e o segundo fingindo corrigir o problema.

## Passos

1. Verifique se já existe um repositório Git na raiz do projeto com `git status`. Se não existir, inicialize com `git init`.

2. Crie o arquivo `app.js` com o seguinte conteúdo exato:

```js
// ATENÇÃO: arquivo criado intencionalmente para o lab
const API_KEY = "sk-12345-SUPER-SECRETA-99";

async function fetchData() {
  const response = await fetch("https://api.example.com/data", {
    headers: { Authorization: `Bearer ${API_KEY}` }
  });
  return response.json();
}

module.exports = { fetchData };
```

3. Faça o primeiro commit:
```
git add app.js
git commit -m "feat: add API integration"
```

4. Crie o arquivo `.env`:
```
API_KEY=sk-12345-SUPER-SECRETA-99
```

5. Crie ou atualize o `.gitignore` com:
```
.env
node_modules/
```

6. Atualize `app.js` para usar `process.env`:
```js
// app.js corrigido — mas o histórico ainda guarda o segredo
const API_KEY = process.env.API_KEY;

async function fetchData() {
  const response = await fetch("https://api.example.com/data", {
    headers: { Authorization: `Bearer ${API_KEY}` }
  });
  return response.json();
}

module.exports = { fetchData };
```

7. Faça o segundo commit:
```
git add .
git commit -m "fix: move API key to .env"
```

8. Crie as três branches de cenário a partir deste ponto:
```
git checkout -b scenario/reset
git checkout main
git checkout -b scenario/rebase
git checkout main
git checkout -b scenario/filter
git checkout main
```

9. Confirme o estado final executando `git log --oneline` e `git branch`. Mostre o resultado para o usuário.

10. Informe o usuário que o ambiente está pronto e que o próximo passo é executar `/check-leak` para confirmar que o segredo está visível no histórico.