import { Component, signal } from '@angular/core';
import { InfiniteCarousel } from './components/infinite-carousel/infinite-carousel';
import { Button } from './components/button/button';

@Component({
  selector: 'app-root',
  imports: [InfiniteCarousel, Button],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular');
}
