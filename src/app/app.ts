import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tarefas } from './components/tarefas/tarefas';

@Component({
  selector: 'app-root',
  imports: [Tarefas],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('atv8');
}
