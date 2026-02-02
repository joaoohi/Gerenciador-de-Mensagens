import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MessageService } from '../../services/message.service';
import { MessageFormModalComponent } from '../message-form-modal/message-form-modal.component';
import { MessageFilterComponent } from '../message-filter/message-filter.component';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MessageFilterComponent
  ],
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.css'
})
export class MessageListComponent implements OnInit {

  displayedColumns: string[] = ['chave', 
    'mensagem',
    'canalCategoria',
     'status',
      'acoes'];
  mensagens: any[] = [];

  constructor(
    private dialog: MatDialog,
    private messageService: MessageService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.carregarMensagens();
  }

  carregarMensagens(): void {
  this.messageService.listar().subscribe({
    next: dados => this.mensagens = dados,
    error: erro => console.error('Erro ao buscar mensagens', erro)
  });
}
  buscar(filtros: { chave?: string; canalCategoria?: string }): void {
    this.messageService.buscar(filtros).subscribe({
      next: dados => this.mensagens = dados,
      error: erro => console.error('Erro ao filtrar mensagens', erro)
    });
  }

  abrirModalNovaMensagem(): void {
    const dialogRef = this.dialog.open(MessageFormModalComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.messageService.criar(result).subscribe({
          next: () => this.carregarMensagens(),
          error: err => console.error('Erro ao criar mensagem', err)
        });
      }
    });
  }

  abrirModalEditarMensagem(mensagem: any): void {
    const dialogRef = this.dialog.open(MessageFormModalComponent, {
      width: '500px',
      data: mensagem
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.messageService.atualizar(mensagem.chave, result).subscribe({
          next: () => this.carregarMensagens(),
          error: err => console.error('Erro ao editar mensagem', err)
        });
      }
    });
  }

  excluirMensagem(mensagem: any): void {
    const snack = this.snackBar.open(
      `Excluir a chave "${mensagem.chave}"?`,
      'Excluir',
      { duration: 5000 }
    );

    snack.onAction().subscribe(() => {
      this.messageService.inativar(mensagem.chave).subscribe({
        next: () => {
          this.snackBar.open('Chave excluída com sucesso', 'OK', {
            duration: 3000
          });
          this.carregarMensagens();
        },
        error: () => {
          this.snackBar.open('Erro ao excluir a chave', 'Fechar', {
            duration: 3000
          });
        }
      });
    });
  }
}
