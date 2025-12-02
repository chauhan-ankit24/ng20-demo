import { Component, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
  // inputs: ['parentValue'],
  outputs: ['childValue']
})
export class Child {
  parentValue: string = '';
  childValue = new EventEmitter<string>();

  sendData(value: string) {
    this.childValue.emit(value);
  }
}
