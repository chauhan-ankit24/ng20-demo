import { Component } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  childValue: string = '';
  isMale: boolean = true;

  getData(value: string) {
    this.childValue = value;
  }

  toggleGender(value: boolean) {
    this.isMale = value;
  }
}
