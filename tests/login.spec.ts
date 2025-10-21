import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test.describe('Fluxo de Login - SauceDemo', () => {

  test('Deve fazer login com sucesso', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.assertSuccessfulLogin();
  });

  test('Deve exibir mensagem de erro ao inserir senha incorreta', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'senha_errada');
    await loginPage.assertLoginError();
  });

});
