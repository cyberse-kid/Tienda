import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CatalogService } from '../../services/catalog.service';
import { GameFilter } from '../../models/product.model';

@Component({
  selector: 'app-navbar',
  imports: [NgClass, RouterLink],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  protected readonly cart = inject(CartService);
  protected readonly catalog = inject(CatalogService);

  protected readonly gameFilters: Array<{ value: GameFilter; label: string; short: string }> = [
    { value: 'all', label: 'Todo', short: 'TCG' },
    { value: 'pokemon', label: 'Pokémon', short: 'PKM' },
    { value: 'yugioh', label: 'Yu-Gi-Oh!', short: 'YGO' },
  ];

  protected onSearch(event: Event): void {
    this.catalog.search.set((event.target as HTMLInputElement).value);
  }

  protected setGameFilter(filter: GameFilter): void {
    this.catalog.gameFilter.set(filter);
  }
}
