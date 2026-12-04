
import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../pages/SauceDemoLoginPage';

test('SCRUM-12: TC_LOGIN_001 - Successful Login', async ({ page }) => {
  const login = new SauceDemoLoginPage(page);

  await login.open();

  await login.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});


test('SCRUM-13: TC_LOGIN_002 - Invalid Password', async ({ page }) => {
  const login = new SauceDemoLoginPage(page);

  // Open SauceDemo
  await login.open();

  // Enter valid username and incorrect password
  await login.login('standard_user', 'wrong_password');

  // Verify the error message
  await expect(login.errorMessage).toHaveText(
    'Epic sadface: Username and password do not match any user in this service'
  );
});


test('SCRUM-14: TC_LOGIN_003 - Invalid Username', async ({ page }) => {
  const login = new SauceDemoLoginPage(page);

  await login.open();

  // Enter incorrect username and valid password
  await login.login('wrong_user', 'secret_sauce');

  // Verify the error message
  await expect(login.errorMessage).toHaveText(
    'Epic sadface: Username and password do not match any user in this service'
  );
});


test('SCRUM-15: TC_LOGIN_004 - Blank Username and Password', async ({ page }) => {
  const login = new SauceDemoLoginPage(page);

  await login.open();

  // Submit without entering username or password
  await login.login('', '');

  // Verify the required username error
  await expect(login.errorMessage).toHaveText(
    'Epic sadface: Username is required'
  );
});


test('SCRUM-16: TC_LOGIN_005 - Blank Password', async ({ page }) => {
  const login = new SauceDemoLoginPage(page);

  await login.open();

  // Enter username but leave password blank
  await login.login('standard_user', '');

  // Verify password required error
  await expect(login.errorMessage).toHaveText(
    'Epic sadface: Password is required'
  );
});


test('SCRUM-17: TC_LOGIN_006 - Logout', async ({ page }) => {
  const login = new SauceDemoLoginPage(page);

  // Login successfully
  await login.open();
  await login.login('standard_user', 'secret_sauce');

  // Open menu
  await page.locator('#react-burger-menu-btn').click();

  // Click Logout
  await page.locator('#logout_sidebar_link').click();

  // Verify user returns to login page
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(login.loginButton).toBeVisible();
});



