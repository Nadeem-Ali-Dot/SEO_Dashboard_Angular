import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '../interface/api-response';
import { IAboutSection } from '../interface/iabout-section';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class AboutSection {
  base_url=environment.apiUrl +"/About";
  constructor(private http:HttpClient){}

  postData(obj:FormData){
    console.log(this.base_url)
      return this.http.post<ApiResponse<IAboutSection>>(this.base_url,obj)
  }
  getData(){
    return this.http.get<ApiResponse<IAboutSection>>(this.base_url);
  }
}
