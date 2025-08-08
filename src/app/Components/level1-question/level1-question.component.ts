import { Component } from '@angular/core';
import { MaterialModule } from '../../module/material.module';
import { CommonModule, Location } from '@angular/common';

@Component({
  selector: 'app-level1-question',
  standalone: true, 
  imports: [MaterialModule,CommonModule],
  templateUrl: './level1-question.component.html',
  styleUrl: './level1-question.component.scss'
})
export class Level1QuestionComponent {
constructor(private location:Location){

}
back(){
  this.location.back()
}
}
