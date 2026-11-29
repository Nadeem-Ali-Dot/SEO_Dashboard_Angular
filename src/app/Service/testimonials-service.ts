import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '../interface/api-response';
import { ITestimonials } from '../interface/itestimonials';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class TestimonialsService {
  constructor(private http:HttpClient){}
  base_url=environment.apiUrl+'/Testimonials';
  PostTestimonials(obj:FormData){
    return this.http.post<ApiResponse<ITestimonials>>(this.base_url,obj);
  }
   GetTestimonials(){
    return this.http.get<ApiResponse<ITestimonials>>(this.base_url);
  }
  
   DeleteTestimonials(id:number){
    return this.http.delete<ApiResponse<ITestimonials>>(this.base_url+'/'+id);
  }
}
