import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Projects } from './components/projects/projects';
import { Skills } from './skills/skills';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Hero, Projects, Skills],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('mi-portfolio');
}
