import { Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list';
import { BookDetailComponent } from './book-detail/book-detail';
import { BookFormComponent } from './book-form/book-form';
import { BookEditComponent } from './book-edit/book-edit';
 
export const routes: Routes = [
  { path: '', component: BookListComponent },
  { path: 'add', component: BookFormComponent },
  { path: 'book/:id', component: BookDetailComponent },
  { path: 'edit/:id', component: BookEditComponent }
];
 
 