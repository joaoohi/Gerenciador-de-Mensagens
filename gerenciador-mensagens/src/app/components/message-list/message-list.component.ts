import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

import { MessageService } from '../../services/message.service';
import { MessageFormModalComponent } from '../message-form-modal/message-form-modal.component';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.css'
})
export class MessageListComponent implements OnInit {

  displayedColumns: string[] = ['chave', 'mensagem', 'status', 'acoes'];
  mensagens: any[] = [];

  constructor(
    private dialog: MatDialog,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.carregarMensagens();
  }

  carregarMensagens(): void {
    this.messageService.listar({ canalCategoria: 'WHATSAPP' }).subscribe({
      next: (dados) => {
        this.mensagens = dados;
      },
      error: (erro) => {
        console.error('Erro ao buscar mensagens', erro);
      }
    });
  }

  abrirModalNovaMensagem(): void {
    const dialogRef = this.dialog.open(MessageFormModalComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado) {
        this.messageService.criar(resultado).subscribe({
          next: () => {
            this.carregarMensagens();
          },
          error: (erro) => {
            console.error('Erro ao criar mensagem', erro);
          }
        });
      }
    });
  }

  abrirModalEditarMensagem(mensagem: any): void {
    this.dialog.open(MessageFormModalComponent, {
      width: '500px',
      data: mensagem
    });
  }
}
