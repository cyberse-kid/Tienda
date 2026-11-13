import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClpCurrencyPipe } from '../../pipes/clp-currency.pipe';
import { CartService } from '../../services/cart.service';

/** Página provisional: en la próxima etapa se conectará con la pasarela de pagos de la API. */
@Component({
  selector: 'app-checkout',
  imports: [RouterLink, ClpCurrencyPipe],
  template: `
    <section class="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <div class="w-full rounded-3xl border border-slate-800 bg-slate-900 p-10 shadow-xl">
        <div class="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blue-500/10 text-3xl ring-1 ring-blue-500/30">
          💳
        </div>
        <h1 class="mt-5 text-2xl font-black text-white sm:text-3xl">Pasarela de pagos</h1>
        <p class="mt-3 text-sm text-slate-400">
          El checkout se conectará en la próxima etapa con los endpoints de pagos de la API.
        </p>

        @if (!cart.isEmpty()) {
          <div class="mt-8 rounded-2xl border border-slate-800 bg-slate-950/60 p-5 text-left">
            <div class="flex items-baseline justify-between">
              <span class="text-sm text-slate-400">Total de tu orden ({{ cart.totalCount() }} ítem/s)</span>
              <span class="text-2xl font-black text-white">{{ cart.total() | clp }}</span>
            </div>
            <ul class="mt-4 space-y-2 border-t border-slate-800 pt-4">
              @for (item of cart.items(); track item.product.id) {
                <li class="flex justify-between text-sm">
                  <span class="truncate text-slate-300">{{ item.quantity }}× {{ item.product.name }}</span>
                  <span class="font-semibold text-slate-400">{{ item.product.price * item.quantity | clp }}</span>
                </li>
              }
            </ul>
          </div>
        }

        <a
          routerLink="/"
          class="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
        >
          ← Volver a la tienda
        </a>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Checkout {
  protected readonly cart = inject(CartService);
}
