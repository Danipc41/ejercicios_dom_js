//1
const diVacio = document.createElement('div');
document.body.appendChild(diVacio);
//2
const divConP = document.createElement('div');
const pendiv = document.createElement('p');
divConP.appendChild(pendiv);
document.body.appendChild(divConP);
//3
const divWith6P = document.createElement('div');
for (let i = 0; i < 6; i++) {
    const newP = document.createElement('p');
    divWith6P.appendChild(newP);
}
document.body.appendChild(divWith6P);
//4
const pcontext = document.createElement("p");
pcontext.textContent = 'Soy dinamico!';
document.body.appendChild(pcontext);
5//
const h2text = document.querySelector('h2.fn-insert-here');
h2text.textContent = 'Wubba Lubba dub dub';
6//
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ul = document.createElement('ul');
apps.forEach(app => {
    const li = document.createElement('li');
    li.textContent = app;
    ul.appendChild(li);
});
document.body.appendChild(ul);
7//
const quitar = document.querySelectorAll('.fn-remove-me');
quitar.forEach(element => element.remove());
8//
const todosDiv = document.querySelectorAll('body > div');
const pV = document.createElement('p');
pV.textContent = 'Voy en medio!';
todosDiv[1].after(pV);
9//
const Divhere = document.querySelectorAll('div.fn-insert-here');
Divhere.forEach(dh => {
    const ph = document.createElement('p');
    ph.textContent = 'Voy dentri!';
    dh.appendChild(ph);
});