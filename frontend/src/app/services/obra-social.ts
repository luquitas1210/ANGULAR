import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ObraSocial } from '../models/obra-social.model';

@Injectable({
  providedIn: 'root'
})
export class ObraSocialService {


  private apiUrl = 'http://localhost:5000/api/ObraSocial'; 

  constructor(private http: HttpClient) { }

  getObrasSociales(): Observable<ObraSocial[]> {
    return this.http.get<ObraSocial[]>(this.apiUrl);
  }
}