export class HomePage {
  constructor(page) {
    this.page = page;

    this.bookingCard = page.getByText('RC3PYNP0H9Jun 09, 2026, 04:11');
    this.bookingHeading = page.getByRole('heading', { name: 'RC3PYNP0H9' });
    this.profileLink = page.getByRole('link', { name: 'Profile' });
  }

  // async openBooking() {
  //   await this.bookingCard.click();
  //   await this.bookingHeading.click();
  // }

  async openProfile() {
    await this.profileLink.click();
  }
}






   