import { Component, inject } from '@angular/core';
import { MessageComponent } from '../../components/message/message.component';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [MessageComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  messageService = inject(MessageService);

  testNotification() {
    this.messageService.showSuccess('Уведомление успешно работает!');
  }
}
