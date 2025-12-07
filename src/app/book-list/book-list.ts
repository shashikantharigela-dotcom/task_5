import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { BookService } from '../services/book';
 
@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.scss']
})
export class BookListComponent implements OnInit {
 
  books: any[] = [];
 
  constructor(private service: BookService, private router: Router) {}
 
  ngOnInit() {
    this.service.loadBooks().subscribe();
    this.service.getBooks().subscribe(data => this.books = data);
  }
 
  view(id: number) {
    this.router.navigate(['/book', id]);
  }
 
  edit(id: number) {
    this.router.navigate(['/edit', id]);
  }
 
  delete(id: number) {
    if (confirm("Are you sure?")) {
      this.service.deleteBook(id);
    }
  }
}
 
 