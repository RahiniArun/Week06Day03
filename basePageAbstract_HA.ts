export abstract class BasePage{
    waitForPageLoad():void{
        console.log("Waiting for page to load")        
    }
    abstract getPageTitle(pageName:string) : void
}