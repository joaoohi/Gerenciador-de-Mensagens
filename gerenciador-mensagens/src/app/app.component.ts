import { Component } from '@angular/core';
import { MessageListComponent } from './components/message-list/message-list.component';
import { MessageFilterComponent } from './components/message-filter/message-filter.component';

@Component({
  selector: 'app-root',
  imports: [
    MessageFilterComponent,
    MessageListComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {}
