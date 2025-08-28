import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { Category } from '../../model/Category';
import { ApiResponse } from '../../model/ApiResponse';

@Injectable({
  providedIn: 'root'
})
export class Categoryservice {

  constructor(private httpClient: HttpClient){
  }
  getCategories(): Observable<Category[]> {
    return this.httpClient.get<ApiResponse<Category[]>>("http://localhost:8080/api/v1/category").pipe(
      map((resp) => {
        if(resp.error){
          throw {
            statusCode: resp.error.statusCode,
            message: resp.error.message
          }
        }
        return resp.response ?? []
      }),
      catchError((err) => {
        return throwError(() => err)
      })
    )
  }

  createCategory(category: Category): Observable<Category>{
    return this.httpClient.post<ApiResponse<Category>>("http://localhost:8080/api/v1/category", 
      category).pipe(
        map((resp) =>{
          if(resp.error){
            throw {
              statusCode: resp.error.statusCode,
              message: resp.error.message
            }
          }
          return resp.response ?? null
        }),
        catchError((err) => {
          return throwError(() => err)
        })
      )
  }


  updateCategory(category: Category): Observable<Category>{
    return this.httpClient.put<ApiResponse<Category>>("http://localhost:8080/api/v1/category/"
      +category.id, category).pipe(
        map((resp) =>{
          if(resp.error){
            throw {
              statusCode: resp.error.statusCode,
              message: resp.error.message
            }
          }
          return resp.response ?? null
        }),
        catchError((err) => {
          return throwError(() => err)
        })
      )
  }

  getCategoryById(id: number): Observable<Category>{
    return this.httpClient.get<ApiResponse<Category>>("http://localhost:8080/api/v1/category/"
      +id).pipe(
        map((resp) =>{
          if(resp.error){
            throw {
              statusCode: resp.error.statusCode,
              message: resp.error.message
            }
          }
          return resp.response ?? null
        }),
        catchError((err) => {
          return throwError(() => err)
        })
      )
  }

  
}
