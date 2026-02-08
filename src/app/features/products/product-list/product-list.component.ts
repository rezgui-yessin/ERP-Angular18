import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MATERIAL_MODULES } from '../../../shared/material-imports';
import { DataService } from '../../../core/services/data.service';
import { Product } from '../../../core/models/models';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [CommonModule, ...MATERIAL_MODULES],
    template: `
        <div class="p-20">
            <h1>Products</h1>
            <table mat-table [dataSource]="products" class="mat-elevation-z8 w-100">
                <ng-container matColumnDef="name">
                    <th mat-header-cell *matHeaderCellDef> Name </th>
                    <td mat-cell *matCellDef="let element"> {{element.name}} </td>
                </ng-container>
                <ng-container matColumnDef="category">
                    <th mat-header-cell *matHeaderCellDef> Category </th>
                    <td mat-cell *matCellDef="let element"> {{element.category}} </td>
                </ng-container>
                <ng-container matColumnDef="price">
                    <th mat-header-cell *matHeaderCellDef> Price </th>
                    <td mat-cell *matCellDef="let element"> \${{element.price}} </td>
                </ng-container>
                <ng-container matColumnDef="stock">
                    <th mat-header-cell *matHeaderCellDef> Stock </th>
                    <td mat-cell *matCellDef="let element"> {{element.stock}} </td>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>
        </div>
    `,
    styles: ['.p-20 { padding: 20px; } .w-100 { width: 100%; }']
})
export class ProductListComponent {
    displayedColumns = ['name', 'category', 'price', 'stock'];
    products: Product[] = [];
    constructor(private dataService: DataService) {
        this.dataService.getProducts().subscribe(p => this.products = p);
    }
}
