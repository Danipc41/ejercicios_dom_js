//1
const coches = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ul = document.createElement('ul');
coches.forEach(car => {
    const li = document.createElement('li');
    li.textContent = car;
    ul.appendChild(li);
});
document.body.appendChild(ul);
//2 
const removeMe = document.querySelector('.fn-remove-me');
if (removeMe) {
    removeMe.remove();
}
//3
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const divhere = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement('ul');
cars.forEach(car => {
    const li =document.createElement('li')
    li.textContent = car;
    ulCars.appendChild(li);
});
divhere.appendChild(ulCars);
4//
const countriesfoto = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'}, 
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];
const divArrays = [];
countriesfoto.forEach((country, index) => {
    const div = document.createElement('div');
    const h4 = document.createElement('h4');
    h4.textContent = country.title;
    const img = document.createElement('img');
    img.src = country.imgUrl;
    div.appendChild(h4);
    div.appendChild(img);
    //6
    const botonborrar = document.createElement('button');
    botonborrar.textContent = 'borrar';
    botonborrar.addEventListener('click', () => {
        div.remove();
    });
    div.appendChild(botonborrar);
    document.body.appendChild(div);
    divArrays.push(div);
});
5//
const borrarultimo = document.createElement('button');
borrarultimo.textContent = 'borrar ultimo';
borrarultimo.addEventListener('click', () => {
    if (divArrays.length > 0)  {
        const ultimodiv = divArrays.pop();
        ultimodiv.remove();
    }
    else {
        alert('no hay nada q borrar');
    }
});
document.body.appendChild(borrarultimo);
