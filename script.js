let vendas = [];
let contadorId = 1;

const form = document.getElementById('formVendas');
const tabela = document.getElementById('tabelaVendas');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const vendedor = document.getElementById('vendedor').value;
  const valor = parseFloat(document.getElementById('valor').value);

  if (!vendedor || isNaN(valor)) {
    alert("Preencha corretamente!");
    return;
  }

  const desconto = valor * 0.10;
  const valorFinal = valor - desconto;

  const venda = {
    id: contadorId++,
    vendedor,
    valor,
    desconto,
    valorFinal,
    data: new Date().toLocaleString()
  };

  vendas.push(venda);
  atualizarTabela();
  form.reset();
});

function atualizarTabela() {
  tabela.innerHTML = "";

  vendas.forEach(venda => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${venda.id}</td>
      <td>${venda.vendedor}</td>
      <td>R$ ${venda.valor.toFixed(2)}</td>
      <td>R$ ${venda.desconto.toFixed(2)}</td>
      <td>R$ ${venda.valorFinal.toFixed(2)}</td>
      <td>${venda.data}</td>
      <td>
        <button onclick="removerVenda(${venda.id})">Remover</button>
      </td>
    `;

    tabela.appendChild(row);
  });
}

function removerVenda(id) {
  vendas = vendas.filter(v => v.id !== id);
  atualizarTabela();
}