import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import{CustomerDto}from '../Dto/CustomerDto';
@Injectable({
  providedIn: 'root',
})
export class Api {
  private baseUrl = 'https://localhost:44368/api'; 
   constructor(private http: HttpClient) { }

 getCustomers(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Customers`);
  }
postCustomers(customer: CustomerDto): Observable<any> {
  return this.http.post(`${this.baseUrl}/Customers`, customer);
}
updateCustomer(id: number, data: any) {
  return this.http.put(`${this.baseUrl}/Customers/${id}`, data);
}

deleteCustomer(id: number) {
  return this.http.delete(`${this.baseUrl}/Customers/${id}`);
}

}
