import { test } from '@playwright/test'
import { LoginPage } from './loginPage_HA'
import { ProductPage } from './productPage_HA'

test('learn to implement interface and abstract' , async({page}) =>
{
  
    const objecomm = new LoginPage()
    objecomm.waitForPageLoad()
    objecomm.verifyPage()
    objecomm.enterUsername("Rahini")
    objecomm.enterPassword("Lucky@0309")
    objecomm.clickLogin()
    objecomm.getPageTitle("Login Page")

    const objproduct = new ProductPage()
    objproduct.waitForPageLoad()
    objproduct.getPageTitle("Product Page")
    objproduct.verifyPage()
    objproduct.searchProduct("Mobiles")
    objproduct.addToCart(3)

})