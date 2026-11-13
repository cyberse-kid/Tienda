import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { ClpCurrencyPipe } from '../../pipes/clp-currency.pipe';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [NgClass, ClpCurrencyPipe],
  templateUrl: './product-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  private readonly cart = inject(CartService);

  readonly product = input.required<Product>();

  /** Aspecto de la imagen: vertical para singles, cuadrado para sellados. */
  protected readonly aspectClass = computed(() =>
    this.product().type === 'single' ? 'aspect-[3/4]' : 'aspect-square',
  );

  /** Etiqueta de la franquicia. */
  protected readonly gameLabel = computed(() =>
    this.product().game === 'pokemon' ? 'Pokémon' : 'Yu-Gi-Oh!',
  );

  /** Colores de acento por franquicia. */
  protected readonly gameBadgeClass = computed(() =>
    this.product().game === 'pokemon'
      ? 'bg-sky-500/15 text-sky-300 ring-sky-500/30'
      : 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  );

  /** Indicador de stock con semáforo (esmeralda / ámbar / rojo). */
  protected readonly stockInfo = computed(() => {
    const stock = this.product().stock;
    if (stock <= 0) return { label: 'Agotado', class: 'bg-red-500/10 text-red-400 ring-red-500/30' };
    if (stock <= 3)
      return { label: `Últimas ${stock} unid.`, class: 'bg-amber-500/10 text-amber-300 ring-amber-500/30' };
    return { label: 'Stock disponible', class: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30' };
  });

  protected readonly outOfStock = computed(() => this.product().stock <= 0);

  protected addToCart(): void {
    this.cart.add(this.product());
  }

  protected addToCartAndOpen(): void {
    this.addToCart();
    this.cart.openCart();
  }
}
