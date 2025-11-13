import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  firstNumber: number = 0;
  secondNumber: number = 0;
  result: number = 0;

  constructor(private http: HttpClient) {}  // upon creation,  inject an instance of HttpClient

  numberButtonPressed(number: number) {
    console.log('Number button pressed:', number);
  }

  operationButtonPressed(operation: string) {
    console.log('Operation button pressed:', operation);
  }

  clearButtonPressed() {
    console.log('Clear button pressed');
  }

  equalsButtonPressed() {
    console.log('Equals button pressed');
  }

  calculate(operation: string) {
    const url = `https://localhost:7117/Calculator/${operation}?num1=${this.firstNumber}&num2=${this.secondNumber}`;
    this.http.get<number>(url).subscribe({
      next: (res) => { this.result = res; },
      error: (err) => { console.error('Error occurred:', err); }
    });
  }
}
