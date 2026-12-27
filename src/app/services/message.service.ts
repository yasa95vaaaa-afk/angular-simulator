import { Injectable } from '@angular/core';
import { IMessage, MessageType } from '../models/message';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private _messages: IMessage[] = [];

  public get messages(): IMessage[] {
    return this._messages;
  }

  public addMessage(text: string, type: MessageType = MessageType.Info): void {
    const id = crypto.randomUUID();
    const newMessage: IMessage = { id, text, type };

    this._messages.unshift(newMessage);

    setTimeout(() => {
      this.closeMessage(id);
    }, 5000);
  }

  public closeMessage(id: string): void {
    this._messages = this._messages.filter((msg) => msg.id !== id);
  }
}