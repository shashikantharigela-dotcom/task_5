import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService } from '../services/book';
 
@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-form.html',
  styleUrls: ['./book-form.scss']
})
export class BookFormComponent {
 
  book: any = {};
 
  constructor(private service: BookService, private router: Router) {}
 
  submit() {
    this.service.addBook(this.book);
    this.router.navigate(['/']);
  }
 
  cancel() {
    this.router.navigate(['/']);
  }
}
 
 