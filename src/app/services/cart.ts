import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartItems.asObservable();

  constructor() {
    // Load from local storage on init
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cartItems.next(JSON.parse(savedCart));
    }
  }

  get currentCart() {
    return this.cartItems.value;
  }

  addToCart(book: any) {
    const items = [...this.currentCart];
    const index = items.findIndex(i => i.id === book.id);
    
    if (index > -1) {
      items[index].quantity += 1;
    } else {
      items.push({
        id: book.id,
        title: book.title,
        price: book.price,
        image: book.image,
        quantity: 1
      });
    }
    
    this.updateCart(items);
  }

  updateQuantity(id: number, quantity: number) {
    let items = [...this.currentCart];
    const index = items.findIndex(i => i.id === id);
    
    if (index > -1) {
      if (quantity <= 0) {
        items = items.filter(i => i.id !== id);
      } else {
        items[index].quantity = quantity;
      }
      this.updateCart(items);
    }
  }

  removeItem(id: number) {
    const items = this.currentCart.filter(i => i.id !== id);
    this.updateCart(items);
  }

  clearCart() {
    this.updateCart([]);
  }

  private updateCart(items: CartItem[]) {
    this.cartItems.next(items);
    localStorage.setItem('cart', JSON.stringify(items));
  }

  getTotalPrice() {
    return this.currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getItemCount() {
    return this.currentCart.reduce((count, item) => count + item.quantity, 0);
  }
}
