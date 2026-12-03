import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  adminURL:string = "http://localhost:3000/admins"

  constructor(private httpClient:HttpClient) { }
  //req 1
  getAlladmins() {
    return this.httpClient.get(this.adminURL);
  }
  //req 2


  getadminById(id: number) {
    return this.httpClient.get(this.adminURL + "/" + id);
  }
  //req 3
  deleteadminById(id: number) {
    return this.httpClient.delete(this.adminURL + "/" + id);

  }
  //req 4
  addadmin(admin: any) {
    return this.httpClient.post(this.adminURL, admin);
  }
  //req 5:
  editadmin(newadmin: any) {
    return this.httpClient.put(this.adminURL, newadmin);
  }

}
