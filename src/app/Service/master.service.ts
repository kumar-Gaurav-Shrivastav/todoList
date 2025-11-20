import { HttpClient } from '@angular/common/http';
import {  Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TodoItem } from '../components/interface/todo.Interface';
import { environment } from 'src/enviornments/Enviornment';

@Injectable({
  providedIn: 'root'
})
export class MasterService {

  public myFirstObservable$: BehaviorSubject<number>  = new BehaviorSubject<number>(10); 
  baseUrl: string = environment.apiBaseUrl;


  constructor(private http: HttpClient) { }

  getJsonUser() {
    return this.http.get(`${this.baseUrl}/todos`);
  }

  postJsonUser(data: TodoItem) {
    return this.http.post<TodoItem>(`${this.baseUrl}/todos`, data);
  }

}
