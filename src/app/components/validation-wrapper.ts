import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ValidationMessage } from '@components/validation-message';

@Component({
  selector: 'validation-wrapper',
  standalone: true,
  imports: [FormsModule, InputTextModule, TextareaModule, ValidationMessage],
  template: `
    @if (elementType === 'input') {
      <input
        pInputText
        [id]="inputName"
        [name]="inputName"
        [placeholder]="placeholderText"
        [ngModel]="variable"
        (ngModelChange)="valueChange.emit($event)"
      />
    } @else if (elementType === 'textarea') {
      <textarea
        pTextarea
        [id]="inputName"
        [name]="inputName"
        [rows]="rows"
        [maxlength]="maxLength"
        [ngModel]="variable"
        [placeholder]="placeholderText"
        class="textarea-description"
      ></textarea>
    }

    <validation-message
      message="El campo no puede estar vacío."
      [isVisible]="blockEmpty && variable === ''"
    ></validation-message>

    <validation-message
      message="El campo no puede tener más de {{ maxLength }} caracteres."
      [isVisible]="variable.length > maxLength"
    ></validation-message>
  `,
  styles: `
    input {
      height: 2.5rem;
    }

    input, textarea {
      color: var(--color-text);
      background-color: var(--lightest);
      font-size: 1rem;
      padding-left: 0.5rem;
      width: 40rem;
      border: 2px solid var(--color-border);
      border-radius: 0.5rem;
      outline: none;
      transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease;
    }

    input:hover, .p-inputtext:hover {
      border-color: var(--medium);
    }

    input:focus, textarea:focus,
    input:focus-visible, textarea:focus-visible {
      border-color: var(--dark);
      box-shadow: 0 0 0 3px rgba(211, 84, 0, 0.15);
      transform: translateY(-1px);
    }

    .textarea-description {
      width: 100%;
      border-width: 1px;
      border-style: solid;
      border-color: var(--fun-2nd);
      /* border-radius: 0.375rem; */

      transition-property: color, background-color, border-color, text-decoration-color, fill, stroke,
        opacity, box-shadow, transform, filter, backdrop-filter;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }

  .textarea-description:focus {
    outline: none;
    box-shadow: 0 0 0 2px #3b82f6;
    border-color: #3b82f6;
  }
  `,
})
export class ValidationWrapper {
  @Input({ required: true }) inputName!: string;
  @Input() elementType: 'input' | 'textarea' = 'input';
  @Input() placeholderText: string = '';
  @Input() maxLength: number = 300;
  @Input() rows: number = 4;
  @Input() variable: string = '';
  @Input() blockEmpty: boolean = false;

  @Output() valueChange = new EventEmitter<string>();
}
