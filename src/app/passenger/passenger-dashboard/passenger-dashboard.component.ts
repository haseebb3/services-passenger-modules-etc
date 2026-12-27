import { Component, OnInit } from '@angular/core';
import { Passenger } from '../model/passenger';
import { PassengerService } from '../services/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
  passArr !: Passenger[];
  checkedInArr !: number;
  passArrCount !: number;

  constructor(
    private _passenger: PassengerService
  ) { }

  ngOnInit(): void {
    this.fetchPassenger();
    this.getCheckEdInPassengers();
    this.getTotalPass();

    this._passenger.passengerChanged$.subscribe(() => {
      this.fetchPassenger();
      this.updateCounts();
    })
  }

  fetchPassenger() {
    this.passArr = this._passenger.fetchPassengers();
  }

  getCheckEdInPassengers() {
    this.checkedInArr = this.passArr.filter(pass => pass.checkedIn).length;
  }

  getTotalPass() {
    this.passArrCount = this.passArr.length
  }

  updateCounts(): void {
    this.getCheckEdInPassengers();
    this.getTotalPass();
  }

}
