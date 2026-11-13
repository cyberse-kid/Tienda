import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Catalog } from '../../components/catalog/catalog';

@Component({
  selector: 'app-home',
  imports: [Hero, Catalog],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
