import { Component, OnInit } from '@angular/core';
import { IonSpinner } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  templateUrl: './loading-spinner.component.html',
  styleUrls: ['./loading-spinner.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonSpinner
  ]
})
export class LoadingSpinnerComponent implements OnInit {
  constructor() { }

  ngOnInit() {}
}