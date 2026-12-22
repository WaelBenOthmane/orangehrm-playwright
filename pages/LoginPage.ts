import { Page, Locator } from "@playwright/test";
import { BasePage } from "@core/BasePage";

export class LoginPage extends BasePage {

    //Elements
    static readonly PATH = '/web/index.php/auth/login'

    constructor(page: Page) {
        super(page)
    }

    //Method

    async open() {
        await this.goto(LoginPage.PATH)
    }




}