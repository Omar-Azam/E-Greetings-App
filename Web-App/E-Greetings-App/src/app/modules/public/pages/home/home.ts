import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  featuredTemplates = [
    {
      id: 1,
      title: 'Happy Birthday Mom',
      category: 'Birthday',
      image: 'https://images.unsplash.com/photo-1499744663557-3d08dd42ce02?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'A beautiful floral birthday card for your mother.',
      premium: false
    },
    {
      id: 2,
      title: 'Wedding Invitation',
      category: 'Wedding',
      image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Elegant wedding invitation with gold details.',
      premium: true
    },
    {
      id: 3,
      title: 'New Year 2025',
      category: 'New Year',
      image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Celebrate the new year with fireworks and joy.',
      premium: false
    },
    {
      id: 4,
      title: 'Get Well Soon',
      category: 'Sympathy',
      image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Send warm wishes for a speedy recovery.',
      premium: false
    }
  ];

  categories = [
    { name: 'Birthday', icon: 'bi-cake2', color: 'bg-primary' },
    { name: 'Wedding', icon: 'bi-heart', color: 'bg-danger' },
    { name: 'New Year', icon: 'bi-calendar-event', color: 'bg-success' },
    { name: 'Thank You', icon: 'bi-envelope', color: 'bg-info' },
    { name: 'Anniversary', icon: 'bi-gem', color: 'bg-warning' },
    { name: 'All', icon: 'bi-grid', color: 'bg-secondary' }
  ];
}
