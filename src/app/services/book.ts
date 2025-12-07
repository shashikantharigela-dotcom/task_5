import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
 
@Injectable({ providedIn: 'root' })
export class BookService {
 
  private books$ = new BehaviorSubject<any[]>([]);
  private storageKey = 'books-data';
 
  constructor(private http: HttpClient) {
    // Load LocalStorage first (if exists)
    const savedData = localStorage.getItem(this.storageKey);
    if (savedData) {
      this.books$.next(JSON.parse(savedData));
    }
  }
 
  loadBooks() {
    // If already loaded from LocalStorage → skip JSON load
    if (this.books$.value.length > 0) {
      return this.books$.asObservable();
    }
 
    // First-time load from books.json
    return this.http.get<any[]>('/assets/books.json').pipe(
      tap(data => {
        this.books$.next(data);
        this.saveToLocalStorage(data);
      })
    );
  }
 
  getBooks() {
    return this.books$.asObservable();
  }
 
  getBookById(id: number) {
    return this.books$.value.find(b => b.id === id);
  }
 
  addBook(book: any) {
    book.id = this.generateId();
    const updatedList = [...this.books$.value, book];
    this.books$.next(updatedList);
    this.saveToLocalStorage(updatedList);
  }
 
  updateBook(updated: any) {
    const newList = this.books$.value.map(b =>
      b.id === updated.id ? updated : b
    );
    this.books$.next(newList);
    this.saveToLocalStorage(newList);
  }
 
  deleteBook(id: number) {
    const newList = this.books$.value.filter(b => b.id !== id);
    this.books$.next(newList);
    this.saveToLocalStorage(newList);
  }
 
  // Auto-generate IDs safely
  private generateId(): number {
    const list = this.books$.value;
    return list.length ? Math.max(...list.map(b => b.id)) + 1 : 1;
  }
 
  private saveToLocalStorage(data: any) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }
}
 
 