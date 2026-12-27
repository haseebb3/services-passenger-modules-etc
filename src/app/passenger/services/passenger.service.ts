import { Injectable } from '@angular/core';
import { Passenger } from '../model/passenger';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
  passArr : Passenger[]= [
    {
      id: 1,
      fullname: 'fungusuk wangdu',
      checkedIn: true,
      checkInDate: 14890742000000,
      children: null
    },
    {
      id: 2,
      fullname: 'Raju Rastogi',
      checkedIn: false,
      checkInDate: null,
      children: [
        {
          name: 'preRaju Nitration',
          age: 10
        },
        {
          name: 'postRajuLization',
          age: 10
        }
      ]
    },
    {
      id: 3,
      fullname: 'Farhan Khan',
      checkedIn: true,
      checkInDate: 14890742000000,
      children: [
        {
          name: 'FarhanNitrate',
          age: 7
        }
      ]
    },
    {
      id: 4,
      fullname: 'Stephen',
      checkedIn: true,
      checkInDate: 1490742000000,
      children: null
    },
    {
      id: 5,
      fullname: 'Rose',
      checkedIn: false,
      checkInDate: null,
      children: [
        { name: 'Ted', age: 12 },
        { name: 'Chloe', age: 7 }
      ]
    },
    {
      id: 6,
      fullname: 'James',
      checkedIn: true,
      checkInDate: 1491606000000,
      children: null
    },
    {
      id: 7,
      fullname: 'Louise',
      checkedIn: true,
      checkInDate: 1488412800000,
      children: [{ name: 'Jessica', age: 1 }]
    },
    {
      id: 8,
      fullname: 'Tina',
      checkedIn: false,
      checkInDate: null,
      children: null
    }
  ]

  passengerChanged$ = new Subject<void>();

  constructor() { }

  fetchPassengers() : Passenger[]{
    return this.passArr
  }

  updatePassenger(updatedObj : Passenger){
    const updateIndex : number  = this.passArr.findIndex(pass => pass.id === updatedObj.id);
    console.log(updateIndex);
    this.passArr[updateIndex] = updatedObj;
    console.log(this.passArr);       
  }

  removePassenger(id : number){
    const deleteIndex : number = this.passArr.findIndex( pass => pass.id === id);
    this.passArr.splice(deleteIndex,1);
    this.passengerChanged$.next();
  }


}
