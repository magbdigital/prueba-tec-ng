import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

// PrimeNG
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Sale } from '../../../shared/models/sale.model';
import { SaleService } from '../../../core/services/sale';
import { DialogModule } from 'primeng/dialog';

@Component({
    selector: 'app-sales-list',
    standalone: true,
    imports: [
        CommonModule,
        TableModule,
        ButtonModule,
        CardModule,
        TagModule,
        ConfirmDialogModule,
        ToastModule,
        DialogModule,
        ToolbarModule
    ],
    providers: [ConfirmationService, MessageService],
    templateUrl: './sale-list.html',
    styleUrls: ['./sale-list.scss']
})
export class SalesListComponent implements OnInit {
    private router = inject(Router);
    private confirmationService = inject(ConfirmationService);
    private messageService = inject(MessageService);
    private saleService = inject(SaleService);

    sales: Sale[] = [];
    loading = false;


    ngOnInit(): void {
        this.loadSales();
    }

    loadSales(): void {
        this.loading = true;
        this.saleService.getAll().subscribe({
            next: (data) => {
                this.sales = data;
                this.loading = false;
            },
            error: () => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'No se pudieron cargar las ventas'
                });
                this.loading = false;
            }
        });
    }

    goToCreate(): void {
        this.router.navigate(['/sales/new']);
    }

    goToDetail(id: number): void {
        this.router.navigate(['/sales', id]);
    }


    getStatusSeverity(status: string | null): 'success' | 'warn' | 'danger' | 'info' | 'secondary' {
        switch (status) {
            case 'COMPLETED': return 'success';
            case 'PENDING': return 'warn';
            case 'CANCELLED': return 'danger';
            default: return 'secondary'; // cubre el caso status: null
        }
    }

    getItemsCount(sale: Sale): number {
        return sale.items?.length ?? 0;
    }
}