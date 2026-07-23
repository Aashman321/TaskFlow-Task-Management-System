/* =========================================================
   TaskFlow – Vanilla JavaScript Frontend Controller
   ========================================================= */

// Base REST API Endpoint URL
const API_BASE_URL = '/api/tasks';

// Global array to cache loaded tasks
let currentTasks = [];

// Load all tasks automatically when the DOM content is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    setupEventListeners();
});

/**
 * Set up event listeners for interactive UI components
 */
function setupEventListeners() {
    const toggleBtn = document.getElementById('toggleFormBtn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleForm);
    }
}

/**
 * Toggle visibility of the Task Form card
 */
function toggleForm() {
    const formSection = document.getElementById('formSection');
    const toggleBtnText = document.getElementById('toggleBtnText');
    const toggleBtnIcon = document.getElementById('toggleBtnIcon');

    if (formSection.classList.contains('hidden')) {
        formSection.classList.remove('hidden');
        toggleBtnText.textContent = 'Close Form';
        toggleBtnIcon.textContent = '✕';
    } else {
        resetForm();
    }
}

/**
 * 1. GET ALL TASKS (with optional filters)
 * Communicates with backend GET /api/tasks
 */
async function loadTasks() {
    const statusFilter = document.getElementById('filterStatus').value;
    const priorityFilter = document.getElementById('filterPriority').value;

    // Construct query parameter string
    let queryParams = [];
    if (statusFilter !== 'ALL') {
        queryParams.push(`status=${statusFilter}`);
    }
    if (priorityFilter !== 'ALL') {
        queryParams.push(`priority=${priorityFilter}`);
    }

    let url = API_BASE_URL;
    if (queryParams.length > 0) {
        url += '?' + queryParams.join('&');
    }

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const tasks = await response.json();
        currentTasks = tasks;
        
        // Render UI
        renderTasks(tasks);
        updateDashboardCounts();
    } catch (error) {
        console.error('Error loading tasks:', error);
        showAlert('Failed to connect to backend server. Make sure Spring Boot is running.', 'error');
    }
}

/**
 * Filter tasks trigger function (called by select onChange)
 */
function filterTasks() {
    loadTasks();
}

/**
 * Render task cards into the tasksContainer element
 */
function renderTasks(tasks) {
    const tasksContainer = document.getElementById('tasksContainer');
    const emptyState = document.getElementById('emptyState');
    const taskCountBadge = document.getElementById('taskCountBadge');

    // Update count badge
    taskCountBadge.textContent = `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`;

    // Clear previous items
    tasksContainer.innerHTML = '';

    // Handle Empty State
    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    // Build Task Cards
    tasks.forEach(task => {
        const card = document.createElement('div');
        card.className = 'task-card';

        // Format Due Date nicely
        const formattedDate = task.dueDate ? formatDate(task.dueDate) : 'No due date';

        // CSS class names for badges
        const statusClass = `badge-${task.status.toLowerCase()}`;
        const priorityClass = `badge-${task.priority.toLowerCase()}`;

        // Readable Label Text
        const statusLabel = task.status.replace('_', ' ');

        card.innerHTML = `
            <div class="task-card-content">
                <div class="task-card-header">
                    <h3 class="task-title">${escapeHtml(task.title)}</h3>
                    <span class="badge ${statusClass}">${statusLabel}</span>
                </div>
                <p class="task-description">${escapeHtml(task.description || 'No description provided.')}</p>
            </div>
            
            <div class="task-meta">
                <span class="badge ${priorityClass}">Priority: ${task.priority}</span>
                <span class="due-date">📅 Due: ${formattedDate}</span>
            </div>

            <div class="task-card-actions">
                <button class="btn btn-edit" onclick="editTask(${task.id})">✏️ Edit</button>
                <button class="btn btn-delete" onclick="deleteTask(${task.id})">🗑️ Delete</button>
            </div>
        `;

        tasksContainer.appendChild(card);
    });
}

/**
 * Update Dashboard summary card counters
 * Fetches all un-filtered counts for accuracy
 */
async function updateDashboardCounts() {
    try {
        // Fetch full task list without filter parameters to calculate total counts
        const response = await fetch(API_BASE_URL);
        if (!response.ok) return;

        const allTasks = await response.json();

        let total = allTasks.length;
        let pending = 0;
        let inProgress = 0;
        let completed = 0;

        allTasks.forEach(task => {
            if (task.status === 'PENDING') pending++;
            else if (task.status === 'IN_PROGRESS') inProgress++;
            else if (task.status === 'COMPLETED') completed++;
        });

        // Update DOM elements
        document.getElementById('statTotal').textContent = total;
        document.getElementById('statPending').textContent = pending;
        document.getElementById('statInProgress').textContent = inProgress;
        document.getElementById('statCompleted').textContent = completed;
    } catch (error) {
        console.error('Error updating dashboard counts:', error);
    }
}

/**
 * 2. CREATE or UPDATE TASK
 * Handles Form Submission for POST /api/tasks or PUT /api/tasks/{id}
 */
async function handleFormSubmit(event) {
    event.preventDefault();

    const taskId = document.getElementById('taskId').value;
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const priority = document.getElementById('taskPriority').value;
    const status = document.getElementById('taskStatus').value;
    const dueDate = document.getElementById('taskDueDate').value || null;

    if (!title) {
        showAlert('Task title is required!', 'error');
        return;
    }

    const taskPayload = {
        title: title,
        description: description,
        priority: priority,
        status: status,
        dueDate: dueDate
    };

    try {
        let response;
        if (taskId) {
            // Edit mode: Send PUT request
            response = await fetch(`${API_BASE_URL}/${taskId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(taskPayload)
            });
        } else {
            // Create mode: Send POST request
            response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(taskPayload)
            });
        }

        if (!response.ok) {
            throw new Error(`Server returned status: ${response.status}`);
        }

        // Reset form & refresh list
        resetForm();
        loadTasks();
        showAlert(taskId ? 'Task updated successfully!' : 'Task created successfully!', 'success');
    } catch (error) {
        console.error('Error saving task:', error);
        showAlert('Failed to save task. Please try again.', 'error');
    }
}

/**
 * 3. EDIT TASK
 * Populates form with existing task data for editing
 */
function editTask(id) {
    const task = currentTasks.find(t => t.id === id);
    if (!task) return;

    // Open form section if closed
    const formSection = document.getElementById('formSection');
    if (formSection.classList.contains('hidden')) {
        formSection.classList.remove('hidden');
        document.getElementById('toggleBtnText').textContent = 'Close Form';
        document.getElementById('toggleBtnIcon').textContent = '✕';
    }

    // Populate form fields
    document.getElementById('taskId').value = task.id;
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description || '';
    document.getElementById('taskPriority').value = task.priority;
    document.getElementById('taskStatus').value = task.status;
    document.getElementById('taskDueDate').value = task.dueDate || '';

    // Change Form Title & Submit Button text
    document.getElementById('formTitle').textContent = 'Edit Task';
    document.getElementById('submitBtn').textContent = 'Update Task';

    // Scroll smoothly to form
    formSection.scrollIntoView({ behavior: 'smooth' });
}

/**
 * 4. DELETE TASK
 * Confirms with user and sends DELETE /api/tasks/{id}
 */
async function deleteTask(id) {
    const confirmed = confirm('Are you sure you want to delete this task?');
    if (!confirmed) return;

    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`Failed to delete task. Status: ${response.status}`);
        }

        loadTasks();
        showAlert('Task deleted successfully!', 'success');
    } catch (error) {
        console.error('Error deleting task:', error);
        showAlert('Failed to delete task. Please try again.', 'error');
    }
}

/**
 * Reset form back to default "Create Task" state
 */
function resetForm() {
    document.getElementById('taskForm').reset();
    document.getElementById('taskId').value = '';
    document.getElementById('formTitle').textContent = 'Create New Task';
    document.getElementById('submitBtn').textContent = 'Create Task';

    const formSection = document.getElementById('formSection');
    formSection.classList.add('hidden');
    
    document.getElementById('toggleBtnText').textContent = 'Add Task';
    document.getElementById('toggleBtnIcon').textContent = '+';
}

/**
 * Show temporary alert message banner
 */
function showAlert(message, type = 'error') {
    const alertBox = document.getElementById('alertBox');
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    alertBox.classList.remove('hidden');

    setTimeout(() => {
        alertBox.classList.add('hidden');
    }, 4000);
}

/**
 * Utility: Format YYYY-MM-DD into readable date format (e.g. 25 July 2026)
 */
function formatDate(dateString) {
    if (!dateString) return '';
    const parts = dateString.split('-');
    if (parts.length !== 3) return dateString;

    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
    return dateObj.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

/**
 * Utility: Escape HTML characters to prevent XSS issues
 */
function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
