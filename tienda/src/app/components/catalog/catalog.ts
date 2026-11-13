import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ProductCard } from '../product-card/product-card';
import { CatalogService } from '../../services/catalog.service';
import { GameFilter, TypeFilter } from '../../models/product.model';

@Component({
  selector: 'app-catalog',
  imports: [NgClass, ProductCard],
  templateUrl: './catalog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalog {
  protected readonly catalog = inject(CatalogService);

  protected readonly typeFilters: Array<{ value: TypeFilter; label: string }> = [
    { value: 'all', label: 'Todos' },
    { value: 'sealed', label: 'Sellados' },
    { value: 'single', label: 'Singles' },
  ];

  protected readonly gameFilters: Array<{ value: GameFilter; label: string }> = [
    { value: 'all', label: 'Todas las franquicias' },
    { value: 'pokemon', label: 'Pokémon' },
    { value: 'yugioh', label: 'Yu-Gi-Oh!' },
  ];

  protected setTypeFilter(filter: TypeFilter): void {
    this.catalog.typeFilter.set(filter);
  }

  protected setGameFilter(filter: GameFilter): void {
    this.catalog.gameFilter.set(filter);
  }
}
