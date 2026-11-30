
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TC-001: Login with valid credentials', async ({ page }) => {
  const login = new LoginPage(page);

  await login.open();
  await login.login('testuser', 'Bank123');

  await expect(login.message).toHaveText('Login successful');
});

test('TC-002: Login with invalid credentials', async ({ page }) => {
  const login = new LoginPage(page);

  await login.open();
  await login.login('testuser', 'Wrong123');

  await expect(login.message).toHaveText('Invalid credentials');
});
