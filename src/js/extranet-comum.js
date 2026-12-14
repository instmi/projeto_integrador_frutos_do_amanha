// Interações locais do protótipo, sem transmissão de dados.
for (const form of document.querySelectorAll('#supporter-form, #volunteer-form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    alert('Demonstração: os dados não foram enviados. O cadastro depende de integração com o servidor.');
  });
}
for (const button of document.querySelectorAll('[data-destination]')) {
  button.addEventListener('click', () => location.assign(button.dataset.destination));
}
