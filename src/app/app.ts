import { Component, signal } from '@angular/core';
import { InfiniteCarousel } from './components/infinite-carousel/infinite-carousel';

@Component({
  selector: 'app-root',
  imports: [InfiniteCarousel],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular');
}
