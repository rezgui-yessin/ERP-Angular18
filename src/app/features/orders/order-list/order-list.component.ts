import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MATERIAL_MODULES } from '../../../shared/material-imports';
import { DataService } from '../../../core/services/data.service';
import { Order } from '../../../core/models/models';

@Component({
    selector: 'app-order-list',
    standalone: true,
    imports: [CommonModule, ...MATERIAL_MODULES],
    template: `
        <div class="p-20">
            <h1>Orders</h1>
            <table mat-table [dataSource]="orders" class="mat-elevation-z8 w-100">
                <ng-container matColumnDef="id">
                    <th mat-header-cell *matHeaderCellDef> ID </th>
                    <td mat-cell *matCellDef="let element"> {{element.id}} </td>
                </ng-container>
                <ng-container matColumnDef="customer">
                    <th mat-header-cell *matHeaderCellDef> Customer </th>
                    <td mat-cell *matCellDef="let element"> {{element.customer}} </td>
                </ng-container>
                <ng-container matColumnDef="total">
                    <th mat-header-cell *matHeaderCellDef> Total </th>
                    <td mat-cell *matCellDef="let element"> \${{element.total}} </td>
                </ng-container>
                <ng-container matColumnDef="status">
                    <th mat-header-cell *matHeaderCellDef> Status </th>
                    <td mat-cell *matCellDef="let element"> {{element.status}} </td>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>
        </div>
    `,
    styles: ['.p-20 { padding: 20px; } .w-100 { width: 100%; }']
})
export class OrderListComponent {
    displayedColumns = ['id', 'customer', 'total', 'status'];
    orders: Order[] = [];
    constructor(private dataService: DataService) {
        this.dataService.getOrders().subscribe(o => this.orders = o);
    }
}
