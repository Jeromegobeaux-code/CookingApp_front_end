import { computed, Injectable, signal } from '@angular/core';

/* =====================================================================
 * DONNÉES DE DÉMO — tout est écrit en dur ici.
 * Plus tard : remplacer le contenu des méthodes par des appels HttpClient
 * (les composants n'auront presque pas à changer).
 * ===================================================================== */

export type MealSlot = 'lunch' | 'dinner';
export interface Ingredient { id: number; name: string; category: string; unit: string }
export interface RecipeLine { ingredientId: number; quantity: number }
export interface Recipe {
  id: number; title: string; emoji: string; color: string; minutes: number; servings: number;
  calories: number; tags: string[]; ingredients: RecipeLine[]; steps: string[];
}
export interface PantryItem { ingredientId: number; quantity: number }
export interface PlannedMeal { id: number; date: string; slot: MealSlot; recipeId: number }
export interface ShoppingItem { ingredientId: number; quantity: number; checked: boolean }

export const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const toDate = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (iso: string, n: number) => { const d = toDate(iso); d.setDate(d.getDate() + n); return isoDate(d); };
export const dayLabel = (iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'short' }) =>
  toDate(iso).toLocaleDateString('fr-FR', opts);

export const SLOTS: { key: MealSlot; label: string }[] = [
  { key: 'lunch', label: 'Midi' },
  { key: 'dinner', label: 'Soir' },
];
export const CATEGORIES = ['Fruits & légumes', 'Féculents', 'Produits laitiers & œufs', 'Viandes & poissons', 'Épicerie', 'Condiments & épices'];

const INGREDIENTS: Ingredient[] = ([
  [1, 'Tomate', 0, 'pièce'], [2, 'Oignon', 0, 'pièce'], [3, 'Ail', 0, 'gousse'], [4, 'Carotte', 0, 'pièce'],
  [5, 'Courgette', 0, 'pièce'], [6, 'Poivron', 0, 'pièce'], [7, 'Pomme de terre', 0, 'g'], [8, 'Champignons', 0, 'g'],
  [9, 'Citron', 0, 'pièce'], [10, 'Pâtes', 1, 'g'], [11, 'Riz', 1, 'g'], [12, 'Farine', 1, 'g'],
  [13, 'Œufs', 2, 'pièce'], [14, 'Lait', 2, 'ml'], [15, 'Beurre', 2, 'g'], [16, 'Parmesan', 2, 'g'],
  [17, 'Crème fraîche', 2, 'ml'], [18, 'Poulet', 3, 'g'], [19, 'Bœuf haché', 3, 'g'], [20, 'Saumon', 3, 'g'],
  [21, 'Lardons', 3, 'g'], [22, 'Lait de coco', 4, 'ml'], [23, 'Sauce soja', 4, 'ml'], [24, 'Pois chiches', 4, 'g'],
  [25, 'Coulis de tomate', 4, 'ml'], [26, "Huile d'olive", 5, 'ml'], [27, 'Curry en poudre', 5, 'g'],
] as [number, string, number, string][]).map(([id, name, c, unit]) => ({ id, name, category: CATEGORIES[c], unit }));

const R = (id: number, title: string, emoji: string, color: string, minutes: number, servings: number, calories: number,
  tags: string[], ingredients: [number, number][], steps: string[]): Recipe =>
  ({ id, title, emoji, color, minutes, servings, calories, tags, steps, ingredients: ingredients.map(([ingredientId, quantity]) => ({ ingredientId, quantity })) });

const RECIPES: Recipe[] = [
  R(1, 'Spaghetti carbonara', '🍝', '#FFE9B8', 20, 2, 650, ['Italien', 'Rapide'], [[10, 200], [21, 100], [13, 2], [16, 40]],
    ['Cuire les pâtes dans une grande casserole d’eau salée.', 'Faire revenir les lardons à sec.', 'Mélanger les œufs et le parmesan.', 'Hors du feu, mêler pâtes, lardons et sauce. Servir aussitôt.']),
  R(2, 'Poulet coco au curry', '🍛', '#FFD9B0', 35, 2, 580, ['Asiatique', 'Plat complet'], [[18, 300], [22, 200], [11, 150], [2, 1], [27, 10]],
    ['Couper le poulet en dés et émincer l’oignon.', 'Dorer le poulet et l’oignon, ajouter le curry.', 'Verser le lait de coco et laisser mijoter 20 min.', 'Servir avec le riz cuit.']),
  R(3, 'Salade de pois chiches', '🥗', '#D5EFE0', 10, 2, 320, ['Végétarien', 'Léger', 'Rapide'], [[24, 200], [1, 2], [2, 1], [9, 1], [26, 20]],
    ['Égoutter et rincer les pois chiches.', 'Couper les tomates et l’oignon.', 'Assaisonner avec l’huile d’olive et le jus de citron.']),
  R(4, 'Saumon sauce soja', '🐟', '#FFDCD2', 25, 2, 520, ['Poisson', 'Asiatique'], [[20, 250], [11, 150], [23, 30], [5, 1]],
    ['Cuire le riz.', 'Poêler le saumon 4 min de chaque côté.', 'Ajouter la courgette en rondelles et la sauce soja.', 'Servir chaud.']),
  R(5, 'Gratin dauphinois', '🥔', '#FFF0C2', 75, 4, 450, ['Végétarien', 'Familial'], [[7, 600], [17, 200], [3, 2], [15, 20]],
    ['Préchauffer le four à 180 °C.', 'Trancher finement les pommes de terre.', 'Les disposer dans un plat beurré avec l’ail et la crème.', 'Enfourner 1 heure.']),
  R(6, 'Omelette aux champignons', '🍳', '#FBE3C0', 15, 1, 380, ['Végétarien', 'Rapide'], [[13, 3], [8, 150], [15, 10]],
    ['Faire sauter les champignons dans le beurre.', 'Battre les œufs, les verser dans la poêle.', 'Plier l’omelette et servir.']),
  R(7, 'Crêpes', '🥞', '#FCE6C9', 30, 4, 280, ['Dessert', 'Familial'], [[12, 250], [13, 3], [14, 500], [15, 30]],
    ['Mélanger farine, œufs et lait jusqu’à une pâte lisse.', 'Laisser reposer 30 min.', 'Cuire les crêpes à la poêle beurrée.']),
  R(8, 'Spaghetti bolognaise', '🍅', '#FFD6D1', 45, 2, 720, ['Italien', 'Familial'], [[10, 200], [19, 250], [25, 200], [2, 1], [4, 1], [3, 2]],
    ['Hacher l’oignon, la carotte et l’ail.', 'Faire revenir avec le bœuf haché.', 'Ajouter le coulis et mijoter 30 min.', 'Servir sur les pâtes.']),
  R(9, 'Ratatouille', '🍆', '#E3F0D8', 50, 3, 210, ['Végétarien', 'Léger'], [[5, 2], [6, 1], [1, 3], [2, 1], [26, 30]],
    ['Couper tous les légumes en dés.', 'Les faire revenir dans l’huile d’olive.', 'Couvrir et laisser mijoter 40 min.']),
];

const PANTRY: [number, number][] = [[1, 4], [2, 3], [3, 6], [4, 2], [5, 1], [7, 800], [8, 200], [9, 2], [10, 500], [11, 400], [12, 150],
  [13, 8], [14, 1000], [15, 100], [16, 60], [17, 100], [21, 150], [23, 100], [24, 400], [26, 500], [27, 30]];

/** [décalage en jours par rapport à aujourd'hui, moment, id recette] */
const PLANNED: [number, MealSlot, number][] = [[-1, 'lunch', 3], [-1, 'dinner', 4], [0, 'lunch', 6], [0, 'dinner', 1], [1, 'lunch', 3],
  [1, 'dinner', 7], [2, 'lunch', 5], [3, 'dinner', 2], [4, 'lunch', 8], [5, 'dinner', 9]];

const SHOPPING: [number, number][] = [[12, 100], [17, 100], [18, 300], [22, 200], [20, 250], [19, 250], [25, 200], [5, 2], [6, 1]];

@Injectable({ providedIn: 'root' })
export class DemoDataService {
  readonly today = isoDate(new Date());
  readonly recipes = signal<Recipe[]>(RECIPES);
  readonly ingredients = signal<Ingredient[]>(INGREDIENTS);
  readonly planned = signal<PlannedMeal[]>(PLANNED.map(([off, slot, recipeId], i) => ({ id: i + 1, date: addDays(this.today, off), slot, recipeId })));
  readonly pantry = signal<PantryItem[]>(PANTRY.map(([ingredientId, quantity]) => ({ ingredientId, quantity })));
  readonly shopping = signal<ShoppingItem[]>(SHOPPING.map(([ingredientId, quantity]) => ({ ingredientId, quantity, checked: false })));

  readonly stock = computed(() => new Map(this.pantry().map((p) => [p.ingredientId, p.quantity] as const)));

  ingredient(id: number): Ingredient { return this.ingredients().find((i) => i.id === id)!; }
  recipe(id: number): Recipe { return this.recipes().find((r) => r.id === id)!; }
  mealOn(date: string, slot: MealSlot) { return this.planned().find((m) => m.date === date && m.slot === slot); }
  have(id: number) { return this.stock().get(id) ?? 0; }
  step(ing: Ingredient) { return ing.unit === 'g' || ing.unit === 'ml' ? 50 : 1; }

  missingFor(r: Recipe) {
    return r.ingredients
      .map((l) => ({ ingredient: this.ingredient(l.ingredientId), missing: Math.max(0, l.quantity - this.have(l.ingredientId)) }))
      .filter((x) => x.missing > 0);
  }
  canCook(r: Recipe) { return this.missingFor(r).length === 0; }

  /** Ingrédients manquants pour les repas planifiés dans les 2 prochains jours (alerte rouge). */
  readonly shortages = computed(() => {
    const limit = addDays(this.today, 2);
    const need = new Map<number, { qty: number; recipes: Set<string> }>();
    for (const m of this.planned().filter((m) => m.date >= this.today && m.date <= limit)) {
      const r = this.recipe(m.recipeId);
      for (const l of r.ingredients) {
        const e = need.get(l.ingredientId) ?? { qty: 0, recipes: new Set<string>() };
        e.qty += l.quantity; e.recipes.add(r.title); need.set(l.ingredientId, e);
      }
    }
    const stock = this.stock();
    return [...need]
      .map(([id, e]) => ({ ingredient: this.ingredient(id), missing: e.qty - (stock.get(id) ?? 0), recipes: [...e.recipes] }))
      .filter((s) => s.missing > 0);
  });

  adjustPantry(id: number, delta: number) {
    this.pantry.update((l) => l.map((p) => (p.ingredientId === id ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p)));
  }
  toggleShopping(id: number) {
    this.shopping.update((l) => l.map((i) => (i.ingredientId === id ? { ...i, checked: !i.checked } : i)));
  }
  addMissingToShopping(r: Recipe) {
    this.shopping.update((list) => {
      const next = [...list];
      for (const m of this.missingFor(r)) {
        const idx = next.findIndex((i) => i.ingredientId === m.ingredient.id);
        if (idx >= 0) next[idx] = { ...next[idx], quantity: Math.max(next[idx].quantity, m.missing) };
        else next.push({ ingredientId: m.ingredient.id, quantity: m.missing, checked: false });
      }
      return next;
    });
  }
  /** Planifier un repas (un seul repas par date et par moment : il remplace l'existant). */
  planMeal(date: string, slot: MealSlot, recipeId: number) {
    this.planned.update((l) => [...l.filter((m) => !(m.date === date && m.slot === slot)), { id: Date.now(), date, slot, recipeId }]);
  }
  unplanMeal(date: string, slot: MealSlot) {
    this.planned.update((l) => l.filter((m) => !(m.date === date && m.slot === slot)));
  }
  addRecipe(r: Omit<Recipe, 'id'>): Recipe {
    const recipe = { ...r, id: Math.max(...this.recipes().map((x) => x.id)) + 1 };
    this.recipes.update((l) => [...l, recipe]);
    return recipe;
  }
  addIngredient(name: string, category: string, unit: string): Ingredient {
    const ing = { id: Math.max(...this.ingredients().map((i) => i.id)) + 1, name, category, unit };
    this.ingredients.update((l) => [...l, ing]);
    return ing;
  }
  addToPantry(id: number, qty: number) {
    this.pantry.update((l) => l.some((p) => p.ingredientId === id)
      ? l.map((p) => (p.ingredientId === id ? { ...p, quantity: p.quantity + qty } : p))
      : [...l, { ingredientId: id, quantity: qty }]);
  }
  addToShopping(id: number, qty: number) {
    this.shopping.update((l) => l.some((i) => i.ingredientId === id)
      ? l.map((i) => (i.ingredientId === id ? { ...i, quantity: i.quantity + qty, checked: false } : i))
      : [...l, { ingredientId: id, quantity: qty, checked: false }]);
  }
  /** Bouton « fin des achats » : les articles cochés partent dans le garde-manger. */
  finishShopping() {
    const bought = this.shopping().filter((i) => i.checked);
    this.pantry.update((list) => {
      const next = [...list];
      for (const b of bought) {
        const idx = next.findIndex((p) => p.ingredientId === b.ingredientId);
        if (idx >= 0) next[idx] = { ...next[idx], quantity: next[idx].quantity + b.quantity };
        else next.push({ ingredientId: b.ingredientId, quantity: b.quantity });
      }
      return next;
    });
    this.shopping.update((l) => l.filter((i) => !i.checked));
  }
}
