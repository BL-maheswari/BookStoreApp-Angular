import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private wishlistItems = new BehaviorSubject<any[]>([]);
  wishlist$ = this.wishlistItems.asObservable();

  constructor() {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      this.wishlistItems.next(JSON.parse(savedWishlist));
    }
  }

  get currentWishlist() {
    return this.wishlistItems.value;
  }

  toggleWishlist(book: any) {
    const items = [...this.currentWishlist];
    const index = items.findIndex(i => i.id === book.id);
    
    if (index > -1) {
      // Remove if exists
      items.splice(index, 1);
    } else {
      // Add if not exists
      items.push(book);
    }
    
    this.updateWishlist(items);
  }

  isInWishlist(id: number): boolean {
    return this.currentWishlist.some(i => i.id === id);
  }

  private updateWishlist(items: any[]) {
    this.wishlistItems.next(items);
    localStorage.setItem('wishlist', JSON.stringify(items));
  }

  getItemCount() {
    return this.currentWishlist.length;
  }
}
