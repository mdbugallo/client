import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Loan } from './model/loan';
import { HttpClient } from '@angular/common/http';
import { LoanPage } from './model/loanPage';
// import { LOAN_DATA } from './model/mock-loans';


@Injectable({ providedIn: 'root' })
export class LoanService {

  private baseUrl = 'http://localhost:8080/loan';

  constructor(private http: HttpClient) { }

  findPage(search: any): Observable<LoanPage> {
    return this.http.post<LoanPage>(this.baseUrl, search);
  }


  saveLoan(loan: Loan): Observable<void> {
    if (loan.id) {
      return this.http.put<void>(`${this.baseUrl}/${loan.id}`, loan);
    }
    return this.http.put<void>(this.baseUrl, loan);
  }


  deleteLoan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}


