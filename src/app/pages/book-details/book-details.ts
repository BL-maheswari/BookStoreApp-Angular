import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    MatButtonModule, 
    MatIconModule, 
    MatChipsModule, 
    MatDividerModule, 
    MatInputModule,
    MatCardModule,
    FormsModule, 
    MatSnackBarModule
  ],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetails implements OnInit {
  book: any;
  
  mockReviews = [
    { user: 'Alice', rating: 5, comment: 'An absolute masterpiece! A must-read for everyone.', date: new Date('2026-04-10') },
    { user: 'Bob', rating: 4, comment: 'Very well written, though the middle part felt a bit slow.', date: new Date('2026-05-02') }
  ];

  newReview = {
    rating: 5,
    comment: ''
  };

  constructor(
    private route: ActivatedRoute, 
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    // For now, we mock the book data based on ID
    this.book = {
      id: Number(id),
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      price: 15.99,
      rating: 4.5,
      reviews: 120,
      category: 'Fiction',
      image: 'assets/gatsby.png',
      description: `The Great Gatsby is a 1925 novel by American writer F. Scott Fitzgerald. Set in the Jazz Age on Long Island, near New York City, the novel depicts first-person narrator Nick Carraway's interactions with mysterious millionaire Jay Gatsby and Gatsby's obsession to reunite with his former lover, Daisy Buchanan.`,
      pages: 180,
      publisher: 'Scribner',
      isbn: '978-0743273565'
    };
  }

  addToCart() {
    this.cartService.addToCart(this.book);
    this.snackBar.open('Added to cart!', 'Close', { duration: 2000 });
  }

  submitReview() {
    if (this.newReview.comment.trim()) {
      this.mockReviews.unshift({
        user: 'You',
        rating: this.newReview.rating,
        comment: this.newReview.comment,
        date: new Date()
      });
      this.newReview.comment = '';
      this.snackBar.open('Review submitted! Thank you.', 'Close', { duration: 3000 });
    }
  }
}
