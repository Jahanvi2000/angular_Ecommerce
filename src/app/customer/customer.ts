import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { Api } from '../services/api';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import{CustomerDto}from'../Dto/CustomerDto';
import { Console } from 'console';
import { required } from '@angular/forms/signals';
@Component({
  selector: 'app-customer',
  standalone:true,
  imports: [CommonModule,HttpClientModule,ReactiveFormsModule],
  templateUrl: './customer.html',
 styleUrls: ['./customer.css'], 
})
export class Customer implements OnInit { 
  jobs = signal<any[]>([]);
isCreateMode = false; // default: list view
isEditMode = false;
selectedId: number | null = null;
jobData = new FormGroup({
  Name: new FormControl('', [
    Validators.required,
    Validators.minLength(3)
  ]),
    Email: new FormControl('', [
    Validators.required,
    Validators.email
  ]),
City:new FormControl('', [
    Validators.required,
    Validators.minLength(3)
  ]),
Address:new FormControl(''),
Number: new FormControl('', [
  Validators.required,
  Validators.pattern('^[0-9]{10}$')
])

})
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

backToList() {
  this.isCreateMode = false;
  this.jobData.reset();
}
onsubmit() {
  if (this.jobData.invalid) {
    this.jobData.markAllAsTouched();
    return;
  }

 const payload: CustomerDto = {
  id: 0, // dummy, backend ignores
  name: this.jobData.value.Name!,
  email: this.jobData.value.Email!,
  city: this.jobData.value.City!,
  address: this.jobData.value.Address!,
  number: this.jobData.value.Number!
};


  // 🔵 EDIT
  if (this.isEditMode && this.selectedId) {
    this.apiService.updateCustomer(this.selectedId, payload).subscribe({
      next: () => {
        this.afterSave();
      },
      error: err => console.error(err)
    });
  }
  // 🟢 CREATE
  else {
    this.apiService.postCustomers(payload).subscribe({
      next: () => {
        this.afterSave();
      },
      error: err => console.error(err)
    });
  }
}
afterSave() {
  this.loadJobs();
  this.jobData.reset();
  this.isCreateMode = false;
  this.isEditMode = false;
  this.selectedId = null;
}

deleteCustomer(id: number) {
  if (!confirm('Are you sure you want to delete this customer?')) {
    return;
  }

  this.apiService.deleteCustomer(id).subscribe({
    next: () => {
      this.loadJobs();
    },
    error: err => console.error(err)
  });
}

editCustomer(job: any) {
  this.isCreateMode = true;
  this.isEditMode = true;
  this.selectedId = job.id;

  this.jobData.patchValue({
    Name: job.name,
    Email: job.email,
    City: job.city,
    Address: job.address,
    Number: job.number
  });
}
openCreate() {
  this.isCreateMode = true;
  this.isEditMode = false;
  this.selectedId = null;
  this.jobData.reset();
}
onCancel() {
  this.jobData.reset();
}
}
