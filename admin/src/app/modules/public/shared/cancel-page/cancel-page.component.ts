import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-cancel-page',
  templateUrl: './cancel-page.component.html',
  styleUrls: ['./cancel-page.component.scss']
})
export class CancelPageComponent implements OnInit {

  constructor() {   }

  ngOnInit(): void { }

  navigate(){
    window.location.href = 'https://effonline.org';
  }
}
