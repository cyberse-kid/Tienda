import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClpCurrencyPipe } from '../../pipes/clp-currency.pipe';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [NgClass, RouterLink, ClpCurrencyPipe],
  templateUrl: './cart-drawer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartDrawer {
  protected readonly cart = inject(CartService);

  protected close(): void {
    this.cart.closeCart();
  }

  protected increment(productId: string): void {
    this.cart.increment(productId);
  }

  protected decrement(productId: string): void {
    this.cart.decrement(productId);
  }

  protected remove(productId: string): void {
    this.cart.remove(productId);
  }
}
