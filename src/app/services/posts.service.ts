import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  private apiUrl = 'https://blog-application-pearl-eta.vercel.app';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
  const token = localStorage.getItem('token');

  if (token) {
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }
  return new HttpHeaders();
}

 getAllPosts(): Observable<any> {
  const token = localStorage.getItem('token');
  if (token) {
    return this.http.get(`${this.apiUrl}/posts`, {
      headers: this.getHeaders()
    });
  }
  return this.http.get(`${this.apiUrl}/posts`);
}

  createPost(data: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/posts`, data, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('token')}`
      })
    });
  }

  updatePost(id: string, data: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/posts/${id}`, data, {
      headers: this.getHeaders()
    });
  }

  deletePost(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/posts/${id}`, {
      headers: this.getHeaders()
    });
  }
  getPostById(id: string): Observable<any> {
  return this.http.get(`${this.apiUrl}/posts/${id}`, {
    headers: this.getHeaders()
  });
}
updatePostWithImages(id: string, data: FormData): Observable<any> {
  return this.http.patch(`${this.apiUrl}/posts/${id}`, data, {
    headers: new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token')}`
    })
  });
}
}
