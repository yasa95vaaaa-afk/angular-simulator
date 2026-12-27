import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from './services/message.service';
import { LocalStorageService } from './services/local-storage.service';
import { IBlogPost, IPopularDirection, MessageType } from './models/message';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  public readonly MessageType = MessageType;

  public readonly popularDirections: IPopularDirection[] = [
    {
      id: 1,
      title: 'Озеро возле гор',
      subtitle: 'романтическое приключение',
      price: '480 $',
      rating: '4.9',
      imageUrl: '/images/popular_tour.png'
    },
    {
      id: 2,
      title: 'Ночь в горах',
      subtitle: 'в компании друзей',
      price: '500 $',
      rating: '4.5',
      imageUrl: '/images/popular_tour (1).png'
    },
    {
      id: 3,
      title: 'Растяжка в горах',
      subtitle: 'для тех, кто заботится о себе',
      price: '230 $',
      rating: '5.0',
      imageUrl: '/images/popular_tour (2).png'
    }
  ];

  public readonly blogPosts: IBlogPost[] = [
    {
      id: 1,
      title: 'Красивая Италия, какая она в реальности?',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023',
      imageUrl: '/images/Rectangle 19.png'
    },
    {
      id: 2,
      title: 'Долой сомнения! Весь мир открыт для вас!',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации... независимые способы реализации соответствующих...',
      date: '01/04/2023',
      imageUrl: '/images/Rectangle 19 (1).png'
    },
    {
      id: 3,
      title: 'Как подготовиться к путешествию в одиночку?',
      description: 'Для современного мира базовый вектор развития предполагает.',
      date: '01/04/2023',
      imageUrl: '/images/Rectangle 19 (2).png'
    },
    {
      id: 4,
      title: 'Индия ... летим?',
      description: 'Для современного мира базовый.',
      date: '01/04/2023',
      imageUrl: '/images/Rectangle 19 (3).png'
    }
  ];

  constructor(
    public readonly messageService: MessageService,
    private readonly storageService: LocalStorageService
  ) {}

  public ngOnInit(): void {
    this.storageService.setItem<string>('lastVisit', new Date().toISOString());
    const savedVisit = this.storageService.getItem<string>('lastVisit');
    console.log('Последний визит:', savedVisit);
  }

  public onSelectDirection(title: string): void {
    this.messageService.addMessage('Выбрано направление: ' + title, MessageType.Info);
  }

  public onReadPost(postTitle: string): void {
    this.messageService.addMessage('Открыта статья: ' + postTitle, MessageType.Info);
  }

  public onLoadMore(): void {
    this.messageService.addMessage('Загружаются другие материалы блога...', MessageType.Success);
  }

  public showSuccess(): void {
    this.messageService.addMessage('Данные успешно сохранены!', MessageType.Success);
  }

  public showError(): void {
    this.messageService.addMessage('Произошла ошибка при загрузке.', MessageType.Error);
  }

  public showWarning(): void {
    this.messageService.addMessage('Проверьте правильность введенных данных.', MessageType.Warning);
  }

  public showInfo(): void {
    this.messageService.addMessage('Новое уведомление в системе.', MessageType.Info);
  }
}