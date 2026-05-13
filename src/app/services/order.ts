import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Order {
  id: string;
  date: Date;
  total: number;
  status: string;
  items: any[];
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orders = new BehaviorSubject<Order[]>([]);
  orders$ = this.orders.asObservable();

  constructor() {
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      this.orders.next(JSON.parse(savedOrders));
    }
  }

  addOrder(order: Order) {
    const currentOrders = [order, ...this.orders.value];
    this.orders.next(currentOrders);
    localStorage.setItem('orders', JSON.stringify(currentOrders));
  }

  getOrders() {
    return this.orders.value;
  }
}
