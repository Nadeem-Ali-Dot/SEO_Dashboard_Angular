import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IHero } from '../interface/ihero';
import { ApiResponse } from '../interface/api-response';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root', 
})
export class HereService {
  
  constructor(private http:HttpClient){}
    base_url=environment.apiUrl+"/Hero";

    PostData(obj:FormData){
  return this.http.post<ApiResponse<IHero>>(this.base_url,obj);
    }
    GetData(){
  return this.http.get<ApiResponse<IHero>>(this.base_url);
    }

}
