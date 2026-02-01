//const p3 = document.querySelector('.p3');

//function ubahWarnaP2(){
    //p2.style.backgroundColor = 'lightblue';
//}
//function ubahWarnaP3(){
    //p3.style.backgroundColor = 'lightblue';
//}

//const p2 = document.querySelector('.p2');
//p2.onclick = ubahWarnaP2;

//const p4 = document.querySelector('.p4');
//p4.addEventListener('click', function() {
    //const liBaru = document.createTextNode('section#b ul');
    //const teksLiBaru = document.createTextNode('item baru');
    //liBaru.appendChild('teksLiBaru');
    //ul.appendChild(liBaru);
//});


const p3 = document.querySelector('.p3');
//p3.onclick = function() {
    //p3.computedStyleMap.backgroundColor = 'lightblue';
//}
//p3.onclick =function() {
    //p3.computedStyleMap.color = 'red';
//}
p3.addEventListener('mouseenter', function() {
    p3.style.backgroundColor = 'lightblue';
});
p3.addEventListener('mouseenter', function() {
    p3.style.backgroundColor = 'lightgreen';
});