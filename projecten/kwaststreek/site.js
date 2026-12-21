// Schuif tussen de foto's voor en na.
for (const blok of document.querySelectorAll('.verschil')) {
  blok.querySelector('input').addEventListener('input', (e) => blok.style.setProperty('--x', `${e.target.value}%`));
}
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
