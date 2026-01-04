import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private baseUrl = 'https://localhost:44368/api'; 
   constructor(private http: HttpClient) { }

 getCustomers(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Customers`);
  }

}
