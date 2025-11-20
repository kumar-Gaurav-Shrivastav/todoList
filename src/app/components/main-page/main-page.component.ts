import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { interval, Subscription, take } from 'rxjs';
import { MasterService } from 'src/app/Service/master.service';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.scss']
})
export class MainPageComponent implements OnInit, OnDestroy{
  taskValue: string = "";

  userForm = new FormGroup({
    name: new FormControl(''),
    // This nested key is 'address' and contains another FormGroup
    address: new FormGroup({
      street: new FormControl(''),
      zip: new FormControl(''),
    }),
  });

  interval$ = interval(1000)

  taskList: Map<number, string> = new Map<number, string>();
  count: number = 3;
  list: { id: number; task: string }[] = [
    { id: 1, task: 'Apple' },
    { id: 2, task: 'Apple2' },
    { id: 3, task: 'Apple3' },
  ];

  newdata!: number;
  private mySubscription! : Subscription;

  constructor(private masterService: MasterService) {
    
    
  }

  ngOnInit() {
    this.mySubscription = this.masterService.myFirstObservable$.subscribe(res => {
      console.log("res ki value main page me ", res);
      this.newdata = res;
    })

    
  }

  ngOnDestroy(): void {
      if (this.mySubscription) {
            this.mySubscription.unsubscribe();
        }

  }

  


  deletingTheData(key: number) {
    this.list = this.list.filter((task) => task.id !== key);
    console.log('key ki value ', this.userForm.get('name')?.value);
  }

  checking(event: any) {
   

    this.masterService.myFirstObservable$.next(this.newdata + 10);
    console.log('-------------', event.target.value);
    if (event.target.value === 'chicha') {
      event.target.value = 'gaurav';
    }
  }

  onSubmit() {
    console.log('sumbit pe click');
  }

  onTaskComplete(event: string) {
    this.taskValue = event;
    console.log(this.taskValue);
  }

  

  // AddTask() {
  //   this.count = this.count++;
  //   console.log("count ki value ", this.count);
  //   this.list = [...this.list, {id: this.count, task:}]
  // }
}

