import { CommonModule } from '@angular/common';
import { Component, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
  encapsulation: ViewEncapsulation.None
})
export class Card {
  isExpanded = false;
  showToggle = true;

  toggleDescription() {
    this.isExpanded = !this.isExpanded;
  }

@Input() variant: 'default' | 'dark' = 'default';
}

