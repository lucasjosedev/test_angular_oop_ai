import { Component, Input, Output, EventEmitter } from '@angular/core';

export type InputType = 'email' | 'password' | 'text';

@Component({
  selector: 'app-input',
  standalone: true,
  templateUrl: './app-input.component.html',
  styleUrl: './app-input.component.sass'
})
export class AppInputComponent {
  @Input() label = '';
  @Input() type: InputType = 'text';
  @Input() placeholder = '';
  @Input() disabled = false;
  @Input() required = false;
  @Input() validationMessage = '';
  @Output() valueChange = new EventEmitter<string>();
  @Output() blur = new EventEmitter<void>();

  focused = false;
  value = '';

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.valueChange.emit(this.value);
  }

  onFocus(): void {
    this.focused = true;
  }

  onBlur(): void {
    this.focused = false;
    this.blur.emit();
  }
}
