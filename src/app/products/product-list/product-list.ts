import { Component } from '@angular/core';
import { ProductService } from '../product-service';
import { Observable } from 'rxjs';
import { Product } from '../../models/Product';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  products: Product[] = [] 
  
  constructor(private productService: ProductService) {}
  
  ngOnInit(): void {
    console.log('Iniciando Product list')
    this.productService.getProducts().subscribe(
      products => this.products = products
     );
  }

}
