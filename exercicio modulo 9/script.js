const urlPrincipal = "https://crudcrud.com/api/d3880542b13743f5a4173970f8962ff0";

const form = document.getElementById('formCliente');
const listaUl = document.getElementById('listaClientes');

// --- FUNÇÃO 1: LISTAR (GET) ---
function listarClientes() {
    fetch(urlPrincipal)
        .then(res => res.json())
        .then(clientes => {
            listaUl.innerHTML = ""; // Limpa a lista antes de mostrar
            clientes.forEach(cliente => {
                listaUl.innerHTML += `
                    <li>
                        ${cliente.nome} (${cliente.email})
                        <button onclick="excluirCliente('${cliente._id}')">❌</button>
                    </li>
                `;
            });
        });
}

// --- FUNÇÃO 2: CADASTRAR (POST) ---
form.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Impede o site de dar F5 sozinho

    const novoCliente = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value
    };

    fetch(urlPrincipal, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoCliente)
    })
    .then(() => {
        form.reset(); // Limpa os campos
        listarClientes(); // Atualiza a lista na tela
    });
});

// --- FUNÇÃO 3: EXCLUIR (DELETE) ---
function excluirCliente(id) {
    fetch(`${urlPrincipal}/${id}`, {
        method: "DELETE"
    })
    .then(() => listarClientes()); // Atualiza a lista após apagar
}

// Inicia o site já buscando quem está cadastrado
listarClientes();