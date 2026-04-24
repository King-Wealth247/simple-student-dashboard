const STORAGE_KEY = 'studentRecords';

function parseStoredStudents() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return null;
    }
    try {
        return JSON.parse(raw);
    } catch (error) {
        console.warn('Invalid stored students data:', error);
        return null;
    }
}

function saveStoredStudents(students) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function createInitialStudents() {
    return [
        { id: 'stu-1', nat: 'IUC', name: 'Cynthia', status: 'Paid', year: '2026' },
        { id: 'stu-2', nat: 'IUC', name: 'Joan', status: 'Paid', year: '2026' },
        { id: 'stu-3', nat: 'IUC', name: 'Kevin', status: 'Partly Paid', year: '2026' },
        { id: 'stu-4', nat: 'IUC', name: 'Diana', status: 'Paid', year: '2026' }
    ];
}

function getStudents() {
    const stored = parseStoredStudents();
    if (stored === null) {
        const initial = createInitialStudents();
        saveStoredStudents(initial);
        return initial;
    }
    return Array.isArray(stored) ? stored : createInitialStudents();
}

function addStudent(student) {
    const students = parseStoredStudents();
    const next = Array.isArray(students) ? students.concat(student) : [student];
    saveStoredStudents(next);
}

function deleteStudentById(studentId) {
    const students = parseStoredStudents() || [];
    const remained = students.filter(student => student.id !== studentId);
    saveStoredStudents(remained);
    return remained;
}

function escapeHTML(value) {
    const div = document.createElement('div');
    div.textContent = value;
    return div.innerHTML;
}

function renderStudentTable() {
    const tbody = document.getElementById('student-table-body');
    if (!tbody) {
        return;
    }

    const students = getStudents();
    tbody.innerHTML = '';

    if (students.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="5" class="no-data">No students currently registered.</td>';
        tbody.appendChild(row);
        return;
    }

    students.forEach(student => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', student.id);

        row.innerHTML = `
            <td>${escapeHTML(student.nat)}</td>
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(student.status)}</td>
            <td>${escapeHTML(student.year)}</td>
            <td class="delete-action">
                <i class="fas fa-trash-can trash-can delete-student" data-id="${student.id}" title="Delete student"></i>
            </td>
        `;

        tbody.appendChild(row);
    });
}

function setupStudentPage() {
    const tbody = document.getElementById('student-table-body');
    if (!tbody) {
        return;
    }

    renderStudentTable();

    tbody.addEventListener('click', event => {
        const target = event.target;
        if (!target.classList.contains('delete-student')) {
            return;
        }

        const studentId = target.dataset.id;
        if (!studentId) {
            return;
        }

        deleteStudentById(studentId);
        renderStudentTable();
    });
}

function setupAddStudentPage() {
    const form = document.getElementById('add-student-form');
    if (!form) {
        return;
    }

    form.addEventListener('submit', event => {
        event.preventDefault();

        const nat = document.getElementById('nat').value.trim();
        const name = document.getElementById('name').value.trim();
        const statusInput = document.getElementById('status');
        const status = statusInput.options[statusInput.selectedIndex].text;
        const year = document.getElementById('year').value.trim();

        if (!nat || !name || !status || !year) {
            alert('Please complete all fields before submitting.');
            return;
        }

        const student = {
            id: `stu-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
            nat,
            name,
            status,
            year
        };

        addStudent(student);
        window.location.href = 'student.html';
    });

    const cancel = document.querySelector('.add-stud-cancel-btn');
    if (cancel) {
        cancel.addEventListener('click', () => {
            window.location.href = 'student.html';
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setupStudentPage();
    setupAddStudentPage();
});
