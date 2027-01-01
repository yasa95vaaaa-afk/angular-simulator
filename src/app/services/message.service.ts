import { Injectable } from '@angular/core';

export type MessageType = 'warn' | 'error' | 'success' | 'info';

export interface MessageItem {
  text: string;
  type: MessageType;
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  messages: MessageItem[] = [];

  private addMessage(text: string, type: MessageType) {
    const msg: MessageItem = { text, type };
    this.messages.push(msg);

    setTimeout(() => {
      this.messages = this.messages.filter(m => m !== msg);
    }, 3000);
  }

  showWarn(text: string) {
    this.addMessage(text, 'warn');
  }

  showError(text: string) {
    this.addMessage(text, 'error');
  }

  showSuccess(text: string) {
    this.addMessage(text, 'success');
  }

  showInfo(text: string) {
    this.addMessage(text, 'info');
  }
}
