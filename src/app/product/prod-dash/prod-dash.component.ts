import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prod-dash',
  templateUrl: './prod-dash.component.html',
  styleUrls: ['./prod-dash.component.scss']
})
export class ProdDashComponent implements OnInit {

  constructor(private _routr:Router) { }

  ngOnInit(): void {
   
  }

}
