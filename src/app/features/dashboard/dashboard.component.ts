import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions, ChartType } from 'chart.js';
import { MATERIAL_MODULES } from '../../shared/material-imports';
import { DataService } from '../../core/services/data.service';
import { Order } from '../../core/models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, ...MATERIAL_MODULES],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats: any = { employees: 0, products: 0, orders: 0, revenue: 0 };
  recentOrders: Order[] = [];
  
  // Bar Chart - Monthly Performance
  public barChartLegend = true;
  public barChartPlugins = [];
  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul' ],
    datasets: [
      { data: [65, 59, 80, 81, 56, 55, 40], label: 'Sales' },
      { data: [28, 48, 40, 19, 86, 27, 90], label: 'Revenue (k)' }
    ]
  };
  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
  };

  // Pie Chart - Order Status
  public pieChartOptions: ChartOptions<'pie'> = {
    responsive: false,
  };
  public pieChartLabels = [ 'Pending', 'Shipped', 'Delivered' ];
  public pieChartDatasets = [ {
    data: [ 300, 500, 100 ]
  } ];
  public pieChartLegend = true;
  public pieChartPlugins = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getStats().subscribe(stats => {
      this.stats = stats;
    });
    
    this.dataService.getOrders().subscribe(orders => {
      this.recentOrders = orders.slice(0, 5); // Just take recent 5
    });
  }
}
