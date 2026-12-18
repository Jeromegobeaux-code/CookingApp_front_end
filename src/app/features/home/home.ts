import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { addDays, dayLabel, DemoDataService, SLOTS } from '../../core/demo-data.service';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  protected readonly data = inject(DemoDataService);
  private readonly auth = inject(AuthService);
  protected readonly slots = SLOTS;
  protected readonly name = computed(() => this.auth.user()?.username ?? 'Chef');
  protected readonly todayLabel = dayLabel(this.data.today, { weekday: 'long', day: 'numeric', month: 'long' });
  protected readonly days = [
    { label: "Aujourd'hui", iso: this.data.today },
    { label: 'Demain', iso: addDays(this.data.today, 1) },
  ];
  protected readonly cookable = computed(() => this.data.recipes().filter((r) => this.data.canCook(r)));
}
