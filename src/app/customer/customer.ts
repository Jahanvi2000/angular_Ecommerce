import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { Api } from '../services/api';

@Component({
  selector: 'app-customer',
  standalone:true,
  imports: [CommonModule,HttpClientModule],
  templateUrl: './customer.html',
 styleUrls: ['./customer.css'], 
})
export class Customer {
  jobs = signal<any[]>([]);

 constructor(private apiService: Api) { }
   ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs() {
  this.apiService.getCustomers().subscribe({
    next: (data) => {
      this.jobs.set(data);
    },
    error: (err) => console.error('API error:', err)
  });
}

}
