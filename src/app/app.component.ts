import { Component } from '@angular/core';

// Angular travel single-page app (build variant 3)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Travel</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-travel-key-123';
  field = 'archived';
}
