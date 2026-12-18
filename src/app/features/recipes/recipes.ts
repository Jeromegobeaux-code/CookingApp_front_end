import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemoDataService } from '../../core/demo-data.service';

@Component({
  imports: [RouterLink],
  selector: 'app-recipes',
  templateUrl: './recipes.html',
})
export class Recipes {
  protected readonly data = inject(DemoDataService);
  protected readonly query = signal('');
  protected readonly tag = signal<string | null>(null);
  protected readonly tags = computed(() => [...new Set(this.data.recipes().flatMap((r) => r.tags))]);
  protected readonly filtered = computed(() =>
    this.data.recipes().filter(
      (r) =>
        r.title.toLowerCase().includes(this.query().toLowerCase()) &&
        (this.tag() === null || r.tags.includes(this.tag()!)),
    ),
  );

  protected toggleTag(t: string) {
    this.tag.update((cur) => (cur === t ? null : t));
  }
}
