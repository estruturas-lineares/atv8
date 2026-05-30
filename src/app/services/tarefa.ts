import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Tarefa {
  private tarefas: string[] = [];

  getTarefas(): string[] {
    return this.tarefas;
  }

  adicionarTarefa(titulo: string): void {
    if (titulo && titulo.trim() !== '') {
      this.tarefas.push(titulo);
    }
  }
}
