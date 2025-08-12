// auth.js
function requireLogin() {
  if (!localStorage.getItem("loggedInUser")) {
    alert("Bạn cần đăng nhập để truy cập trang này.");
    window.location.href = "dangky.html";
  }
}

function showLoggedInUser() {
  const username = localStorage.getItem("loggedInUser") || "Hội viên";
  document.getElementById("usernameDisplay").textContent = username;
}

function logout() {
  if (confirm("Bạn có chắc chắn muốn đăng xuất không?")) {
    localStorage.removeItem("loggedInUser");
    window.location.href = "dangky.html";
  }
}
