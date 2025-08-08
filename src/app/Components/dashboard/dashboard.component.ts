import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { MaterialModule } from '../../module/material.module';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MaterialModule, RouterOutlet,RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  constructor(private router:Router){}
   selectedoption=''
  ngOnInit(){
   this.selectedoption='Dashboard'
   this.router.navigate(['/dashboard/level1'])
  }
 
    dropdownOpen: any = false;
  selectoption(option:any){
    this.selectedoption=option
    if(this.selectedoption=='Action Plan'){
      this.router.navigate(['/dashboard/action-plan'])
    }
    if(this.selectedoption=='Dashboard'){
      this.router.navigate(['/dashboard/level1'])
    }
    if(this.selectedoption=='Settings'){
        this.router.navigate(['/dashboard/settings'])
    }
  }
    toggleDropdown(event: Event) {
    event.stopPropagation();
    this.dropdownOpen = !this.dropdownOpen;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as Node;

    // Profile dropdown
    const profileContainer = document.querySelector('.profile-container');
    const dropdown = document.querySelector('.dropdown');

    if (
      this.dropdownOpen &&
      profileContainer &&
      !profileContainer.contains(target) &&
      dropdown &&
      !dropdown.contains(target)
    ) {
      this.dropdownOpen = false;
    }

  }
    logout() {
 
    localStorage.clear();
    sessionStorage.clear();

    this.router.navigate(['/login']);
    return;
  }
}
