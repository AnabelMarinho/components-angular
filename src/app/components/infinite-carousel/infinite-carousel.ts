import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-infinite-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './infinite-carousel.html',
  styleUrls: ['./infinite-carousel.css'],
})
export class InfiniteCarousel {

  @Input() items: string[] = [];
  @Input() isImage = false;
}
