// Giả lập nạp dữ liệu từ data.json 
const mockData = [
    { "id": 1, "task": "Go to gym", "priority": "High", "status": "To Do" },
    { "id": 2, "task": "Read a book", "priority": "Low", "status": "Done" },
    { "id": 3, "task": "Go to market", "priority": "Medium", "status": "In Progress" },
    { "id": 4, "task": "Học bài Triết học Mác Lê-nin", "priority": "High", "status": "To Do" },
    { "id": 5, "task": "Làm bài tập lớn WinForms", "priority": "Medium", "status": "In Progress" }
];

// Hàm hiển thị danh sách ra màn hình
function renderTasks(tasks) {
    const container = document.getElementById('task-container');
    container.innerHTML = '';

    tasks.forEach(item => {
        let circleClass = 'circle-todo';
        if(item.status === 'Done') circleClass = 'circle-done';
        if(item.status === 'In Progress') circleClass = 'circle-progress';

        container.innerHTML += `
            <div class="task-item d-flex align-items-center justify-content-between">
                <div style="flex: 2;">
                    <div class="text-muted small">Task</div>
                    <div class="fw-semibold text-dark">${item.task}</div>
                </div>
                <div style="flex: 1;">
                    <div class="text-muted small">Priority</div>
                    <div class="priority-${item.priority}">${item.priority}</div>
                </div>
                <div style="flex: 1;">
                    <span class="badge bg-light text-dark px-3 py-2 rounded-3 border">${item.status}</span>
                </div>
                <div class="d-flex align-items-center gap-3">
                    <span class="${circleClass}"></span>
                    <span style="cursor:pointer;">✏️</span>
                    <span style="cursor:pointer; color: #dc3545;">🗑️</span>
                </div>
            </div>
        `;
    });
}

// Hàm đóng/mở Form Add Task
function toggleForm() {
    const formContainer = document.getElementById('add-task-form-container');
    formContainer.classList.toggle('d-none');
}

// BẮT SỰ KIỆN VALIDATE FORM (Yêu cầu Câu 2)
document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Ngăn trang bị reload
    
    const taskNameInput = document.getElementById('taskName');
    const taskNameValue = taskNameInput.value.trim();
    const feedback = document.getElementById('validationFeedback');
    
    // Kiểm tra tính hợp lệ: Không trống và không quá 100 ký tự
    if (taskNameValue === '') {
        feedback.textContent = 'Tên Task không được để trống!';
        taskNameInput.classList.add('is-invalid');
        return;
    }
    
    if (taskNameValue.length > 100) {
        feedback.textContent = 'Tên Task không được vượt quá 100 kí tự!';
        taskNameInput.classList.add('is-invalid');
        return;
    }

    // Nếu hợp lệ xóa thông báo lỗi
    feedback.textContent = '';
    taskNameInput.classList.remove('is-invalid');

    // Lấy giá trị priority được chọn
    const selectedPriority = document.querySelector('input[name="priority"]:checked').value;

    // Thêm đối tượng mới vào danh sách dữ liệu hiện tại
    const newTask = {
        id: mockData.length + 1,
        task: taskNameValue,
        priority: selectedPriority,
        status: "To Do"
    };

    mockData.push(newTask);
    renderTasks(mockData); // Cập nhật lại giao diện ngay lập tức
    
    // Reset form và đóng form
    document.getElementById('taskForm').reset();
    toggleForm();
});

// Chạy hiển thị dữ liệu ngay khi tải trang xong
window.onload = function() {
    renderTasks(mockData);
};