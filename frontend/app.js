// app.js
// เรียกใช้ API ของ libbook-api ผ่าน fetch — CRUD เต็มรูปแบบ
const API_BASE = "http://localhost:3000/api/books";

const form = document.getElementById("book-form");
const idInput = document.getElementById("book-id");
const isbnInput = document.getElementById("isbn");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const categoryInput = document.getElementById("category");
const yearInput = document.getElementById("year");
const statusInput = document.getElementById("status");
const submitBtn = document.getElementById("submit-btn");
const bookList = document.getElementById("book-list");

async function fetchBooks() {
  const res = await fetch(API_BASE);
  const books = await res.json();
  renderBooks(books);
}

function renderBooks(books) {
  bookList.innerHTML = "";
  books.forEach((book) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${book.isbn}</td>
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.category ?? ""}</td>
      <td>${book.year ?? ""}</td>
      <td>${book.status}</td>
      <td>
        <button class="action" data-action="edit" data-id="${book.id}">แก้ไข</button>
        <button class="action" data-action="delete" data-id="${book.id}">ลบ</button>
      </td>
    `;
    bookList.appendChild(tr);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    isbn: isbnInput.value,
    title: titleInput.value,
    author: authorInput.value,
    category: categoryInput.value,
    year: yearInput.value ? Number(yearInput.value) : null,
    status: statusInput.value,
  };

  const id = idInput.value;
  const url = id ? `${API_BASE}/${id}` : API_BASE;
  const method = id ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json();
    alert("เกิดข้อผิดพลาด: " + JSON.stringify(err.errors || err.error));
    return;
  }

  resetForm();
  fetchBooks();
});

bookList.addEventListener("click", async (e) => {
  const btn = e.target.closest("button.action");
  if (!btn) return;
  const id = btn.dataset.id;

  if (btn.dataset.action === "delete") {
    if (!confirm("ยืนยันการลบหนังสือเล่มนี้?")) return;
    await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    fetchBooks();
  }

  if (btn.dataset.action === "edit") {
    const res = await fetch(`${API_BASE}/${id}`);
    const book = await res.json();
    idInput.value = book.id;
    isbnInput.value = book.isbn;
    titleInput.value = book.title;
    authorInput.value = book.author;
    categoryInput.value = book.category ?? "";
    yearInput.value = book.year ?? "";
    statusInput.value = book.status;
    submitBtn.textContent = "บันทึกการแก้ไข";
  }
});

function resetForm() {
  form.reset();
  idInput.value = "";
  submitBtn.textContent = "เพิ่มหนังสือ";
}

fetchBooks();