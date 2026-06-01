// ===================================
// VARIABLES GLOBALES
// ===================================

const API_URL = "http://localhost:3000/products";

let products = [];

// ===================================
// ELEMENTOS DEL DOM
// ===================================

const productForm = document.getElementById("productForm");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productList = document.getElementById("productList");
const message = document.getElementById("message");
const syncBtn = document.getElementById("syncBtn");

// ===================================
// LOCAL STORAGE
// ===================================

function saveLocalStorage() {

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );
}

function loadLocalStorage() {

    const data = localStorage.getItem("products");

    if (data) {

        products = JSON.parse(data);

        renderProducts();
    }
}

// ===================================
// MENSAJES
// ===================================

function showMessage(text, color) {

    message.textContent = text;
    message.style.color = color;

    setTimeout(() => {

        message.textContent = "";

    }, 3000);
}

// ===================================
// RENDERIZAR PRODUCTOS
// ===================================

function renderProducts() {

    productList.innerHTML = "";

    products.forEach((product, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>
                ${product.name} - $${product.price}
            </span>
        `;

        // BOTÓN EDITAR
        const updateBtn =
            document.createElement("button");

        updateBtn.textContent = "Editar";
        updateBtn.classList.add("update-btn");

        updateBtn.addEventListener("click", () => {

            updateProduct(index);

        });

        // BOTÓN ELIMINAR
        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent = "Eliminar";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", () => {

            deleteProduct(index);

        });

        li.appendChild(updateBtn);
        li.appendChild(deleteBtn);

        productList.appendChild(li);
    });
}

// ===================================
// AGREGAR PRODUCTO (POST)
// ===================================

productForm.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const name = productName.value.trim();
        const price = Number(productPrice.value);

        // VALIDACIONES
        if (!name || price <= 0) {

            showMessage(
                "Datos inválidos",
                "red"
            );

            return;
        }

        const newProduct = {
            name,
            price
        };

        try {

            const response = await fetch(
                API_URL,
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json"
                    },
                    body: JSON.stringify(
                        newProduct
                    )
                }
            );

            const data =
                await response.json();

            // Guardar producto con ID
            products.push(data);

            saveLocalStorage();
            renderProducts();

            console.log(
                "POST exitoso:",
                data
            );

            showMessage(
                "Producto agregado",
                "green"
            );

            productForm.reset();

        } catch (error) {

            console.error(
                "Error POST:",
                error
            );

            showMessage(
                "Error al agregar producto",
                "red"
            );
        }
    }
);

// ===================================
// ELIMINAR PRODUCTO (DELETE)
// ===================================

async function deleteProduct(index) {

    const product = products[index];

    try {

        const response = await fetch(
            `${API_URL}/${product.id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {

            throw new Error(
                "Error al eliminar"
            );
        }

        products.splice(index, 1);

        saveLocalStorage();
        renderProducts();

        console.log(
            "DELETE exitoso"
        );

        showMessage(
            "Producto eliminado",
            "green"
        );

    } catch (error) {

        console.error(
            "Error DELETE:",
            error
        );

        showMessage(
            "Error al eliminar",
            "red"
        );
    }
}

// ===================================
// ACTUALIZAR PRODUCTO (PUT)
// ===================================

async function updateProduct(index) {

    const product = products[index];

    const newName = prompt(
        "Nuevo nombre:",
        product.name
    );

    const newPrice = prompt(
        "Nuevo precio:",
        product.price
    );

    if (
        !newName ||
        Number(newPrice) <= 0
    ) {
        return;
    }

    const updatedProduct = {

        ...product,

        name: newName,

        price: Number(newPrice)
    };

    try {

        const response = await fetch(
            `${API_URL}/${product.id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body: JSON.stringify(
                    updatedProduct
                )
            }
        );

        const data =
            await response.json();

        products[index] = data;

        saveLocalStorage();
        renderProducts();

        console.log(
            "PUT exitoso:",
            data
        );

        showMessage(
            "Producto actualizado",
            "green"
        );

    } catch (error) {

        console.error(
            "Error PUT:",
            error
        );

        showMessage(
            "Error al actualizar",
            "red"
        );
    }
}

// ===================================
// OBTENER PRODUCTOS (GET)
// ===================================

async function getProducts() {

    try {

        const response =
            await fetch(API_URL);

        const data =
            await response.json();

        products = data;

        saveLocalStorage();

        renderProducts();

        console.log(
            "GET exitoso:",
            data
        );

        showMessage(
            "Productos cargados desde API",
            "green"
        );

    } catch (error) {

        console.error(
            "Error GET:",
            error
        );

        showMessage(
            "Error al obtener productos",
            "red"
        );
    }
}

// ===================================
// BOTÓN SINCRONIZAR
// ===================================

syncBtn.addEventListener(
    "click",
    getProducts
);

// ===================================
// INICIALIZACIÓN
// ===================================

loadLocalStorage();