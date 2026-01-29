import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

import { MessageFormModalComponent } from '../message-form-modal/message-form-modal.component';


@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.css'
})
export class MessageListComponent {

  displayedColumns: string[] = ['chave', 'mensagem', 'status', 'acoes'];

  mensagens = [
    { chave: 'chave-teste-1', mensagem: 'Mensagem de teste', status: 'a', canalCategoria: 'WHATSAPP' },
    { chave: 'chave-teste-2', mensagem: 'Mensagem de teste', status: 'i', canalCategoria: 'WHATSAPP' },
    { chave: 'chave-teste-3', mensagem: 'Mensagem de teste', status: 'a', canalCategoria: 'WHATSAPP' }
  ];

  constructor(private dialog: MatDialog) {}

  abrirModalNovaMensagem() {
    this.dialog.open(MessageFormModalComponent, {
      width: '500px'
    });
  }

  abrirModalEditarMensagem(mensagem: any) {
    this.dialog.open(MessageFormModalComponent, {
      width: '500px',
      data: mensagem
    });
  }
}

