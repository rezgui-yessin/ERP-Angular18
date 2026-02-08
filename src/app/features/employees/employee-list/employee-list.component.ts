import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MATERIAL_MODULES } from '../../../shared/material-imports';
import { DataService } from '../../../core/services/data.service';
import { Employee } from '../../../core/models/models';
import { EmployeeDialogComponent } from '../employee-dialog/employee-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, ...MATERIAL_MODULES],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements OnInit {
  displayedColumns: string[] = ['name', 'department', 'position', 'email', 'status', 'actions'];
  dataSource!: MatTableDataSource<Employee>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private dataService: DataService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.dataService.getEmployees().subscribe(data => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  addEmployee() {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.dataService.addEmployee(result).subscribe(() => {
          this.loadEmployees();
          this.snackBar.open('Employee added successfully', 'Close', { duration: 3000 });
        });
      }
    });
  }

  editEmployee(employee: Employee) {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '400px',
      data: employee
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.dataService.updateEmployee(result).subscribe(() => {
          this.loadEmployees();
          this.snackBar.open('Employee updated successfully', 'Close', { duration: 3000 });
        });
      }
    });
  }

  deleteEmployee(id: number) {
    if(confirm('Are you sure you want to remove this employee?')) {
        this.dataService.deleteEmployee(id).subscribe(() => {
            this.loadEmployees();
            this.snackBar.open('Employee removed', 'Close', { duration: 3000 });
        });
    }
  }
}
