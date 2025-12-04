import { Component } from '@angular/core';

@Component({
  selector: 'app-subscription',
  standalone: false,
  templateUrl: './subscription.html',
  styleUrl: './subscription.scss',
})
export class SubscriptionComponent {
  emails: string[] = [''];

  addEmail() {
    this.emails.push('');
  }

  removeEmail(index: number) {
    if (this.emails.length > 1) {
      this.emails.splice(index, 1);
    }
  }

  trackByFn(index: any, item: any) {
    return index;
  }
}
