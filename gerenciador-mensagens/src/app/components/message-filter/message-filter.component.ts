import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-message-filter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './message-filter.component.html',
  styleUrl: './message-filter.component.css'
})
export class MessageFilterComponent {

  filtroChave: string = '';
  filtroCanalCategoria: string = '';

  @Output()
  filtrar = new EventEmitter<{
    chave?: string;
    canalCategoria?: string;
  }>();

  buscar(): void {
    this.filtrar.emit({
      chave: this.filtroChave || undefined,
      canalCategoria: this.filtroCanalCategoria || undefined
    });
  }
}
