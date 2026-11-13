import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CatalogService } from '../../services/catalog.service';
import { TypeFilter } from '../../models/product.model';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  private readonly catalog = inject(CatalogService);

  /** Aplica un filtro de tipo y desplaza hacia el catálogo. */
  protected browse(type: TypeFilter): void {
    this.catalog.typeFilter.set(type);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  }
}
