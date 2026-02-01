// DOM Manipulation
// buat elemen baru
const pBaru = document.createElement('p');
const teksPbaru = document.createTextNode('paragraf baru');
// simpan tulisan ke dalam paragraf
pBaru.appendChild(teksPbaru);
// simpan pBaru di akhir section A
const sectionA = document.getElementById('a');
sectionA.appendChild(pBaru);



const liBaru = document.createElement('li');
const teksliBaru = document.createTextNode('Item Baru');
liBaru.appendChild(teksliBaru);

const ul = document.querySelector('section#b ul');
const li2 = ul.querySelector('li:nth-child(2)');

ul.insertBefore(liBaru, li2);


const link = document.getElementsByTagName('a')[0];

sectionA.removeChild(link);


const sectionB = document.getElementById('b');
const p4 = sectionB.querySelector('p');

const h2bBaru = document.createElement('h2');
const teksH2Baru = document.createTextNode('Judul baru!');

h2bBaru.appendChild(teksH2Baru);

sectionB.replaceChild(h2bBaru, p4);

pBaru.style.backgroundColor = 'lightgreen';
liBaru.style.backgroundColor = 'lightgreen';
h2bBaru.style.backgroundColor = 'lightgreen';