import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Conversacion {
  id: number;
  activo: boolean;
  creadaEn: string;
}

@Injectable({
  providedIn: 'root'
})
export class ConversacionService {

  private readonly url = 'http://localhost:8081/api/conversaciones';

  constructor(private http: HttpClient) {}

  obtenerMisConversaciones(): Observable<Conversacion[]> {
    return this.http.get<Conversacion[]>(this.url);
  }
}
