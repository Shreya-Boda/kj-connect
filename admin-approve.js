const tableBody = document.querySelector("#studentsTable tbody");

/* Load pending students */
async function loadPendingStudents() {
    tableBody.innerHTML = "";

    const res = await fetch("http://localhost:5000/api/admin/pending-students");
    const students = await res.json();

    if (students.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4">No pending students 🎉</td>
            </tr>
        `;
        return;
    }

    students.forEach(student => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.role}</td>
            <td>
                <button onclick="approveStudent('${student._id}', this)">
                    Approve
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

/* Approve student */
async function approveStudent(studentId, button) {
    button.innerText = "Approving...";
    button.disabled = true;

    await fetch(
        `http://localhost:5000/api/admin/approve-student/${studentId}`,
        { method: "PUT" }
    );

    // remove row instantly (UX win)
    button.closest("tr").remove();
}

/* Initial load */
loadPendingStudents();
