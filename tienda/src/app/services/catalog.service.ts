import { Injectable, computed, inject, signal } from '@angular/core';
import { GameFilter, TypeFilter } from '../models/product.model';
import { ProductService } from './product.service';

/**
 * Estado del catálogo: búsqueda de texto y filtros por franquicia/tipo.
 * El navbar escribe la búsqueda y las pestañas del catálogo escriben los filtros,
 * ambos leyendo la misma lista filtrada en tiempo real (computed).
 */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly productService = inject(ProductService);

  /** Búsqueda por texto (nombre, set, rareza). */
  readonly search = signal('');

  /** Filtro por franquicia: Todos / Pokémon / Yu-Gi-Oh!. */
  readonly gameFilter = signal<GameFilter>('all');

  /** Filtro por tipo: Todos / Sellados / Singles. */
  readonly typeFilter = signal<TypeFilter>('all');

  /** Catálogo filtrado en tiempo real. */
  readonly filteredProducts = computed(() => {
    const term = this.normalize(this.search());
    const game = this.gameFilter();
    const type = this.typeFilter();

    return this.productService.products().filter((product) => {
      const matchesGame = game === 'all' || product.game === game;
      const matchesType = type === 'all' || product.type === type;
      const haystack = this.normalize(
        `${product.name} ${product.set} ${product.rarity ?? ''}`,
      );
      return matchesGame && matchesType && (term === '' || haystack.includes(term));
    });
  });

  /** Indica si hay algún filtro activo (para mostrar el botón "limpiar"). */
  readonly hasActiveFilters = computed(
    () => this.search() !== '' || this.gameFilter() !== 'all' || this.typeFilter() !== 'all',
  );

  /** Resultados vacíos pese a haber productos (para el estado vacío del grid). */
  readonly noResults = computed(
    () => this.productService.products().length > 0 && this.filteredProducts().length === 0,
  );

  /** Restablece todos los filtros. */
  clearFilters(): void {
    this.search.set('');
    this.gameFilter.set('all');
    this.typeFilter.set('all');
  }

  /** Normaliza: minúsculas y sin acentos, para búsqueda tolerante. */
  private normalize(value: string): string {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }
}
