import { Component, signal } from '@angular/core';
import { InfiniteCarousel } from './components/infinite-carousel/infinite-carousel';
import { Button } from './components/button/button';
import { Card } from './components/card/card';

@Component({
  selector: 'app-root',
  imports: [InfiniteCarousel, Button, Card],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular');
}
