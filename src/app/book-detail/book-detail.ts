import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../services/book';
 
@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-detail.html',
  styleUrls: ['./book-detail.scss']
})
export class BookDetailComponent implements OnInit {
 
  book: any;
 
  constructor(
    private route: ActivatedRoute,
    private service: BookService,
    private router: Router
  ) {}
 
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
   
    this.service.getBooks().subscribe(list => {
      this.book = list.find(b => b.id === id);
    });
  }
 
  back() {
    this.router.navigate(['/']);
  }
}
 
 