import { Component } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class CategoriesComponent {
  categories = ['All', 'Birthday', 'Wedding', 'New Year', 'Sympathy', 'Thank You', 'Anniversary', 'Love', 'Friendship'];
  selectedCategory = 'All';

  templates = [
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
    },
    {
      id: 5,
      title: 'Thank You',
      category: 'Thank You',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Express your gratitude with style.',
      premium: false
    },
    {
      id: 6,
      title: 'Happy Anniversary',
      category: 'Anniversary',
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Celebrate another year of love.',
      premium: true
    }
  ];

  selectCategory(category: string) {
    this.selectedCategory = category;
    // In a real app, we would filter the templates here or fetch from API
  }
}
