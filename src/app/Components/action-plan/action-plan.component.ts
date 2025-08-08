import { Component } from '@angular/core';
import { MaterialModule } from '../../module/material.module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-action-plan',
  standalone: true,
  imports: [MaterialModule,CommonModule],
  templateUrl: './action-plan.component.html',
  styleUrl: './action-plan.component.scss'
})
export class ActionPlanComponent {

}
