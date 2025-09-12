let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
let editIndex = null;

// Salvar no localStorage
function salvarUsuarios() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// CREATE
function createUser(nome, email) {
  usuarios.push({ nome, email });
  salvarUsuarios();
  window.location.href = "index.html";
}

// READ
function renderTabela() {
  const tabela = document.getElementById("tabela-corpo");
  tabela.innerHTML = "";
  usuarios.forEach((user, index) => {
    tabela.innerHTML += `
      <tr>
        <td>${user.nome}</td>
        <td>${user.email}</td>
        <td>
          <button class="btn-edit" onclick="goToUpdate(${index})">Editar</button>
          <button class="btn-delete" onclick="deleteUser(${index})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

// UPDATE
function goToUpdate(index) {
  localStorage.setItem("editIndex", index);
  window.location.href = "update.html";
}

function updateUser(nome, email) {
  let index = localStorage.getItem("editIndex");
  usuarios[index] = { nome, email };
  salvarUsuarios();
  localStorage.removeItem("editIndex");
  window.location.href = "index.html";
}

// DELETE
function deleteUser(index) {
  usuarios.splice(index, 1);
  salvarUsuarios();
  renderTabela();
}
