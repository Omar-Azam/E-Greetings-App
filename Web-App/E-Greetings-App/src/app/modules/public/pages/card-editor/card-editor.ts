import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-card-editor',
  standalone: false,
  templateUrl: './card-editor.html',
  styleUrl: './card-editor.scss',
})
export class CardEditorComponent implements OnInit {
  templateId: string | null = null;
  cardText: string = 'Happy Birthday!';
  textColor: string = '#000000';
  textSize: number = 24;
  uploadedImage: string | null = null;

  templateImage = 'https://images.unsplash.com/photo-1499744663557-3d08dd42ce02?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80';

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.templateId = this.route.snapshot.paramMap.get('id');
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.uploadedImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }
}
