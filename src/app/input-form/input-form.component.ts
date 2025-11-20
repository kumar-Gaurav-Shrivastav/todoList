import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { MasterService } from '../Service/master.service';
import { BehaviorSubject } from 'rxjs';
import { TodoItem } from '../components/interface/todo.Interface';

@Component({
  selector: 'app-input-form',
  templateUrl: './input-form.component.html',
  styleUrls: ['./input-form.component.scss']
})
export class InputFormComponent implements OnInit {

  myFirstObservable$: BehaviorSubject<number>  = new BehaviorSubject<number>(10); 
  @Output() taskValuesend: EventEmitter<string> = new EventEmitter();
  taskValue:string = "gaurav"
  id: number = 0;

  constructor(private masterService: MasterService) {

  }

  ngOnInit() {
    
  }

  onSubmit2() {
    const data: TodoItem = {
      id: ++this.id,
      task: this.taskValue,
      completed: false
    };
    this.masterService.postJsonUser(data).subscribe();
    this.taskValuesend.emit(this.taskValue);
    console.log('sumbit pe click', this.taskValue);
  }

  onSubmit3() {
    this.taskValuesend.emit(this.taskValue);
    console.log('sumbit pe click 3', this.taskValue);
  }
}
