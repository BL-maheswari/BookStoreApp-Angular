import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute } from '@angular/router';
import { BookCard } from '../../components/book-card/book-card';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, MatSidenavModule, MatListModule, MatIconModule, MatButtonModule, MatSelectModule, BookCard],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  categories = ['All Books', 'Fiction', 'Science', 'History', 'Programming', 'Romance', 'Mystery', 'Biography', 'Fantasy'];
  selectedCategory = 'All Books';
  
  mockBooks = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 15.99, rating: 4.5, reviews: 120, category: 'Fiction', image: 'assets/gatsby.png' },
    { id: 2, title: 'Clean Code', author: 'Robert C. Martin', price: 45.00, rating: 4.8, reviews: 340, category: 'Programming', image: 'https://via.placeholder.com/200x300?text=Clean+Code' },
    { id: 3, title: 'A Brief History of Time', author: 'Stephen Hawking', price: 18.50, rating: 4.7, reviews: 210, category: 'Science', image: 'assets/science.png' },
    { id: 4, title: 'The Silent Patient', author: 'Alex Michaelides', price: 22.00, rating: 4.6, reviews: 540, category: 'Fiction', image: 'https://via.placeholder.com/200x300?text=Silent+Patient' },
    { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', price: 14.99, rating: 4.9, reviews: 600, category: 'Fantasy', image: 'assets/fantasy.png' },
    { id: 6, title: 'Steve Jobs', author: 'Walter Isaacson', price: 28.00, rating: 4.7, reviews: 420, category: 'Biography', image: 'https://via.placeholder.com/200x300?text=Steve+Jobs' },
    { id: 7, title: 'Design Patterns', author: 'Gang of Four', price: 55.00, rating: 4, reviews: 150, category: 'Programming', image: 'https://via.placeholder.com/200x300?text=Design+Patterns' },
    { id: 8, title: 'Dune', author: 'Frank Herbert', price: 16.99, rating: 5, reviews: 520, category: 'Science', image: 'https://via.placeholder.com/200x300?text=Dune' },
  ];

  filteredBooks = [...this.mockBooks];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.filterByCategory(params['category']);
      } else if (params['search']) {
        this.filterBySearch(params['search']);
      } else {
        this.filteredBooks = [...this.mockBooks];
        this.selectedCategory = 'All Books';
      }
    });
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'All Books') {
      this.filteredBooks = [...this.mockBooks];
    } else {
      this.filteredBooks = this.mockBooks.filter(book => book.category === category);
    }
  }

  filterBySearch(query: string) {
    this.selectedCategory = `Search: "${query}"`;
    const q = query.toLowerCase();
    this.filteredBooks = this.mockBooks.filter(book => 
      book.title.toLowerCase().includes(q) || 
      book.author.toLowerCase().includes(q)
    );
  }
}
