// Formulieren op deze voorbeeldwebsite versturen niets.
for (const form of document.querySelectorAll('form')) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const p = document.createElement('p');
    p.className = 'gelukt';
    p.setAttribute('role', 'status');
    p.textContent = 'Dit is een voorbeeldwebsite. Je bericht is niet verstuurd.';
    form.querySelector('.gelukt')?.remove();
    form.append(p);
  });
}
