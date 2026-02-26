import { Injectable } from '@angular/core';
import { ProductModels } from '../models/product-models';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products!:ProductModels[]

  constructor(private http: HttpClient){
    
  }
  getAll():Observable<ProductModels[]>{
    return this.http.get<ProductModels[]>("https://fakestoreapi.com/products")
  }
  
}
  