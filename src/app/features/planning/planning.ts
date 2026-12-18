import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { addDays, dayLabel, DemoDataService, MealSlot, SLOTS } from '../../core/demo-data.service';

@Component({
  imports: [RouterLink],
  selector: 'app-planning',
  templateUrl: './planning.html',
})
export class Planning {
  protected readonly data = inject(DemoDataService);
  protected readonly slots = SLOTS;
  private readonly monday = addDays(this.data.today, -((new Date().getDay() + 6) % 7));
  protected readonly week = Array.from({ length: 7 }, (_, i) => {
    const iso = addDays(this.monday, i);
    return { iso, label: dayLabel(iso, { weekday: 'long', day: 'numeric' }) };
  });
  protected readonly range = `${dayLabel(this.monday, { day: 'numeric', month: 'long' })} → ${dayLabel(addDays(this.monday, 6), { day: 'numeric', month: 'long' })}`;

  /** Créneau en cours de planification (ouvre la fenêtre de choix). */
  protected readonly picking = signal<{ iso: string; slot: MealSlot; label: string; slotLabel: string } | null>(null);

  protected pick(iso: string, label: string, slot: MealSlot, slotLabel: string) {
    this.picking.set({ iso, slot, label, slotLabel });
  }
  protected choose(recipeId: number) {
    const p = this.picking();
    if (p) this.data.planMeal(p.iso, p.slot, recipeId);
    this.picking.set(null);
  }
}
