import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DemoDataService } from '../../../core/demo-data.service';

const EMOJIS: [string, string][] = [['🍲', '#FFE9B8'], ['🍝', '#FFD9B0'], ['🥗', '#D5EFE0'], ['🍛', '#FCE6C9'],
  ['🥘', '#FFD6D1'], ['🍰', '#FFF0C2'], ['🍕', '#FBE3C0'], ['🥪', '#E3F0D8']];

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-new-recipe',
  templateUrl: './new-recipe.html',
})
export class NewRecipe {
  protected readonly data = inject(DemoDataService);
  private readonly router = inject(Router);
  protected readonly emojis = EMOJIS;
  protected readonly sorted = computed(() => [...this.data.ingredients()].sort((a, b) => a.name.localeCompare(b.name, 'fr')));
  protected readonly error = signal('');

  protected title = '';
  protected emoji = 0;
  protected minutes = 30;
  protected servings = 2;
  protected calories = 400;
  protected tags = '';
  protected lines = [{ ingredientId: this.sorted()[0].id, quantity: 100 }];
  protected steps = [{ text: '' }];

  protected addLine() { this.lines.push({ ingredientId: this.sorted()[0].id, quantity: 1 }); }
  protected removeLine(i: number) { this.lines.splice(i, 1); }
  protected addStep() { this.steps.push({ text: '' }); }
  protected removeStep(i: number) { this.steps.splice(i, 1); }

  protected save() {
    const lines = this.lines.filter((l) => l.quantity > 0);
    const steps = this.steps.map((s) => s.text.trim()).filter(Boolean);
    if (!this.title.trim()) return this.error.set('Donne un titre à ta recette.');
    if (!lines.length) return this.error.set('Ajoute au moins un ingrédient.');
    if (!steps.length) return this.error.set('Ajoute au moins une étape.');
    const [emoji, color] = EMOJIS[this.emoji];
    const r = this.data.addRecipe({
      title: this.title.trim(), emoji, color, minutes: this.minutes, servings: this.servings, calories: this.calories,
      tags: this.tags.split(',').map((t) => t.trim()).filter(Boolean), ingredients: lines, steps,
    });
    this.router.navigate(['/recipes', r.id]);
  }
}
