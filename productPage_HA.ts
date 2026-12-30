import { BasePage } from './basePageAbstract_HA'
import { PageRules } from './pageRulesInterface_HA';

export class ProductPage extends BasePage implements PageRules{
    getPageTitle(pageName : string)
    {
        console.log("The Page title is ", pageName);        
    }

    searchProduct(product : string){
        console.log("Searched product is ", product);        
    }

    addToCart(items:number){
        console.log("Cart item counts are ", items);        
    }

    verifyPage(): void {
        console.log("Product Page Verified");  
    }
}