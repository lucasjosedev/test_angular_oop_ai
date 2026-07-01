import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  templateUrl: './app-button.component.html',
  styleUrl: './app-button.component.sass'
})
export class AppButtonComponent {
  @Input() label = '';
  @Input() disabled = false;
  @Input() type: 'submit' | 'button' = 'button';
  @Output() click = new EventEmitter<void>();

  onClick(): void {
    if (!this.disabled) {
      this.click.emit();
    }
  }
}
