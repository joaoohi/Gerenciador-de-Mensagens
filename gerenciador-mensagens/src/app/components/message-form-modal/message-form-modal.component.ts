import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-message-form-modal',
  standalone: true,
  imports: [
    MatDialogModule,   
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule
  ],
  templateUrl: './message-form-modal.component.html',
  styleUrl: './message-form-modal.component.css'
})
export class MessageFormModalComponent {

  chave = '';
  mensagem = '';
  canalCategoria = '';
  status: 'a' | 'i' = 'a';

  constructor(
    private dialogRef: MatDialogRef<MessageFormModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.chave = data.chave;
      this.mensagem = data.mensagem;
      this.canalCategoria = data.canalCategoria;
      this.status = data.status;
    }
  }

  salvar() {
    this.dialogRef.close({
      chave: this.chave,
      mensagem: this.mensagem,
      canalCategoria: this.canalCategoria,
      status: this.status
    });
  }

  cancelar() {
    this.dialogRef.close();
  }
}
