import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Passenger } from '../model/passenger';
import { PassengerService } from '../services/passenger.service';
import { SnackbarService } from 'src/app/shared/snackbar.service';


@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {
  @Input() passArr : Passenger[] = [];
  @ViewChild('name')  name !: ElementRef<HTMLInputElement>;
  editIndex : number = -1;
  isInEditMode : boolean = false;
  constructor(
    private _passService : PassengerService,
    private _notification : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onEdit(index :number){
    this.isInEditMode = true;
    this.editIndex = index;
  }

  onUpdate(pass : Passenger){
    const updatedObj : Passenger = {
      ...pass,
      fullname :  this.name.nativeElement.value
    }
    this._passService.updatePassenger(updatedObj);
    this.isInEditMode = false;
    this.editIndex = -1;
    this._notification.successMessage(`Passenger with id : ${pass.fullname} is updated successfully...`);
  }

  onRemove(id : number){
    const matConfirm = confirm(`Are you sure yuo want to delete?`);
    if(matConfirm){
      this._passService.removePassenger(id);
      this._notification.successMessage(`Passenger with id ${id} is removed successfully...`);
    }
  }
}
