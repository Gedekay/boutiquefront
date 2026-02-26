import { Injectable,signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SearchServices {
  keyword = signal<string>('');

  setKeyword(value: string) {
    this.keyword.set(value);
  }
}
