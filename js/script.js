
/* Custom Poppins fonts */

@font-face {
    font-family: "Poppins";
    src: url("../fonts/Poppins-Regular.ttf") format("truetype");
    font-weight: 400;
}

@font-face {
    font-family: "Poppins";
    src: url("../fonts/Poppins-SemiBold.ttf") format("truetype");
    font-weight: 600;
}

/* General page styling */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: "Poppins", sans-serif;
    background-color: #F7F6F0;
    color: #263B2E;
    font-weight: 400;
}

h1, h2, h3, h4, button, input, select {
    font-family: "Poppins", sans-serif;
}

.app-container {
    display: flex;
    min-height: 100vh;
}

/* Sidebar */

.sidebar {
    width: 245px;
    background-color: #E6EDE4;
    padding: 35px 25px;
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
}

.logo h2 {
    font-size: 25px;
    color: #355B40;
    letter-spacing: -1px;
    font-weight: 600;
}

.logo h2 span {
    color: #8BA98A;
}

.logo p {
    font-size: 10px;
    letter-spacing: 2px;
    margin-top: 7px;
    color: #71816F;
}

.sidebar nav {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 55px;
}

.nav-link {
    text-decoration: none;
    color: #607360;
    padding: 14px 16px;
    border-radius: 10px;
    font-size: 14px;
    transition: 0.3s;
}

.nav-link:hover {
    background-color: #D5E2D3;
    color: #355B40;
}

.nav-link:active {
    background-color: #C8D8C6;
}

.nav-link:visited {
    color: #607360;
}

.nav-link.active {
    background-color: #55765B;
    color: white;
}

.sidebar-bottom {
    margin-top: auto;
    font-size: 12px;
    color: #71816F;
    line-height: 1.6;
}

/* Main content */

.main-content {
    flex: 1;
    padding: 45px 50px;
    min-width: 0;
}

.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 35px;
}

.eyebrow {
    font-size: 11px;
    letter-spacing: 2px;
    color: #82947F;
    margin-bottom: 10px;
}

.page-header h1 {
    font-size: 32px;
    margin-bottom: 8px;
    font-weight: 600;
}

.welcome-message {
    color: #849084;
    font-size: 14px;
}

.date-button {
    background-color: #E6EDE4;
    color: #355B40;
    border: none;
    padding: 12px 18px;
    border-radius: 9px;
    cursor: pointer;
    font-size: 13px;
}

/* Summary cards */

.summary-section,
.summary-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
    margin-bottom: 25px;
}

.summary-card {
    background-color: white;
    padding: 23px;
    border-radius: 15px;
    box-shadow: 0 3px 15px rgba(38, 59, 46, 0.04);
}

.summary-card p {
    font-size: 13px;
    color: #839083;
    margin-bottom: 15px;
}

.summary-card h2 {
    font-size: 23px;
    margin-bottom: 10px;
    color: #263B2E;
    font-weight: 600;
}

.summary-card span {
    font-size: 11px;
    color: #98A397;
}

.balance-card {
    background-color: #55765B;
}

.balance-card p,
.balance-card h2,
.balance-card span {
    color: white;
}

/* Dashboard cards */

.dashboard-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 20px;
    margin-bottom: 25px;
}

.dashboard-card {
    background-color: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 3px 15px rgba(38, 59, 46, 0.04);
}

.dashboard-card h2 {
    font-size: 17px;
    margin-bottom: 8px;
    font-weight: 600;
}

.dashboard-card p {
    font-size: 12px;
    color: #929D91;
}

/* Spending bar chart */

.chart-placeholder {
    height: 200px;
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    gap: 12px;
    padding-top: 25px;
    margin-top: 15px;
    border-bottom: 1px solid #E9EEE7;
}

.chart-bar {
    width: 10%;
    background-color: #A9BEA8;
    border-radius: 7px 7px 0 0;
    position: relative;
    min-height: 20px;
    transition: 0.3s;
}

.chart-bar:hover {
    background-color: #55765B;
}

.chart-bar span {
    position: absolute;
    bottom: -25px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 10px;
    color: #929D91;
}

/* Spending categories */

.category-list {
    margin-top: 22px;
}

.category-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 0;
    border-bottom: 1px solid #F0F2ED;
    font-size: 12px;
    color: #71816F;
}

.category-item strong {
    margin-left: auto;
    color: #263B2E;
}

.category-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
}

.food {
    background-color: #55765B;
}

.shopping {
    background-color: #A9BEA8;
}

.transport {
    background-color: #D5B98C;
}

.other {
    background-color: #B8BFC0;
}

/* Transactions */

.transactions-section {
    margin-bottom: 30px;
}

.card-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
}

.view-all {
    color: #55765B;
    font-size: 12px;
    text-decoration: none;
}

.view-all:visited {
    color: #55765B;
}

.view-all:hover {
    color: #263B2E;
    text-decoration: underline;
}

.view-all:active {
    color: #8BA98A;
}

.transaction-list {
    margin-top: 20px;
}

.transaction-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
    border-bottom: 1px solid #F0F2ED;
}

.transaction-item h3 {
    font-size: 13px;
    margin-bottom: 6px;
    font-weight: 600;
}

.transaction-item p {
    font-size: 11px;
}

.transaction-item strong {
    font-size: 13px;
}

.expense-amount {
    color: #C17C6C;
}

.income-amount {
    color: #55765B;
}

/* Footer */

.page-footer {
    text-align: center;
    padding: 20px;
    color: #9AA497;
    font-size: 11px;
}

/* Expenses page */

.form-section {
    margin-bottom: 25px;
}

#transaction-form {
    margin-top: 25px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 9px;
    margin-bottom: 20px;
}

.form-group label {
    font-size: 13px;
    color: #526452;
    font-weight: 600;
}

.form-group input,
.form-group select {
    width: 100%;
    padding: 13px;
    border: 1px solid #E2E9E0;
    border-radius: 9px;
    background-color: #FAFBF8;
    color: #263B2E;
    font-size: 13px;
}

.form-group input:focus,
.form-group select:focus {
    outline: 2px solid #A9BEA8;
    border-color: #55765B;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.submit-button {
    background-color: #55765B;
    color: white;
    border: none;
    padding: 14px 22px;
    border-radius: 9px;
    cursor: pointer;
    font-size: 13px;
    transition: 0.3s;
}

.submit-button:hover {
    background-color: #355B40;
}

.transaction-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

.delete-button {
    background-color: #F7EAE7;
    color: #B66C5E;
    border: none;
    padding: 8px 12px;
    border-radius: 7px;
    cursor: pointer;
    font-size: 11px;
}

.delete-button:hover {
    background-color: #F0D9D4;
}

/* Savings page */

.goal-card {
    background-color: #FAFBF8;
    border: 1px solid #E6EDE4;
    border-radius: 12px;
    padding: 22px;
    margin-top: 18px;
}

.goal-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-bottom: 18px;
}

.goal-heading h3 {
    font-size: 17px;
    font-weight: 600;
}

.goal-heading p {
    color: #55765B;
    font-size: 13px;
    font-weight: 600;
}

.progress-bar {
    width: 100%;
    height: 11px;
    background-color: #E6EDE4;
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 12px;
}

.progress-fill {
    height: 100%;
    background-color: #55765B;
    border-radius: 20px;
    transition: width 0.4s ease;
}

.goal-amounts {
    color: #657465;
    font-size: 13px;
    margin-bottom: 18px;
}

/* Tablet layout */

@media screen and (max-width: 1000px) {
    .summary-section,
    .summary-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .main-content {
        padding: 35px 25px;
    }
}

/* Mobile layout */

@media screen and (max-width: 650px) {
    .app-container {
        flex-direction: column;
    }

    .sidebar {
        width: 100%;
        padding: 20px;
    }

    .sidebar nav {
        flex-direction: row;
        flex-wrap: wrap;
        margin-top: 20px;
        gap: 5px;
    }

    .nav-link {
        padding: 10px;
        font-size: 12px;
    }

    .sidebar-bottom {
        display: none;
    }

    .main-content {
        padding: 25px 18px;
    }

    .page-header {
        flex-direction: column;
        align-items: flex-start;
    }

    .page-header h1 {
        font-size: 26px;
    }

    .summary-section,
    .summary-grid {
        grid-template-columns: 1fr;
    }

    .dashboard-grid {
        grid-template-columns: 1fr;
    }

    .summary-card {
        padding: 20px;
    }

    .form-row {
        grid-template-columns: 1fr;
        gap: 0;
    }

    .submit-button {
        width: 100%;
    }

    .goal-heading {
        align-items: flex-start;
        flex-direction: column;
    }
}


/* Page images */

.page-image {
    width: 100%;
    margin-bottom: 25px;
}

.page-image img {
    display: block;
    width: 100%;
    height: 260px;
    object-fit: cover;
    object-position: center;
    border-radius: 15px;
}

