import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-template-details',
  standalone: false,
  templateUrl: './template-details.html',
  styleUrl: './template-details.scss',
})
export class TemplateDetailsComponent implements OnInit {
  template: any;
  relatedTemplates: any[] = [];

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    // Simulate fetching data
    this.template = {
      id: id,
      title: 'Happy Birthday Mom',
      category: 'Birthday',
      image: 'https://images.unsplash.com/photo-1499744663557-3d08dd42ce02?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      description: 'A beautiful floral birthday card for your mother. Features elegant typography and soft colors. Perfect for expressing your love and gratitude.',
      premium: false,
      tags: ['Floral', 'Mother', 'Birthday', 'Elegant']
    };

    this.relatedTemplates = [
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
  }
}
