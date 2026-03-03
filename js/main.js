let products = [];
let filteredProducts = [];

let currentPage = 1;
let limit = 5;

fetch("https://api.escuelajs.co/api/v1/products")
    .then(res => res.json())
    .then(data => {
        products = data;
        filteredProducts = data;
        renderTable();
        renderPagination();
    });


function renderTable() {
    const start = (currentPage - 1) * limit;
    const end = start + limit;

    const pageData = filteredProducts.slice(start, end);

    const tbody = document.getElementById("productTable");
    tbody.innerHTML = "";

    pageData.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.title}</td>
                <td>${p.price}</td>
                <td class="description">${p.description}</td>
            </tr>
        `;
    });
}


function searchProduct() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();

    filteredProducts = products.filter(p =>
        p.title.toLowerCase().includes(keyword)
    );

    currentPage = 1;
    renderTable();
    renderPagination();
}


function sortByTitle() {
    filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
    renderTable();
}

function sortByPrice() {
    filteredProducts.sort((a, b) => a.price - b.price);
    renderTable();
}


function renderPagination() {
    const totalPages = Math.ceil(filteredProducts.length / limit);
    const pagination = document.getElementById("pagination");

    pagination.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
        pagination.innerHTML += `
            <li class="page-item ${i === currentPage ? "active" : ""}">
                <a class="page-link" onclick="goPage(${i})">${i}</a>
            </li>
        `;
    }
}

function goPage(page) {
    currentPage = page;
    renderTable();
}



function changeLimit(value) {
    limit = Number(value);
    currentPage = 1;
    renderTable();
    renderPagination();
}