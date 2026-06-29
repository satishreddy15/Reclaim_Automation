export class LogoutPage {
  constructor(page) {
    this.page = page;

    this.profileIcon = page
      .getByRole('banner')
      .getByRole('img', { name: 'Satish Ch' });

    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async logout() {
    await this.profileIcon.click();
    await this.logoutButton.click();
  }
}





