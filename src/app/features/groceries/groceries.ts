import { Component, computed, inject, signal } from '@angular/core';
import { AddIngredient } from '../../shared/add-ingredient/add-ingredient';
import { CATEGORIES, DemoDataService } from '../../core/demo-data.service';

@Component({
  imports: [AddIngredient],
  selector: 'app-groceries',
  templateUrl: './groceries.html',
})
export class Groceries {
  protected readonly data = inject(DemoDataService);
  protected readonly adding = signal(false);
  protected readonly groups = computed(() =>
    CATEGORIES.map((name) => ({
      name,
      items: this.data.shopping().filter((i) => this.data.ingredient(i.ingredientId).category === name),
    })).filter((g) => g.items.length > 0),
  );
  protected readonly checked = computed(() => this.data.shopping().filter((i) => i.checked).length);
}
