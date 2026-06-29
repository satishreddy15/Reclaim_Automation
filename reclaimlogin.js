export class LoginPage {
  constructor(page) {
    this.page = page;

    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.emailTextbox = page.getByRole('textbox', { name: 'Email address' });
    this.passwordTextbox = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.locator('form').getByRole('button', { name: 'Sign In' });
  }

  async gotoLoginPage() {
    await this.page.goto('https://dev-web.helloreclaim.com/');
  }

  async login(email, password) {
    await this.loginButton.click();
    await this.emailTextbox.fill(email);
    await this.passwordTextbox.fill(password);
    await this.signInButton.click();
  }
}





