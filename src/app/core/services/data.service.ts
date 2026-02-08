import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Employee, Order, Product } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // MOCK DATA
  private employees: Employee[] = [
    { id: 1, name: 'John Doe', position: 'Developer', department: 'IT', email: 'john@erp.com', joinDate: new Date('2023-01-15'), status: 'Active' },
    { id: 2, name: 'Jane Smith', position: 'Designer', department: 'Marketing', email: 'jane@erp.com', joinDate: new Date('2023-03-10'), status: 'Active' },
    { id: 3, name: 'Mike Ross', position: 'Manager', department: 'Sales', email: 'mike@erp.com', joinDate: new Date('2022-11-05'), status: 'On Leave' },
    { id: 4, name: 'Rachel Zane', position: 'Paralegal', department: 'Legal', email: 'rachel@erp.com', joinDate: new Date('2023-07-20'), status: 'Terminated' },
    { id: 5, name: 'Harvey Specter', position: 'Partner', department: 'Legal', email: 'harvey@erp.com', joinDate: new Date('2022-01-01'), status: 'Active' },
  ];

  private products: Product[] = [
    { id: 1, name: 'Ergonomic Chair', category: 'Furniture', price: 199.99, stock: 50, status: 'In Stock' },
    { id: 2, name: 'Office Desk', category: 'Furniture', price: 299.99, stock: 20, status: 'In Stock' },
    { id: 3, name: 'Wireless Mouse', category: 'Electronics', price: 29.99, stock: 100, status: 'In Stock' },
    { id: 4, name: 'Mechanical Keyboard', category: 'Electronics', price: 89.99, stock: 5, status: 'Low Stock' },
    { id: 5, name: 'Monitor 27"', category: 'Electronics', price: 249.99, stock: 0, status: 'Out of Stock' },
  ];

  private orders: Order[] = [
    { id: 'ORD-001', customer: 'Acme Corp', date: new Date('2023-10-01'), total: 549.97, status: 'Delivered', items: 3 },
    { id: 'ORD-002', customer: 'Globex Inc', date: new Date('2023-10-05'), total: 1200.00, status: 'Shipped', items: 10 },
    { id: 'ORD-003', customer: 'Soylent Corp', date: new Date('2023-10-12'), total: 35.00, status: 'Pending', items: 1 },
    { id: 'ORD-004', customer: 'Initech', date: new Date('2023-10-15'), total: 999.99, status: 'Pending', items: 5 },
  ];

  private employeesSubject = new BehaviorSubject<Employee[]>(this.employees);
  private productsSubject = new BehaviorSubject<Product[]>(this.products);
  private ordersSubject = new BehaviorSubject<Order[]>(this.orders);

  constructor() { }

  // EMPLOYEES
  getEmployees(): Observable<Employee[]> {
    return this.employeesSubject.asObservable().pipe(delay(500));
  }

  addEmployee(employee: Employee): Observable<boolean> {
    employee.id = this.employees.length + 1;
    this.employees = [...this.employees, employee];
    this.employeesSubject.next(this.employees);
    return of(true).pipe(delay(500));
  }

  updateEmployee(employee: Employee): Observable<boolean> {
    const index = this.employees.findIndex(e => e.id === employee.id);
    if (index !== -1) {
      this.employees[index] = employee;
      this.employees = [...this.employees]; // immutable update
      this.employeesSubject.next(this.employees);
    }
    return of(true).pipe(delay(500));
  }

  deleteEmployee(id: number): Observable<boolean> {
    this.employees = this.employees.filter(e => e.id !== id);
    this.employeesSubject.next(this.employees);
    return of(true).pipe(delay(500));
  }

  // PRODUCTS
  getProducts(): Observable<Product[]> {
    return this.productsSubject.asObservable().pipe(delay(500));
  }
  
  // Basic CRUD for products can be similar... omitting full impl for brevity but providing read
  addProduct(product: Product): Observable<boolean> {
     product.id = this.products.length + 1;
     this.products = [...this.products, product];
     this.productsSubject.next(this.products);
     return of(true).pipe(delay(500));
  }

  // ORDERS
  getOrders(): Observable<Order[]> {
    return this.ordersSubject.asObservable().pipe(delay(500));
  }

  // DASHBOARD STATS
  getStats() {
    return of({
      employees: this.employees.length,
      products: this.products.length,
      orders: this.orders.length,
      revenue: this.orders.reduce((acc, curr) => acc + curr.total, 0)
    }).pipe(delay(500));
  }
}
