
const button = document.querySelector('button');
button.addEventListener('click', () => {
    const p = document.querySelector('.Message');
    p.innerHTML = "Merci pour votre visite ! L’intelligence artificielle est un domaine passionnant, et je suis prêt à m’y investir pleinement";
    document.querySelector('footer').appendChild(p);
});