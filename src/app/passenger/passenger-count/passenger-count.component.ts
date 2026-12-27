import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Passenger } from '../model/passenger';

@Component({
  selector: 'app-passenger-count',
  templateUrl: './passenger-count.component.html',
  styleUrls: ['./passenger-count.component.scss']
})
export class PassengerCountComponent implements OnInit, OnChanges {
  @Input() checkedInArr !: number;
  @Input() passArr !: number;

  udpatePassengerCount :number = 0;
  updateCheckedInArrCount : number = 0;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
   
    if(changes['passArr']){
      this.udpatePassengerCount = changes['passArr'].currentValue ?? 0;
    }

   if(changes['checkedInArr']) {
      this.updateCheckedInArrCount = changes['checkedInArr'].currentValue ?? 0;
    }
        
  }

}
