import { LightningElement, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getAccDetails from '@salesforce/apex/AccountController.getAccDetails';
import getAccCount from '@salesforce/apex/AccountController.getAccCount';

const COLUMNS = [
    { label: 'Name', fieldName: 'Name' },
    { label: 'Industry', fieldName: 'Industry' },
    {
        type: 'action',
        typeAttributes: {
            rowActions: [
                { label: 'Edit', name: 'edit' },
                { label: 'View', name: 'view' }
            ]
        }
    }
];

const DEBOUNCE_DELAY = 300; // ms

export default class ImperativePagination extends NavigationMixin(LightningElement) {
    columns = COLUMNS;

    @track accounts = [];

    searchKey = '';
    pageSize = 5;
    pageNumber = 1;
    totalRecords = 0;
    isLoading = false;

    searchTimeout;

    connectedCallback() {
        this.loadAccounts();
    }

    get noRecordsFound() {
        return !this.isLoading && this.accounts.length === 0;
    }

    get disablePrevious() {
        return this.pageNumber <= 1 || this.isLoading;
    }

    get disableNext() {
        return this.pageNumber * this.pageSize >= this.totalRecords || this.isLoading;
    }

    loadAccounts() {
        this.isLoading = true;
        const offsetSize = (this.pageNumber - 1) * this.pageSize;

        Promise.all([
            getAccDetails({
                searchKey: this.searchKey,
                pageSize: this.pageSize,
                offsetSize
            }),
            getAccCount({ searchKey: this.searchKey })
        ])
            .then(([records, count]) => {
                this.accounts = records;
                this.totalRecords = count;
            })
            .catch((error) => {
                this.showError(error);
            })
            .finally(() => {
                this.isLoading = false;
            });
    }

    changeHandle(event) {
        const value = event.target.value;
        window.clearTimeout(this.searchTimeout);
        this.searchTimeout = window.setTimeout(() => {
            this.searchKey = value;
            this.pageNumber = 1;
            this.loadAccounts();
        }, DEBOUNCE_DELAY);
    }

    NextHandler() {
        if (!this.disableNext) {
            this.pageNumber++;
            this.loadAccounts();
        }
    }

    PreviousHandler() {
        if (!this.disablePrevious) {
            this.pageNumber--;
            this.loadAccounts();
        }
    }

    onRowHandler(event) {
        const row = event.detail.row;
        const actionName = event.detail.action.name;

        if (actionName === 'view' || actionName === 'edit') {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: row.Id,
                    objectApiName: 'Account',
                    actionName
                }
            });
        }
    }

    showError(error) {
        const message =
            (error && error.body && error.body.message) ||
            error.message ||
            'Unknown error occurred';

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error loading accounts',
                message,
                variant: 'error'
            })
        );
    }
}
