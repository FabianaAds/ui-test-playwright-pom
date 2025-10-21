#  UI Test - SauceDemo com Playwright e POM

Este projeto demonstra testes automatizados de **interface (UI)** utilizando **Playwright** com **TypeScript** e o padrão **Page Object Model (POM)**.

---

##  Tecnologias

* [Playwright](https://playwright.dev/)
* TypeScript
* Node.js

---

##  Estrutura do projeto

```
├── pages/               # Objetos de página (POM)
├── tests/               # Casos de teste
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

---

##  Instalação e execução

```bash
# Clonar o repositório
git clone https://github.com/fabianaalves/ui-test-playwright-pom.git
cd ui-test-playwright-pom

# Instalar dependências
npm install

# Rodar testes
npm run test

# Gerar relatório HTML
npm run report
```

---

## ✅ Cenários de teste

* Login com sucesso
* Login com senha incorreta (mensagem de erro)

---

##  Estrutura POM

A classe `LoginPage` abstrai os seletores e ações da tela de login, garantindo melhor manutenção e reutilização.

```ts
// Exemplo de uso
await loginPage.navigate();
await loginPage.login('standard_user', 'secret_sauce');
await loginPage.assertSuccessfulLogin();
```

---

##  Autora

**Fabiana Alves**
QA Plena | Especialista em Testes Funcionais e Automação

 [LinkedIn](https://www.linkedin.com/in/fabianads/)
 [GitHub](https://github.com/FabianaAds)
