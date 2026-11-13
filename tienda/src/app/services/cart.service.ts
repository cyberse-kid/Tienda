import { Injectable, computed, effect, signal } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

const CART_STORAGE_KEY = 'arcadia-tcg-cart';

/**
 * Carrito de compras global basado en Signals.
 * - `items`: readonly signal con las líneas del carrito.
 * - `isOpen`: visibilidad del drawer lateral.
 * - `totalCount` / `subtotal` / `total`: valores derivados con computed().
 * Persistencia automática en localStorage mediante effect().
 */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsState = signal<CartItem[]>(this.restore());

  /** Líneas del carrito (solo lectura). */
  readonly items = this.itemsState.asReadonly();

  /** Visibilidad del drawer del carrito. */
  readonly isOpen = signal(false);

  /** Cantidad total de ítems (para el badge del navbar). */
  readonly totalCount = computed(() =>
    this.itemsState().reduce((acc, item) => acc + item.quantity, 0),
  );

  /** Suma de productos en CLP. */
  readonly subtotal = computed(() =>
    this.itemsState().reduce((acc, item) => acc + item.product.price * item.quantity, 0),
  );

  /** Total a pagar (aquí el subtotal; los costos de envío se suman en el checkout). */
  readonly total = computed(() => this.subtotal());

  /** El carrito está vacío. */
  readonly isEmpty = computed(() => this.itemsState().length === 0);

  constructor() {
    // Persistencia reactiva: cada cambio del carrito se guarda en localStorage.
    effect(() => {
      const items = this.itemsState();
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Almacenamiento no disponible (SSR / modo privado): se ignora.
      }
    });
  }

  /** Añade un producto respetando el stock disponible. */
  add(product: Product, quantity = 1): void {
    if (product.stock <= 0) return;

    this.itemsState.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item,
        );
      }
      return [...items, { product, quantity: Math.min(quantity, product.stock) }];
    });
  }

  /** Modifica la cantidad de una línea, limitada entre 1 y el stock del producto. */
  updateQuantity(productId: string, quantity: number): void {
    this.itemsState.update((items) =>
      items.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(Math.max(quantity, 1), item.product.stock) }
          : item,
      ),
    );
  }

  /** Suma +1 a una línea (sin superar el stock). */
  increment(productId: string): void {
    const item = this.itemsState().find((i) => i.product.id === productId);
    if (item) this.updateQuantity(productId, item.quantity + 1);
  }

  /** Resta -1 a una línea (no baja de 1; para quitarla usa remove). */
  decrement(productId: string): void {
    const item = this.itemsState().find((i) => i.product.id === productId);
    if (item) this.updateQuantity(productId, item.quantity - 1);
  }

  /** Elimina un producto del carrito. */
  remove(productId: string): void {
    this.itemsState.update((items) => items.filter((item) => item.product.id !== productId));
  }

  /** Vacía el carrito completo. */
  clear(): void {
    this.itemsState.set([]);
  }

  /** Indica si un producto ya no puede sumarse más (stock agotado en el carrito). */
  isAtStockLimit(productId: string): boolean {
    const item = this.itemsState().find((i) => i.product.id === productId);
    return !!item && item.quantity >= item.product.stock;
  }

  // ── Visibilidad del drawer ────────────────────────────────────────────────

  openCart(): void {
    this.isOpen.set(true);
  }

  closeCart(): void {
    this.isOpen.set(false);
  }

  toggleCart(): void {
    this.isOpen.update((open) => !open);
  }

  // ── Persistencia ──────────────────────────────────────────────────────────

  /** Restaura el carrito desde localStorage validando la estructura. */
  private restore(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as CartItem[];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) => item?.product?.id && item?.product?.price > 0 && item?.quantity > 0,
      );
    } catch {
      return [];
    }
  }
}
