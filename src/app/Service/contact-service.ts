import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IContact } from '../interface/icontact';
import { ApiResponse } from '../interface/api-response';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor(private http:HttpClient){}
   base_url=environment.apiUrl +"/contact";
  postData(obj:IContact){
   return this.http.post<ApiResponse<IContact>>(this.base_url,obj);
  }
  GetData(){
   return this.http.get<ApiResponse<IContact>>(this.base_url);
  }
}
