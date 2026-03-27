const container = document.getElementById("toast-container");

let queue = [];
let activeToasts = 0;
const MAX_TOAST = 4;

// Gọi khi bấm nút
function showToast(type, message) {
  const toastData = { type, message };

  if (activeToasts < MAX_TOAST) {
    renderToast(toastData);
  } else {
    queue.push(toastData);
  }
}

// Tạo toast
function renderToast({ type, message }) {
  activeToasts++;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  toast.innerHTML = `
    <span>${message}</span>
    <span class="close">&times;</span>
  `;

  container.appendChild(toast);

  let timeout = setTimeout(() => removeToast(toast), 4000);

  toast.querySelector(".close").onclick = () => {
    clearTimeout(timeout);
    removeToast(toast);
  };
}

// Xóa toast
function removeToast(toast) {
  toast.classList.add("hide");

  setTimeout(() => {
    toast.remove();
    activeToasts--;

    // Hiển thị toast tiếp theo nếu có
    if (queue.length > 0) {
      const next = queue.shift();
      renderToast(next);
    }
  }, 400);
}s