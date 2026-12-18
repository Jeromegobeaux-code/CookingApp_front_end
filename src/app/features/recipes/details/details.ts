import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemoDataService } from '../../../core/demo-data.service';

@Component({
  imports: [RouterLink],
  selector: 'app-details',
  templateUrl: './details.html',
})
export class Details {
  protected readonly data = inject(DemoDataService);
  readonly id = input.required<string>(); // paramètre :id de la route
  protected readonly recipe = computed(() => this.data.recipes().find((r) => r.id === Number(this.id())));
  protected readonly added = signal(false);

  protected addMissing() {
    const r = this.recipe();
    if (!r) return;
    this.data.addMissingToShopping(r);
    this.added.set(true);
  }
}
