import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../services/book';
 
@Component({
  selector: 'app-book-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-edit.html',
  styleUrls: ['./book-edit.scss']
})
export class BookEditComponent implements OnInit {
 
  book: any;
 
  constructor(
    private route: ActivatedRoute,
    private service: BookService,
    private router: Router
  ) {}
 
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
 
    this.service.getBooks().subscribe(list => {
      this.book = { ...list.find(b => b.id === id) };
    });
  }
 
  save() {
    this.service.updateBook(this.book);
    this.router.navigate(['/']);
  }
 
  cancel() {
    this.router.navigate(['/']);
  }
}
 
 