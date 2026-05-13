import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { CartService } from '../../services/cart';
import { OrderService } from '../../services/order';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    ReactiveFormsModule, 
    FormsModule,
    MatInputModule, 
    MatButtonModule, 
    MatRadioModule, 
    MatCardModule,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './payment.html',
  styleUrl: './payment.css',
})
export class Payment implements OnInit {
  paymentForm: FormGroup;
  selectedMethod: string = 'card';

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private cartService: CartService,
    private orderService: OrderService
  ) {
    this.paymentForm = this.fb.group({
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]],
      expiry: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])\/([0-9]{2})$')]],
      cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3}$')]]
    });
  }

  ngOnInit() {}

  onPay() {
    if (this.selectedMethod === 'cod' || this.paymentForm.valid) {
      // Create Order
      const newOrder = {
        id: 'ORD-' + Math.floor(Math.random() * 1000000),
        date: new Date(),
        total: this.cartService.getTotalPrice() + (this.cartService.getTotalPrice() * 0.08),
        status: 'Processing',
        items: [...this.cartService.currentCart]
      };
      
      this.orderService.addOrder(newOrder);
      this.cartService.clearCart();
      
      this.router.navigate(['/success'], { queryParams: { id: newOrder.id } });
    }
  }
}
