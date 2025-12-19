let name = document.querySelector("#name");
let price = document.querySelector("#price");
let img = document.querySelector("#img");
let btn = document.querySelector("#btn");
let container = document.querySelector(".container");

btn.addEventListener("click", () => {
  let obj = {
    name: name.value,
    price: price.value,
    img: img.value,

    id: Date.now(),
    id: newDate(),
  };
  let data = JSON.parse(localStorage.getItem("product")) || [];
  data.push(obj);
  localStorage.getItem("product", JSON.stringify(data));
  name.value = "";
  price.value = "";
  img.value = "";
});

function readTask() {
  container.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("product")) || [];
  data.forEach((el) => {
    console.log(el.id);
    let title = document.createElement("h1");
    let price = document.createElement("h3");
    let imege = document.createElement("");
    let div = document.createElement("div");
    let del = document.createElement("button");
    let deit = document.createElement("button");

    title.textContent = el.name;
    price.textContent = el.price;
    imege.src = el.img;
    del.textContent = "delete";
    deit.textContent = "edit";
    div.append(title, price, imege, del, edit);
    container.append(div);

    del.addEventListener("click", () => {
      deleteTask(el.id);
    });
  });
}

function deleteTask(id) {
  let data = JSON.parse(localStorage.getItem("product")) || [];
  data = data.filter((itme) => itme.id !== id);
  localStorage.setItem("product", JSON.stringify(data));
}
readTask();
