let patientCount = 101;
let currentTests = [];

// 1. Add a test to the temporary list (before saving patient)
function addTestTag() {
    const testInput = document.getElementById('pTest');
    const testValue = testInput.value.trim();

    if (testValue !== "") {
        currentTests.push(testValue);
        renderTags();
        testInput.value = '';
        testInput.focus();
    }
}

// 2. Render the small tags in the form
function renderTags() {
    const container = document.getElementById('testTagsContainer');
    container.innerHTML = '';
    currentTests.forEach((test, index) => {
        const tag = document.createElement('span');
        tag.className = 'test-tag';
        tag.innerHTML = `${test} <i class="fas fa-times" onclick="removeTag(${index})"></i>`;
        container.appendChild(tag);
    });
}

// 3. Remove a tag from the temporary list
function removeTag(index) {
    currentTests.splice(index, 1);
    renderTags();
}

// 4. Add the patient and all their tests to the table
function addNewPatient() {
    const nameInput = document.getElementById('pName');
    const ageInput = document.getElementById('pAge');
    
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();

    if (!name || currentTests.length === 0) {
        alert("لطفاً أدخل اسم المريض وفحصاً واحداً على الأقل ✨");
        return;
    }

    const time = new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' });
    const tbody = document.getElementById('patientBody');
    const row = document.createElement('tr');

    // Join tests with commas or wrap them in small spans
    const testsHtml = currentTests.map(t => `<span style="font-size:0.8rem; background:#e0f2fe; padding:2px 8px; border-radius:5px; margin:2px; display:inline-block;">${t}</span>`).join('');

    row.innerHTML = `
        <td>#${patientCount++}</td>
        <td><b>${name}</b> <br> <small style="color:#64748b">${age} سنة</small></td>
        <td>${testsHtml}</td>
        <td>${time}</td>
        <td><span class="status-badge waiting">بانتظار النتيجة</span></td>
        <td>
            <button class="btn-action edit"><i class="fas fa-edit"></i></button>
            <button class="btn-action primary" onclick="window.location.href = 'laboResult.html';">
                <i class="fas fa-file-medical"></i>
            </button>
        </td>
    `;

    tbody.prepend(row);

    // Reset Form
    nameInput.value = '';
    ageInput.value = '';
    document.getElementById('pTest').value = '';
    currentTests = [];
    renderTags();
}

// 5. Search Logic
function searchPatient() {
    const filter = document.getElementById('pSearch').value.toLowerCase();
    const rows = document.getElementById('patientBody').getElementsByTagName('tr');

    for (let row of rows) {
        const name = row.getElementsByTagName('td').innerText.toLowerCase();
        row.style.display = name.includes(filter) ? "" : "none";
    }
}