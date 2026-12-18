import { Component, computed, inject, signal } from '@angular/core';
import { AddIngredient } from '../../shared/add-ingredient/add-ingredient';
import { RouterLink } from '@angular/router';
import { CATEGORIES, DemoDataService } from '../../core/demo-data.service';

@Component({
  imports: [RouterLink, AddIngredient],
  selector: 'app-pantry',
  templateUrl: './pantry.html',
})
export class Pantry {
  protected readonly data = inject(DemoDataService);
  protected readonly adding = signal(false);
  protected readonly groups = computed(() =>
    CATEGORIES.map((name) => ({
      name,
      items: this.data.pantry().filter((p) => this.data.ingredient(p.ingredientId).category === name),
    })).filter((g) => g.items.length > 0),
  );
}
