export enum MessageType {
  Success = 'success',
  Error = 'error',
  Warning = 'warning',
  Info = 'info'
}

export interface IMessage {
  id: string;
  text: string;
  type: MessageType;
}

export interface IPopularDirection {
  id: number;
  title: string;
  subtitle: string;
  price: string;
  rating: string;
  imageUrl: string;
}

export interface IBlogPost {
  id: number;
  title: string;
  description: string;
  date: string;
  imageUrl: string;
}