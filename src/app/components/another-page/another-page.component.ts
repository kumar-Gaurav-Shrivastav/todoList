import { Component, OnDestroy, OnInit } from '@angular/core';
import {MasterService} from '../../Service/master.service'
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-another-page',
  templateUrl: './another-page.component.html',
  styleUrls: ['./another-page.component.scss']
})
export class AnotherPageComponent implements OnInit, OnDestroy {

  mySubscription!: Subscription;
  numbernumber!: number;
  constructor (private masterService: MasterService,
    private route: Router
  ) {}

  ngOnInit (): void {
    this.mySubscription = this.masterService.myFirstObservable$.subscribe((res) => {
      console.log("res ki value another page me ",res);
      this.numbernumber = res;
    })
  }

  naviageFunction(): void {
    this.route.navigateByUrl("/");
  }

  ngOnDestroy(): void {
      if (this.mySubscription) {
            this.mySubscription.unsubscribe();
        }

  }

}
