import { Component, inject, Input } from '@angular/core';
import { NgxUiLoaderModule, NgxUiLoaderService } from 'ngx-ui-loader';
@Component({
  selector: 'app-loader-component',
  standalone: true,
  imports: [NgxUiLoaderModule],
  templateUrl: './loader-component.component.html',
  styleUrl: './loader-component.component.scss'
})
export class LoaderComponentComponent {
  
  loaderId = 'business-loader';
  loadingMessage = 'Loading...';

  private ngxLoader = inject(NgxUiLoaderService);

  ngOnInit(): void {
    this.ngxLoader.startLoader(this.loaderId); // Auto start on render
  }


}
