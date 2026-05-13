import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';

import { CartService } from '../../services/cart';
import { WishlistService } from '../../services/wishlist';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatTooltipModule, RouterLink],
  templateUrl: './book-card.html',
  styleUrl: './book-card.css',
})
export class BookCard {
  @Input() book: any; 

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService
  ) {}

  onAddToCart(event: Event) {
    event.stopPropagation(); 
    this.cartService.addToCart(this.book);
  }

  onToggleWishlist(event: Event) {
    event.stopPropagation();
    this.wishlistService.toggleWishlist(this.book);
  }

  isInWishlist(): boolean {
    return this.wishlistService.isInWishlist(this.book.id);
  }
}
