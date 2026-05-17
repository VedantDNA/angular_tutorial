import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { FeatureCard } from './components/feature-card/feature-card';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Hero, FeatureCard, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('tutorial_app');
  currentStatus: string = 'No Engine Selected';

  changeEngine(engineName: string) {
    this.currentStatus = 'Now Running On: ' + engineName;
  }
}
