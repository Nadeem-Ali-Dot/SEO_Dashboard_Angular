import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ISeosetting } from '../interface/iseosetting';
import { ApiResponse } from '../interface/api-response';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class SEOSettingsservice {
  base_url=environment.apiUrl+"/Seo";
  constructor(private http:HttpClient){}

  postDate(obj:ISeosetting){
      return this.http.post(this.base_url,obj)
  }
  getData(){
    return this.http.get<ApiResponse<ISeosetting>>(this.base_url);
  }

}
