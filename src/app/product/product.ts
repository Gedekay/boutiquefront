import { Component, Input } from '@angular/core';
import { ProductModels } from '../models/product-models';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() product!:ProductModels
 /* fruits:string[] = ["mangue", "avocats", "papaye"]
  numero:number[] = [12, 54, 33]
  objet:any[] = [12, "4"] */

  
  
}
