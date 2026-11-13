/** Franquicia del producto. */
export type Game = 'pokemon' | 'yugioh';

/** Categoría del producto dentro de la tienda. */
export type ProductType = 'sealed' | 'single';

/** Estado/condición de una carta single. */
export type CardCondition = 'NM' | 'LP';

/**
 * Producto del catálogo (singles o sellado).
 * Cuando exista la API, esta interfaz debe reflejar el DTO del backend.
 */
export interface Product {
  id: string;
  name: string;
  game: Game;
  type: ProductType;
  /** Nombre de la expansión / set. */
  set: string;
  /** Precio en CLP (IVA incluido). */
  price: number;
  stock: number;
  imageUrl: string;
  releaseYear: number;
  description: string;

  /** Solo aplica a singles. */
  rarity?: string;
  condition?: CardCondition;
  /** Número de carta dentro del set, ej: "SV094". */
  cardNumber?: string;
}

/** Línea de carrito: producto + cantidad. */
export interface CartItem {
  product: Product;
  quantity: number;
}

/** Filtro de franquicia para el catálogo. */
export type GameFilter = 'all' | Game;

/** Filtro de tipo (sellados / singles). */
export type TypeFilter = 'all' | ProductType;
