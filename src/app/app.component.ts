import './training';
import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './collection';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 
@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = 'РУМТИБЕТ';

  tag = 'о нашем походе';
  title = 'Исследуйте все горные массивы мира вместе с нами';
  text =
    'Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад. Ричард Макклинток, профессор латыни из колледжа Hampden-Sydney, штат Вирджиния, взял одно из самых странных слов в Lorem Ipsum, "consectetur", и занялся его поисками в классической латинской литературе.';
  buttonLabel = 'Программа тура';

  images = [
    { src: 'assets/img/Rectangle 5.png', alt: 'Горы' },
    { src: 'assets/img/Rectangle 4.png', alt: 'Домик в горах' },
  ];

  offerTag = 'наше предложение';
  offerTitle = 'Лучшие программы для тебя';
  offerText =
    'Его корни уходят в один фрагмент классической латыни 45 года н.э., то есть более двух тысячелетий назад. Ричард МакКлинток, профессор латыни из колледжа.';
  offerButtonLabel = 'Стоимость программ';

  programs = [
    {
      icon: 'assets/img/Group 16.png',
      title: 'Опытный гид',
      desc: 'Маршрут прокладывает гид с 10-летним стажем, знающий все тропы и безопасные места.',
    },
    {
      icon: 'assets/img/Group 17.png',
      title: 'Безопасный поход',
      desc: 'Используем сертифицированное снаряжение и соблюдаем протоколы безопасности на маршруте.',
    },
    {
      icon: 'assets/img/Frame.png',
      title: 'Лояльные цены',
      desc: 'Прозрачное ценообразование без скрытых платежей, скидки при раннем бронировании.',
    },
  ];

  offerImages = [
    { src: 'assets/img/Rectangle 8.png', alt: 'Горное озеро' },
    { src: 'assets/img/Rectangle 9.png', alt: 'Путешественник' },
    { src: 'assets/img/Rectangle 10.png', alt: 'Снежные вершины' },
    { src: 'assets/img/Rectangle 11.png', alt: 'Долина' },
  ];

  searchLocation = '';
  searchDate = '';
  searchParticipants = '';

  // Переменные для заданий 4–6
  isLoading = true;
  showTask4 = true;
  currentDate: Date = new Date();
  clickCount = 0;
  liveText = '';

  constructor() {
    this.saveLastVisitDate();
    this.saveVisitCount();

    console.log('--- ПРОВЕРКА КОЛЛЕКЦИИ ---');

    const stringCollection = new Collection<string>(['Яблоко', 'Банан', 'Апельсин']);
    console.log('Строки (все):', stringCollection.getAll());
    console.log('Строка по индексу 1:', stringCollection.getItem(1));

    stringCollection.replace(1, 'Киви');
    console.log('После замены:', stringCollection.getAll());

    stringCollection.remove(0);
    console.log('После удаления:', stringCollection.getAll());

    const numberCollection = new Collection<number>([10, 20, 30]);
    console.log('Числа (все):', numberCollection.getAll());

    numberCollection.clear();
    console.log('После очистки:', numberCollection.getAll());

    // Имитация загрузки (Задание 8)
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);

    // Таймер для обновления даты (Задание 4)
    setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  toggleTask(): void {
    this.showTask4 = !this.showTask4;
  }

  increment(): void {
    this.clickCount++;
  }

  decrement(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  private isPrimaryColor(color: Color): boolean {
    return Object.values(Color).includes(color);
  }

  private saveLastVisitDate(): void {
    const currentDate = new Date().toISOString();
    localStorage.setItem('lastVisitDate', currentDate);
  }

  private saveVisitCount(): void {
    const currentCount = localStorage.getItem('visitCount');
    const count = currentCount ? parseInt(currentCount, 10) : 0;
    localStorage.setItem('visitCount', (count + 1).toString());
  }
}