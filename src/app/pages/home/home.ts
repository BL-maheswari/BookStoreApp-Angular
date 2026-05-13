import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { BookCard } from '../../components/book-card/book-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatCardModule, MatIconModule, CommonModule, BookCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  featuredCategories = [
    { name: 'Fiction', icon: 'auto_stories', color: '#3f51b5' },
    { name: 'Science', icon: 'science', color: '#009688' },
    { name: 'History', icon: 'history_edu', color: '#795548' },
    { name: 'Programming', icon: 'code', color: '#607d8b' }
  ];

  featuredBooks = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 15.99, rating: 5, reviews: 120, category: 'Fiction', image: 'assets/gatsby.png' },
    { id: 2, title: 'Clean Code', author: 'Robert C. Martin', price: 45.00, rating: 5, reviews: 340, category: 'Programming', image: 'https://via.placeholder.com/200x300?text=Clean+Code' },
    { id: 3, title: 'A Brief History of Time', author: 'Stephen Hawking', price: 18.50, rating: 5, reviews: 210, category: 'Science', image: 'assets/science.png' },
    { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', price: 14.99, rating: 5, reviews: 600, category: 'Fantasy', image: 'assets/fantasy.png' },
  ];

  testimonials = [
    { name: 'Alice Johnson', text: 'BookHaven is my go-to for all my programming books. Fast delivery and great selection!', avatar: 'https://i.pravatar.cc/150?u=alice' },
    { name: 'Mark Thompson', text: 'The best online bookstore experience I have had in years. The UI is so clean!', avatar: 'https://i.pravatar.cc/150?u=mark' },
    { name: 'Sarah Williams', text: 'Found rare editions here that I could not find anywhere else. Highly recommend!', avatar: 'https://i.pravatar.cc/150?u=sarah' },
  ];
}
