import { Component } from '@angular/core';
import { MaterialModule } from '../../module/material.module';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-level1',
  standalone: true,
  imports: [MaterialModule,CommonModule],
  templateUrl: './level1.component.html',
  styleUrl: './level1.component.scss'
})
export class Level1Component {
  constructor(private router:Router){}
  goToLevel2(){
   this.router.navigate(['/dashboard/level2/questions'])
  }
}
