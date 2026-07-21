# Account Pagination LWC (Imperative Apex)

A Salesforce Lightning Web Component that displays Accounts in a `lightning-datatable` with:

- 🔍 Debounced search-as-you-type filtering by Account Name
- ⏮️⏭️ Previous / Next pagination (imperative Apex calls)
- 🖱️ Row actions (View / Edit) that navigate to the record page
- ⏳ Loading spinner + "no records found" state
- 🚨 Toast notifications on error

## Project structure

```
force-app/main/default/
├── classes/
│   ├── AccountController.cls           # Apex controller (SOQL with LIMIT/OFFSET)
│   ├── AccountController.cls-meta.xml
│   ├── AccountControllerTest.cls       # Unit tests
│   └── AccountControllerTest.cls-meta.xml
└── lwc/
    └── imperativePagination/
        ├── imperativePagination.html
        ├── imperativePagination.js
        └── imperativePagination.js-meta.xml
```

## Apex Controller — `AccountController.cls`

```apex
@AuraEnabled(cacheable=true)
public static List<Account> getAccDetails(String searchKey, Integer pageSize, Integer offsetSize)
```

- Uses bind variables safely in SOQL (`LIKE :searchPattern`) — protected against SOQL injection.
- `LIMIT :pageSize` / `OFFSET :offsetSize` drive the pagination.
- A companion `getAccCount()` method returns the total matching record count so the LWC
  can correctly disable the "Next" button on the last page.

## Deploying to a Salesforce org

### Prerequisites
- [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) installed
- A Salesforce org (Developer Edition, Sandbox, or Scratch Org) authorized in the CLI

### 1. Clone the repo
```bash
git clone https://github.com/<your-username>/pagination-lwc-project.git
cd pagination-lwc-project
```

### 2. Authorize your org
```bash
sf org login web --alias myOrg --set-default
```

### 3. Deploy the source
```bash
sf project deploy start --source-dir force-app
```

### 4. Run Apex tests (optional but recommended)
```bash
sf apex run test --tests AccountControllerTest --result-format human
```

### 5. Add the component to a page
Open **Lightning App Builder** on any App/Home/Record page, drag the
**Pagination Search RowAction** component (`imperativePagination`) onto the page, and save/activate.

## Notes / Possible enhancements
- Add a page-size selector (`lightning-combobox`) to let users choose rows per page.
- Replace basic row navigation with a modal-based inline edit for a smoother UX.
- Add sorting support on datatable columns.

## License
MIT — feel free to use and modify.
