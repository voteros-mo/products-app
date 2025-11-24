import { Routes } from '@angular/router';
import { ProductList } from './products/product-list/product-list';
import { ProductDetail } from './products/product-detail/product-detail';

export const routes: Routes = [
    {
        path: 'products',
        component: ProductList
    },
    {
        path: 'products/new',
        loadComponent: () => import('./products/product-create/product-create').then(m => m.ProductCreate)
    },
    {
        path: 'products/:id',
        component: ProductDetail
    },
    {
        path: '',
        redirectTo: 'products',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'products'
    }
];
