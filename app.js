let elForm = document.querySelector(".form");
let elName = document.querySelector(".product__name");
let elPrice = document.querySelector(".product__price");
let elStock = document.querySelector(".product__stock");
let parent = document.querySelector(".parent");

let editId = null;

let url = "http://localhost:4000/products";

elForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let element = {
    title: elName.value,
    price: elPrice.value,
    stock: elStock.value,
  };

  if (editId) {
    fetch(url + `/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "Application/json",
      },
      body: JSON.stringify(element),
    })
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.log(err));
  } else {
    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "Application/json",
      },
      body: JSON.stringify(element),
    })
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.log(err));
  }
});

function fetchProducts() {
  fetch(url)
    .then((res) => res.json())
    .then((data) => renderProducts(data, parent));
}

fetchProducts();

function renderProducts(arr, parent) {
  parent.innerHTML = "";
  arr.forEach((el, index) => {
    parent.insertAdjacentHTML(
      "beforeend",
      `
               <tr>
            <td>${index + 1}</td>
            <td>${el.title}</td>
            <td>${el.price} $</td>
            <td>${el.stock}</td>
            <td data-id = ${el.id}>
                <i class="bi bi-trash3"></i>
                <i class="bi bi-pencil-square"></i>
            </td>
          </tr>
            
            `
    );
  });
}

parent.addEventListener("click", (e) => {
  // bosilgan elementga teng
  let btn = e.target.closest(".bi-trash3");
  let edit = e.target.closest(".bi-pencil-square");
  if (btn) {
    let id = btn.parentElement.dataset.id;
    fetch(url + `/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "Application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        fetchProducts();
      })
      .catch((err) => console.log(err));
  }

  if (edit) {
    editId = edit.parentElement.dataset.id;

    fetch(url + `/${editId}`)
      .then((res) => res.json())
      .then((data) => {
        (elName.value = data.title),
          (elStock.value = data.stock),
          (elPrice.value = data.price);
      });
  }
});
