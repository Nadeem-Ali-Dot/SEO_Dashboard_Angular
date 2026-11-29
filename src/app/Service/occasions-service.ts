import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '../interface/api-response';
import { Ioccasions } from '../interface/ioccasions';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class OccasionsService {
  constructor(private http:HttpClient){}
 BaseUrl=environment.apiUrl+'/Occasions';
  PostData(formData:FormData){
   return this.http.post<ApiResponse<Ioccasions>>(this.BaseUrl,formData);
  }
   GetData(){
   return this.http.get<ApiResponse<Ioccasions>>(this.BaseUrl);
  }
   deleteData(id:number){
   return this.http.delete<ApiResponse<Ioccasions>>(this.BaseUrl+'/'+id);
  }
}
