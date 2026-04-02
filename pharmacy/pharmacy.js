function addNewMedicine() {
    // 1. Get Input values
    const name = document.getElementById('mName').value;
    const price = document.getElementById('mPrice').value;
    const stock = document.getElementById('mStock').value;
    const type = document.getElementById('mType').value;

    // 2. Validation
    if (name === "" || price === "" || stock === "") {
        alert("يرجى ملء جميع الحقول");
        return;
    }

    // 3. Create Table Row
    const tableBody = document.getElementById('testsBody'); // Matches the ID in HTML
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td>${name}</td>
        <td>${type}</td>
        <td class="price-tag">${price} د.ج</td>
        <td><span class="stock-badge">${stock} قطعة</span></td>
        <td>
            <button class="delete-btn" onclick="removeRow(this)">
                <i class="fas fa-trash-alt"></i>
            </button>
        </td>
    `;

    // 4. Append and Clear
    tableBody.appendChild(newRow);
    clearInputs();
}

function removeRow(btn) {
    if(confirm("هل أنت متأكد من حذف هذا الدواء؟")) {
        const row = btn.closest('tr');
        row.remove();
    }
}

function clearInputs() {
    document.getElementById('mName').value = "";
    document.getElementById('mPrice').value = "";
    document.getElementById('mStock').value = "";
}