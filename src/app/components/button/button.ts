import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
@Input() text: string = 'Click me';
@Input() type: 'default' | 'danger' | 'dark' = 'default';
@Input() width: 'auto-width' | 'full-width' = 'auto-width';
@Input() height: 'xs-height' | 'md-height' | 'lg-height' = 'xs-height';
@Input() radius: 'none-radius' | 'sm-radius' | 'full-radius' = 'sm-radius';
@Input() border: 'border-none' | 'with-border' = 'border-none';
@Input() shadow: 'shadow-none' | 'default-shadow' | 'blur-shadow' = 'shadow-none';
}
