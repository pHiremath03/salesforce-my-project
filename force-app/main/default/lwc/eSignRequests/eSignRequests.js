import { LightningElement } from 'lwc';

import getESignRequests
    from '@salesforce/apex/eSignRequestController.getESignRequests';

import getTotalRecords
    from '@salesforce/apex/eSignRequestController.getTotalRecords';

import YOTI_LOGO
    from '@salesforce/resourceUrl/YotiLogo';

export default class ESignRequests extends LightningElement {

    // Data
    requests = [];
    totalRecords = 0;

    // Pagination
    pageSize = 10;
    currentPage = 1;

    // UI
    isLoading = false;
    errorMessage;

    // Logo
    yotiLogo = YOTI_LOGO;

    // Component initialization
    connectedCallback() {
        this.loadData();
    }

    // Total pages
    get totalPages() {
        return Math.ceil(this.totalRecords / this.pageSize) || 1;
    }

    // First page check
    get isFirstPage() {
        return this.currentPage === 1;
    }

    // Last page check
    get isLastPage() {
        return this.currentPage >= this.totalPages;
    }

    // Starting record number
    get startRecord() {
        if (this.totalRecords === 0) {
            return 0;
        }

        return ((this.currentPage - 1) * this.pageSize) + 1;
    }

    // Ending record number
    get endRecord() {
        return Math.min(
            this.currentPage * this.pageSize,
            this.totalRecords
        );
    }

    // Records exist
    get hasRecords() {
        return this.requests && this.requests.length > 0;
    }

    // Show pagination only when more than 10 records
    get showPagination() {
        return this.totalRecords > this.pageSize;
    }

    // Load records and total count
    loadData() {

        this.isLoading = true;
        this.errorMessage = undefined;

        Promise.all([
            getESignRequests({
                pageNumber: this.currentPage,
                pageSize: this.pageSize
            }),

            getTotalRecords()
        ])
            .then(([records, total]) => {

                this.totalRecords = total;

                this.requests = records.map(record => {

                    const status = record.Signing_Status__c;

                    const isSigned = status === 'Signed';

                    return {
                        ...record,

                        statusLabel: status || 'Unknown',

                        statusClass: isSigned
                            ? 'status-badge signed'
                            : 'status-badge not-signed'
                    };
                });

            })
            .catch(error => {

                this.errorMessage =
                    error?.body?.message ||
                    error?.message ||
                    'An error occurred while loading eSign requests.';

                this.requests = [];
                this.totalRecords = 0;

                console.error('Error loading eSign requests:', error);

            })
            .finally(() => {

                this.isLoading = false;

            });
    }

    // Next page
    handleNext() {

        if (!this.isLastPage) {

            this.currentPage++;

            this.loadData();

        }
    }

    // Previous page
    handlePrevious() {

        if (!this.isFirstPage) {

            this.currentPage--;

            this.loadData();

        }
    }

    // View details
    handleViewDetails() {

        window.open(
            'https://www.yoti.com',
            '_blank',
            'noopener,noreferrer'
        );

    }

}