# TypeScript parte I (Alura) – AluraBank

Projeto de estudo do curso de TypeScript parte I da Alura. O app "AluraBank" cadastra negociações (data, quantidade e valor) e as exibe em uma tabela, com o código escrito em TypeScript e compilado para JavaScript.

> 🇺🇸 English version below.

## Conteúdo

- Estrutura MVC: modelos (`negociacao`, `negociacoes`), controller e views.
- Classe abstrata genérica `View<T>` com as views de tabela e de mensagem herdando dela.
- Organização do código com `namespace`.
- Modificadores de acesso, tipagem explícita e casting de elementos do DOM (`HTMLInputElement`).
- Uso do jQuery com as definições de tipo `@types/jquery`.
- Compilação com `tsc` (`noImplicitAny`, `noEmitOnError`, `removeComments`) gerando os arquivos em `app/js`.

## Tecnologias

TypeScript · JavaScript (ES6) · jQuery · Bootstrap

## Como rodar

```bash
npm install
npm run compile   # ou npm start para compilar em modo watch
```

Depois abra `app/index.html` no navegador.

---

## 🇺🇸 English

Study project from Alura's TypeScript Part I course. "AluraBank" registers trades (date, quantity and value) and lists them in a table. It practices classes, access modifiers, a generic abstract `View<T>`, namespaces, DOM casting and compiling with `tsc` to `app/js`.

To run: `npm install`, `npm run compile` (or `npm start` for watch mode), then open `app/index.html` in a browser.
