// Updated product data to match the Product interface
import { Product } from "@/types";
export const productsData: Product[] = [
  { id: 1, name: "Oppo Reno 7", price: 1000, originalPrice: 1120, image: "/products/Oppo Reno 7.png", rating: 4.5, category: "phone", sale: true },
  { id: 2, name: "iPhone 14", price: 2000, originalPrice: 2120, image: "/products/iPhone 14.png", rating: 4.8, category: "phone", sale: true },
  { id: 3, name: "realme Mobile 14 5G", price: 3000, originalPrice: 3120, image: "/products/realme Mobile 14 5G.png", rating: 4.3, category: "phone", sale: true },
  { id: 4, name: "Infinx Smart Watch", price: 4000, originalPrice: 4120, image: "/products/Infinx Smart Watch.png", rating: 4.2, category: "smart watch", sale: true },
  { id: 5, name: "Oppo Smart Watch", price: 1000, originalPrice: 1120, image: "/products/Oppo Smart Watch.png", rating: 4.0, category: "smart watch", sale: true },
  { id: 6, name: "iPhone Smart Watch", price: 2000, originalPrice: 2120, image: "/products/iPhone Smart Watch.png", rating: 4.6, category: "smart watch", sale: true },
  { id: 7, name: "ASUS TUF Gaming A15 Laptop", price: 3000, image: "/products/ASUS TUF Gaming A15.png", rating: 4.4, category: "Laptop", featured: true },
  { id: 8, name: "Lenovo ThinkPad T480s Windows 10 Pro Laptop", price: 4000, image: "/products/Lenovo ThinkPad T480s Windows 10 Pro Laptop.png", rating: 4.1, category: "Laptop" },
  { id: 9, name: "Lenovo Legion Pro 5-13th i7-13700HX-16Cores", price: 1000, image: "/products/Lenovo Legion Pro 5-13th i7-13700HX-16Cores.png", rating: 4.3, category: "Laptop" },
  { id: 10, name: "iPhone Air Pods", price: 2000, originalPrice: 2120, image: "/products/iPhone Air Pods.png", rating: 4.7, category: "Air pods", sale: true },
  { id: 11, name: "Relme Air Pods", price: 3000, originalPrice: 3120, image: "/products/Relme Air Pods.png", rating: 4.2, category: "Air pods", sale: true },
  { id: 12, name: "Infinx Air Pods", price: 4000, originalPrice: 4120, image: "/products/Infinx Air Pods.png", rating: 4.5, category: "Air pods", sale: true },
];

// Categories data
export const categories = [
  { id: "all", name: "All Products",image:"/all_products.png", count: productsData.length },
  { id: "phone", name: "Phones",image:"/phones.png", count: productsData.filter(p => p.category === "phone").length },
  { id: "smart watch", name: "Smart Watches",image:"/smart watch.png", count: productsData.filter(p => p.category === "smart watch").length },
  { id: "Labtob", name: "Laptops",image:"/Labtob.png", count: productsData.filter(p => p.category === "Labtob").length },
  { id: "Air pods", name: "Air Pods",image:"/Air pods.png", count: productsData.filter(p => p.category === "Air pods").length },
];
