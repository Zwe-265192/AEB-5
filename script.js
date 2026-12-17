const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addBtn");
const exportBtn = document.getElementById("exportBtn");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const dataForm = document.getElementById("dataForm");
const cancelBtn = document.getElementById("cancelBtn");

let personnel = JSON.parse(localStorage.getItem("aeb5_personnel") || "[]");
let editIndex = -1;

// ===== Date Calculations =====
function calcYears(dateStr) {
    if (!dateStr) return "-";
    const dob = new Date(dateStr);
    if (isNaN(dob)) return "-";
    const today = new Date();
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    if (months < 0 || (months === 0 && today.getDate() < dob.getDate())) {
        years--;
        months += 12;
    }
    return `${years} နှစ် ${months} လ`;
}

function calcAge(dateStr) {
    return calcYears(dateStr);
}

function calcService(dateStr) {
    return calcYears(dateStr);
}

function addDays(dateStr, days) {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d)) return "-";
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
}

// ===== Render Table =====
function renderTable(data = personnel) {
    tableBody.innerHTML = "";
    if (data.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="22" style="padding:20px; color:#64748b;">အချက်အလက် မရှိသေးပါ။ "အသစ်ထည့်" ကို နှိပ်ပါ။</td></tr>`;
        return;
    }

    data.forEach((p, idx) => {
        const originalIndex = personnel.indexOf(p);
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${idx + 1}</td>
            <td>${p.id || "-"}</td>
            <td>${p.rank || "-"}</td>
            <td>${p.name || "-"}</td>
            <td>${p.edu || "-"}</td>
            <td>${p.dob || "-"}</td>
            <td>${calcAge(p.dob)}</td>
            <td>${p.join || "-"}</td>
            <td>${calcService(p.join)}</td>
            <td>${p.rankDate || "-"}</td>
            <td>${calcService(p.rankDate)}</td>
            <td>${addDays(p.rankDate, 730)}</td>
            <td>${addDays(p.rankDate, 1461)}</td>
            <td>${addDays(p.rankDate, 2191)}</td>
            <td>${addDays(p.rankDate, 2922)}</td>
            <td>${addDays(p.rankDate, 3652)}</td>
            <td>${p.gender || "-"}</td>
            <td>${p.height || "-"}</td>
            <td>${p.blood || "-"}</td>
            <td>${p.nrc || "-"}</td>
            <td>${p.address || "-"}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editPerson(${originalIndex})">✏️</button>
                <button class="action-btn" onclick="deletePerson(${originalIndex})">🗑️</button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    updateStats();
}

function updateStats() {
    const total = personnel.length;
    const officers = personnel.filter(p => 
        ["ဗိုလ်မှူးကြီး","ဒုမှူးကြီး","ဗိုလ်မှူး","ဗိုလ်ကြီး","ဗိုလ်","ဗိုလ်ကြီး/ဗိုလ်မှူး"].includes(p.rank)
    ).length;
    document.getElementById("totalCount").textContent = total;
    document.getElementById("officerCount").textContent = officers;
    document.getElementById("otherCount").textContent = total - officers;
}

// ===== Add / Edit =====
addBtn.addEventListener("click", () => {
    editIndex = -1;
    modalTitle.textContent = "အသစ်ထည့်";
    dataForm.reset();
    modal.classList.add("active");
});

window.editPerson = function(index) {
    editIndex = index;
    const p = personnel[index];
    modalTitle.textContent = "ပြင်ဆင်";
    document.getElementById("f_id").value = p.id || "";
    document.getElementById("f_rank").value = p.rank || "";
    document.getElementById("f_name").value = p.name || "";
    document.getElementById("f_edu").value = p.edu || "";
    document.getElementById("f_dob").value = p.dob || "";
    document.getElementById("f_join").value = p.join || "";
    document.getElementById("f_rankDate").value = p.rankDate || "";
    document.getElementById("f_arrive").value = p.arrive || "";
    document.getElementById("f_gender").value = p.gender || "စုံ";
    document.getElementById("f_height").value = p.height || "";
    document.getElementById("f_blood").value = p.blood || "";
    document.getElementById("f_nrc").value = p.nrc || "";
    document.getElementById("f_address").value = p.address || "";
    modal.classList.add("active");
};

window.deletePerson = function(index) {
    if (confirm("ဒီအချက်အလက်ကို ဖျက်မှာသေချာလား?")) {
        personnel.splice(index, 1);
        saveData();
        renderTable();
    }
};

dataForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newData = {
        id: document.getElementById("f_id").value.trim(),
        rank: document.getElementById("f_rank").value.trim(),
        name: document.getElementById("f_name").value.trim(),
        edu: document.getElementById("f_edu").value.trim(),
        dob: document.getElementById("f_dob").value,
        join: document.getElementById("f_join").value,
        rankDate: document.getElementById("f_rankDate").value,
        arrive: document.getElementById("f_arrive").value,
        gender: document.getElementById("f_gender").value,
        height: document.getElementById("f_height").value.trim(),
        blood: document.getElementById("f_blood").value.trim(),
        nrc: document.getElementById("f_nrc").value.trim(),
        address: document.getElementById("f_address").value.trim(),
    };

    if (editIndex === -1) {
        personnel.push(newData);
    } else {
        personnel[editIndex] = newData;
    }
    saveData();
    renderTable();
    modal.classList.remove("active");
});

cancelBtn.addEventListener("click", () => modal.classList.remove("active"));

// ===== Search =====
searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase();
    const filtered = personnel.filter(p =>
        (p.name || "").toLowerCase().includes(q) ||
        (p.id || "").toLowerCase().includes(q) ||
        (p.rank || "").toLowerCase().includes(q)
    );
    renderTable(filtered);
});

// ===== Save Data =====
function saveData() {
    localStorage.setItem("aeb5_personnel", JSON.stringify(personnel));
}

// ===== Export CSV =====
exportBtn.addEventListener("click", () => {
    if (personnel.length === 0) {
        alert("Export လုပ်ဖို့ Data မရှိသေးပါ။");
        return;
    }
    const headers = ["စဉ်","အမှတ်","အဆင့်","အမည်","ပညာရပ်","မွေးသက္ကရာဇ်","အသက်","တပ်ဝင်ရက်","လုပ်သက်","အဆင့်ရရက်","အဆင့်သက်","ပထမ","ဒုတိယ","တတိယ","စတုတ္ထ","ပဉ္စမ","စုံ/မ","အရပ်","သွေး","နိုင်ငံသားစိစစ်ရေးကတ်","နေရပ်လိပ်စာ"];
    const rows = personnel.map((p, i) => [
        i + 1, p.id, p.rank, p.name, p.edu, p.dob, calcAge(p.dob),
        p.join, calcService(p.join), p.rankDate, calcService(p.rankDate),
        addDays(p.rankDate, 730), addDays(p.rankDate, 1461), addDays(p.rankDate, 2191),
        addDays(p.rankDate, 2922), addDays(p.rankDate, 3652),
        p.gender, p.height, p.blood, p.nrc, p.address
    ]);

    let csvContent = "\uFEFF" + headers.join(",") + "\n";
    rows.forEach(row => {
        csvContent += row.map(v => `"${(v || "").toString().replace(/"/g, '""')}"`).join(",") + "\n";
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `AEB-5_Strength_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
});

// ===== Initial Render =====
renderTable();
