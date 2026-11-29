
// =====================================
// CAREER LAUNCHPAD
// Job Application Management System
// =====================================

// Get HTML elements
const applicationForm = document.getElementById("applicationForm");

const companyName = document.getElementById("companyName");
const jobRole = document.getElementById("jobRole");
const applicationDate = document.getElementById("applicationDate");
const applicationStatus = document.getElementById("applicationStatus");

const applicationList = document.getElementById("applicationList");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");

const submitBtn = document.getElementById("submitBtn");
const cancelEdit = document.getElementById("cancelEdit");
const editId = document.getElementById("editId");

// Dashboard elements
const totalApplications = document.getElementById("totalApplications");
const totalInterviews = document.getElementById("totalInterviews");
const totalSelected = document.getElementById("totalSelected");
const totalRejected = document.getElementById("totalRejected");

// =====================================
// 1. LOCAL STORAGE
// =====================================

let applications = [];

try {
    const savedData = JSON.parse(
        localStorage.getItem("careerApplications") || "[]"
    );

    if (Array.isArray(savedData)) {
        applications = savedData.filter(item =>
            item &&
            typeof item.id === "number" &&
            typeof item.company === "string" &&
            typeof item.role === "string" &&
            typeof item.date === "string" &&
            ["Applied", "Interview", "Selected", "Rejected"]
                .includes(item.status)
        );
    }
} catch (error) {
    console.error("Unable to load saved applications:", error);
}

function saveApplications() {
    localStorage.setItem(
        "careerApplications",
        JSON.stringify(applications)
    );
}

// =====================================
// 2. ADD APPLICATION
// =====================================

applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const company = companyName.value.trim();
    const role = jobRole.value.trim();
    const date = applicationDate.value;
    const status = applicationStatus.value;

    if (!company || !role || !date) {
        alert("Please fill all required fields!");
        return;
    }

    // EDIT APPLICATION
    if (editId.value !== "") {

        const id = Number(editId.value);

        const index = applications.findIndex(
            app => app.id === id
        );

        if (index !== -1) {
            applications[index] = {
                ...applications[index],
                company: company,
                role: role,
                date: date,
                status: status
            };
        }

        alert("Application updated successfully!");

    } else {

        // ADD NEW APPLICATION
        const newApplication = {
            id: Date.now(),
            company: company,
            role: role,
            date: date,
            status: status
        };

        applications.push(newApplication);

        alert("Application added successfully!");
    }

    saveApplications();
    resetForm();
    renderApplications();
    updateDashboard();

});

// =====================================
// 3. DISPLAY APPLICATIONS
// =====================================

function renderApplications() {

    applicationList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();
    const selectedFilter = filterStatus.value;

    const filteredApplications = applications.filter(app => {

        const matchesSearch =
            app.company.toLowerCase().includes(searchValue) ||
            app.role.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedFilter === "All" ||
            app.status === selectedFilter;

        return matchesSearch && matchesStatus;
    });

    filteredApplications.forEach(app => {

        const row = document.createElement("tr");

        // Use textContent to safely display user input
        const companyCell = document.createElement("td");
        companyCell.textContent = app.company;

        const roleCell = document.createElement("td");
        roleCell.textContent = app.role;

        const dateCell = document.createElement("td");
        dateCell.textContent = app.date;

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");
        statusBadge.className = "status status-" + app.status;
        statusBadge.textContent = app.status;

        statusCell.appendChild(statusBadge);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.className = "action-btn edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", function() {
            editApplication(app.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            deleteApplication(app.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(companyCell);
        row.appendChild(roleCell);
        row.appendChild(dateCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        applicationList.appendChild(row);

    });

    document.getElementById("emptyMessage").style.display =
        filteredApplications.length === 0 ? "block" : "none";
}

// =====================================
// 4. EDIT APPLICATION
// =====================================

function editApplication(id) {

    const app = applications.find(item => item.id === id);

    if (!app) return;

    companyName.value = app.company;
    jobRole.value = app.role;
    applicationDate.value = app.date;
    applicationStatus.value = app.status;

    editId.value = app.id;

    submitBtn.textContent = "Update Application";
    cancelEdit.hidden = false;

    document.getElementById("applications").scrollIntoView({
        behavior: "smooth"
    });
}

// =====================================
// 5. DELETE APPLICATION
// =====================================

function deleteApplication(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    applications = applications.filter(
        app => app.id !== id
    );

    saveApplications();
    renderApplications();
    updateDashboard();

    alert("Application deleted successfully!");
}

// =====================================
// 6. RESET FORM
// =====================================

function resetForm() {

    applicationForm.reset();
    editId.value = "";

    submitBtn.textContent = "Add Application";
    cancelEdit.hidden = true;
}

cancelEdit.addEventListener("click", resetForm);

// =====================================
// 7. SEARCH APPLICATION
// =====================================

searchInput.addEventListener("input", renderApplications);

// =====================================
// 8. FILTER APPLICATION
// =====================================

filterStatus.addEventListener("change", renderApplications);

// =====================================
// 9. UPDATE DASHBOARD
// =====================================

function updateDashboard() {

    totalApplications.textContent = applications.length;

    totalInterviews.textContent =
        applications.filter(app => app.status === "Interview").length;

    totalSelected.textContent =
        applications.filter(app => app.status === "Selected").length;

    totalRejected.textContent =
        applications.filter(app => app.status === "Rejected").length;
}

// =====================================
// 10. INTERVIEW PREPARATION
// =====================================

const studyTasks = document.querySelectorAll(".study-task");

function updateProgress() {

    const completed = document.querySelectorAll(
        ".study-task:checked"
    ).length;

    const total = studyTasks.length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progressText").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";
}

studyTasks.forEach(task => {
    task.addEventListener("change", updateProgress);
});

// =====================================
// 11. DARK / LIGHT MODE
// =====================================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    localStorage.setItem("careerTheme", isDark ? "dark" : "light");
});

// Load saved theme
const savedTheme = localStorage.getItem("careerTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light Mode";
}

// =====================================
// 12. INITIALIZE APPLICATION
// =====================================

renderApplications();
updateDashboard();
updateProgress();

console.log("Career Launchpad is running successfully!");
