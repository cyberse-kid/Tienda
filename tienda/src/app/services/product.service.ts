import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { MOCK_PRODUCTS } from '../data/mock-products';

/**
 * Fuente de productos del catálogo.
 * Hoy sirve el mock local; cuando exista la API solo cambia la
 * implementación interna por llamadas HttpClient (la interfaz pública queda igual).
 */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly productsState = signal<Product[]>(MOCK_PRODUCTS);

  /** Catálogo completo disponible. */
  readonly products = this.productsState.asReadonly();

  /** Busca un producto por id (null si no existe). */
  getById(id: string): Product | null {
    return this.productsState().find((product) => product.id === id) ?? null;
  }
}
