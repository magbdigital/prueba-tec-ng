import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// PrimeNG
import { AutoCompleteModule, AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { Product } from '../../../shared/models/product.model';
import { ProductService } from '../../../core/services/product';
import { SaleService } from '../../../core/services/sale';

interface CartItem {
    product: Product;
    quantity: number;
}

@Component({
    selector: 'app-sales-form',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        AutoCompleteModule,
        InputNumberModule,
        ButtonModule,
        TableModule,
        ToastModule
    ],
    providers: [MessageService],
    templateUrl: './sales-form.html',
    styleUrls: ['./sales-form.scss']
})
export class SalesFormComponent implements OnInit {

    private productService = inject(ProductService);
    private saleService = inject(SaleService);
    private router = inject(Router);
    private messageService = inject(MessageService);

    allProducts: Product[] = [];
    filteredProducts: Product[] = [];

    selectedProduct: Product | null = null;
    selectedQuantity: number | null = 1;

    cartItems: CartItem[] = [];

    loadingProducts = false;
    submitting = false;

    ngOnInit(): void {
        this.loadProducts();
    }

    loadProducts(): void {
        this.loadingProducts = true;
        this.productService.getAll().subscribe({
            next: (data) => {
                this.allProducts = data;
                this.loadingProducts = false;
            },
            error: () => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'No se pudieron cargar los productos'
                });
                this.loadingProducts = false;
            }
        });
    }

    searchProduct(event: AutoCompleteCompleteEvent): void {
        const query = event.query.toLowerCase();
        this.filteredProducts = this.allProducts.filter(p =>
            p.nombre.toLowerCase().includes(query)
        );
    }

    addToCart(): void {
        if (!this.selectedProduct || !this.selectedQuantity || this.selectedQuantity <= 0) {
            this.messageService.add({
                severity: 'warn',
                summary: 'Atención',
                detail: 'Selecciona un producto y una cantidad válida'
            });
            return;
        }

        const existing = this.cartItems.find(
            item => item.product.id === this.selectedProduct!.id
        );

        if (existing) {
            existing.quantity += this.selectedQuantity;
        } else {
            this.cartItems.push({
                product: this.selectedProduct,
                quantity: this.selectedQuantity
            });
        }

        // reset del selector, para el siguiente producto
        this.selectedProduct = null;
        this.selectedQuantity = 1;
    }

    removeFromCart(item: CartItem): void {
        this.cartItems = this.cartItems.filter(i => i.product.id !== item.product.id);
    }

    get total(): number {
        return this.cartItems.reduce(
            (sum, item) => sum + item.product.precio * item.quantity, 0
        );
    }

    onSubmit(): void {
        if (this.cartItems.length === 0) {
            this.messageService.add({
                severity: 'warn',
                summary: 'Atención',
                detail: 'Agrega al menos un producto a la venta'
            });
            return;
        }

        this.submitting = true;

        const payload = {
            items: this.cartItems.map(item => ({
                productId: item.product.id!,
                quantity: item.quantity
            }))
        };

        this.saleService.create(payload).subscribe({
            next: () => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Éxito',
                    detail: 'Venta creada correctamente'
                });
                setTimeout(() => this.router.navigate(['/sales']), 1500);
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: err.error?.error ?? 'Error al crear la venta'
                });
                this.submitting = false;
            }
        });
    }

    goBack(): void {
        this.router.navigate(['/sales']);
    }
}