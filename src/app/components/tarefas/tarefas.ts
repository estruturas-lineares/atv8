import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tarefa } from '../../services/tarefa';

@Component({
  selector: 'app-tarefas',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.css',
})
export class Tarefas implements OnInit {
  tarefaForm: FormGroup;
  tarefas: string[] = [];

  private destroyRef = inject(DestroyRef);
  constructor(
    private fb: FormBuilder,
    private tarefaService: Tarefa,
  ) {
    this.tarefaForm = this.fb.group({
      titulo: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.carregarTarefas();
  }

  carregarTarefas(): void {
    this.tarefas = this.tarefaService.getTarefas();

    this.destroyRef.onDestroy(() => {
      console.log('Tarefa destruida.');
    });
  }

  adicionar(): void {
    if (this.tarefaForm.valid) {
      const novoTitulo = this.tarefaForm.get('titulo')?.value;

      this.tarefaService.adicionarTarefa(novoTitulo);

      this.carregarTarefas();
      this.tarefaForm.reset();
    }
  }
}
