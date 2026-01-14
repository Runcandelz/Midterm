import { AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval, Observable } from 'rxjs';
import {map} from 'rxjs';


@Component({
  selector: 'app-pipes-demo',
  imports: [DatePipe, UpperCasePipe, LowerCasePipe, CurrencyPipe, SlicePipe, DecimalPipe, AsyncPipe, PercentPipe, TitleCasePipe, JsonPipe

  ],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  presentDate = new Date();
  price = 20000;
  time$ = interval(1000)
  .pipe(map(val => new Date()));
  Fruits = ["Apple","Orange", "Grapes","Mango", "Kiwi", "Pomegranate"];
  decimalNum1 : number = 8.7589623;
  decimalNum2 : number = 5.43;
  student = {
    name: 'Jainell I. Delos Reyes',
    age: 21,
    course: '6AWEB'
  };
  myPercent = 0.75;
  myText = 'this is one of my own example pipe!';

}
