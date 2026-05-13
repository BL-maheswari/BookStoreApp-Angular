import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CartService } from '../../services/cart';
import { WishlistService } from '../../services/wishlist';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    FormsModule, 
    MatToolbarModule, 
    MatButtonModule, 
    MatIconModule, 
    MatBadgeModule, 
    MatTooltipModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  cartItemCount = 0; 
  wishlistItemCount = 0;
  searchQuery = '';
  
  categories = [
    'Programming', 'Fiction', 'Science', 'History', 'Comics', 
    'Technology', 'Self Help', 'Biography', 'Business', 'Education', 'Kids'
  ];

  constructor(
    private cartService: CartService, 
    private wishlistService: WishlistService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(() => {
      this.cartItemCount = this.cartService.getItemCount();
    });

    this.wishlistService.wishlist$.subscribe(() => {
      this.wishlistItemCount = this.wishlistService.getItemCount();
    });
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/books'], { queryParams: { search: this.searchQuery } });
    }
  }
}
