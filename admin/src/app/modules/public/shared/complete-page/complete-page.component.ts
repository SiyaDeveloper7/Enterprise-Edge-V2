import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-complete-page',
  templateUrl: './complete-page.component.html',
  styleUrls: ['./complete-page.component.scss']
})
export class CompletePageComponent implements OnInit {
  constructor(  ) { }

  ngOnInit(): void {  }

  navigate(){
    window.location.href = 'https://ifp.org.za';
  }

}
