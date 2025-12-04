import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-send-card',
  standalone: false,
  templateUrl: './send-card.html',
  styleUrl: './send-card.scss',
})
export class SendCardComponent implements OnInit {
  templateId: string | null = null;
  isSent: boolean = false;

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit() {
    this.templateId = this.route.snapshot.paramMap.get('id');
  }

  onSubmit(event: Event) {
    event.preventDefault();
    this.isSent = true;

    // Simulate API call
    setTimeout(() => {
      // Redirect or show success
    }, 2000);
  }
}
