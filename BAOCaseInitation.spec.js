const { test, expect } = require('@playwright/test');
// const BAOCache = require("../pages/BAOCache");
const BAOCookies = require("../pages/BAOCookies");
const BAOLogin = require("../pages/BAOLogin");
// const BAOLogout = require("../pages/BAOLogout");
const BAOHome = require("../pages/BAOHome");
const BAOClientD = require("../pages/BAOClientD");
//const BAOCaseSub = require("../pages/BAOCaseSub");


test('Brokerage Account Opening', async ({ page }) => {

  // Always navigate with waitUntil
  await page.goto('https://testportal.amicorp.com', {waitUntil: 'domcontentloaded'});

  // Cookie handling
    const cookies = new BAOCookies(page);
    await cookies.acceptCookies();

  // Login
    const login = new BAOLogin(page);
    await login.loginToApplication();
   // await page.waitForLoadState('networkidle');

  // Wait only if needed
    await expect(page).toHaveURL(/portal|dashboard|home/i);

  // Home Page actions
    const home = new BAOHome(page);
    await home.verifyHomePage();
    await home.beginBrokerageAccountOpening();
    await home.NewBrokerageAccount();
  
  // Client Details Page actions
    const clientD = new BAOClientD(page);
    await clientD.ClientDetails();
    await clientD.SubmitDetails(); 
    await clientD.Confirmation();
  // Confirmation Page actions
    //await clientD.Confirmation();


});
