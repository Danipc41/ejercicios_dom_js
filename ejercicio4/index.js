//1
document.getElementById('btnToClick').addEventListener('click', (event) => {
    console.log(event);
});
//2
document.querySelector('.focus').addEventListener('focus', (event) => {
    console.log(event.target.value);
});
//3
document.querySelector('.value').addEventListener('input', (event) => {
    console.log(event.target.value);
});
//4 
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];
const ul = document.createElement('ul');
albums.forEach(album => {
    const li = document.createElement('li');
    li.textContent = album;
    ul.appendChild(li)
});
document.body.appendChild(ul);