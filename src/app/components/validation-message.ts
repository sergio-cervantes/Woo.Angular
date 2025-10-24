import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'validation-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isVisible) {
      <span class="block mt-1 text-sm text-red-600">
        ⬆️ {{ message }}
      </span>
    }
  `,
})
export class ValidationMessage {
  @Input({ required: true }) message!: string;
  @Input() isVisible: boolean = false;
}
