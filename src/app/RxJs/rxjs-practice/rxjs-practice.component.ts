import { Component, inject } from '@angular/core';
import { filter, from, interval, map, Observable, of, timer } from 'rxjs';
import { MasterService } from 'src/app/Service/master.service';

@Component({
  selector: 'app-rxjs-practice',
  templateUrl: './rxjs-practice.component.html',
  styleUrls: ['./rxjs-practice.component.scss']
})
export class RxjsPracticeComponent {
  checklist$ = of([1,2,3,4,5,6,7]);
  checklist2$ = from([1,2,3,4,5,6,7]);
  interval$ = interval(1000);
  timer$ = timer(1000);
  result: any;
  data: any[] = [];

  constructor (private masterService: MasterService) {
    // this.checklist2$.subscribe((res) => {
    //   console.log("checklist2 from ", res);
    // })
    // this.checklist2$.pipe(
    //   filter((n)=> n%2 == 0)
    // ).subscribe((res) => {
    //     console.log("checklist of ", res);
    // })

    const intervalSubscription = this.interval$.pipe(
      filter((res) => {
        if(res >= 3) {
          intervalSubscription.unsubscribe()
        }
        return true;
      })
    ).subscribe((timer)=> {
      console.log("timer ki value ", timer);
    })

    // console.log("result phele ", this.result);
    
    // this.masterService.getJsonUser().subscribe((res: any) => {
    //   console.log(res);
    //   this.result = res;
    //   this.mymethod(res);
    // })
    // console.log("reslt baad me ", this.result);

    
  }

  mymethod(res: any) {
    this.data = res.map((result:any)=> {
      return [result.name, result.id];
    })

    console.log("idea guru ji ", this.data);
  }
}
