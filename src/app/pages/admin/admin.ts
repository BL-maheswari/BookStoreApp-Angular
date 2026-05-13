import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatTableModule, 
    MatButtonModule, 
    MatIconModule, 
    MatInputModule, 
    MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  bookForm: FormGroup;
  books = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 15.99, category: 'Fiction' },
    { id: 2, title: 'Clean Code', author: 'Robert C. Martin', price: 45.00, category: 'Programming' },
    { id: 3, title: 'A Brief History of Time', author: 'Stephen Hawking', price: 18.50, category: 'Science' }
  ];
  displayedColumns: string[] = ['id', 'title', 'author', 'price', 'category', 'actions'];

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar) {
    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      category: ['', Validators.required]
    });
  }

  ngOnInit() {}

  onAddBook() {
    if (this.bookForm.valid) {
      const newBook = {
        id: this.books.length + 1,
        ...this.bookForm.value
      };
      this.books = [...this.books, newBook];
      this.bookForm.reset();
      this.snackBar.open('Book added successfully!', 'Close', { duration: 3000 });
    }
  }

  onDeleteBook(id: number) {
    this.books = this.books.filter(b => b.id !== id);
    this.snackBar.open('Book deleted!', 'Close', { duration: 2000 });
  }
}
