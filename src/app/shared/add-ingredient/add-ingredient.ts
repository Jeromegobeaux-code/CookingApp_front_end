import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORIES, DemoDataService } from '../../core/demo-data.service';

/** Fenêtre « ajouter un ingrédient » réutilisée par le garde-manger et la liste de courses. */
@Component({
  imports: [FormsModule],
  selector: 'app-add-ingredient',
  templateUrl: './add-ingredient.html',
})
export class AddIngredient {
  readonly target = input.required<'pantry' | 'shopping'>();
  readonly closed = output<void>();
  protected readonly data = inject(DemoDataService);
  protected readonly categories = CATEGORIES;
  protected readonly units = ['g', 'ml', 'pièce', 'gousse'];
  protected readonly sorted = computed(() => [...this.data.ingredients()].sort((a, b) => a.name.localeCompare(b.name, 'fr')));
  protected readonly error = signal('');

  protected choice: number | null = this.sorted()[0].id; // null = nouvel ingrédient
  protected name = '';
  protected category = CATEGORIES[0];
  protected newUnit = 'g';
  protected quantity = 1;

  protected unit() {
    return this.choice !== null ? this.data.ingredient(this.choice).unit : this.newUnit;
  }

  protected submit() {
    if (!(this.quantity > 0)) return this.error.set('Indique une quantité supérieure à 0.');
    let id = this.choice;
    if (id === null) {
      if (!this.name.trim()) return this.error.set("Donne un nom à l'ingrédient.");
      id = this.data.addIngredient(this.name.trim(), this.category, this.newUnit).id;
    }
    if (this.target() === 'pantry') this.data.addToPantry(id, this.quantity);
    else this.data.addToShopping(id, this.quantity);
    this.closed.emit();
  }
}
