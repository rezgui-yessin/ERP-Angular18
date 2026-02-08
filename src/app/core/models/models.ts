export interface User {
  id: number;
  username: string;
  email: string;
  role: 'Admin' | 'Manager';
  name: string;
  avatar?: string;
}

export interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  email: string;
  joinDate: Date;
  status: 'Active' | 'On Leave' | 'Terminated';
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  imageUrl?: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface Order {
  id: string;
  customer: string;
  date: Date;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: number;
}

export interface ChartData {
  labels: string[];
  datasets: { 
    label: string; 
    data: number[]; 
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
  }[];
}
