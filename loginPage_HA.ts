import { BasePage } from './basePageAbstract_HA'
import { PageRules } from './pageRulesInterface_HA';

export class LoginPage extends BasePage implements PageRules{

    getPageTitle(pageName:string)
    {
        console.log("The Page title is ", pageName);        
    }

    enterUsername(usr:string)
    {
        console.log("Entered Username is ", usr);
    }

    enterPassword(pwd:string)
    {
        console.log("Entered Password is ", pwd);
    }

    clickLogin()
    {
        console.log("Clicked Login button");
        
    }
    
    verifyPage(): void
    {
        console.log("Login Page Verified");        
    }
}