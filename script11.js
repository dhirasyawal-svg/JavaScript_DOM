//const close = document.querySelectorAll('.close');

//for (let i = 0; i < close.length; i++) {
  //  close[i].addEventListener('click', function(e) {
        // Perhatikan penulisan 'parentElement' (dengan huruf t di akhir)
        // Menggunakan e.target atau this lebih stabil
    //    e.target.parentElement.style.display = 'none';
      //  console.log(e);
    //});
//}

//close.forEach(function(el) {
    //el.addEvantListener('click', function(e) {
        //e.target.parentElement.style.display = 'none';
        //e.preventDefault();
   // });
//});

//const nama = document.querySelector('.nama');
//console.log(nama.nextElementSibling.nextElementSibling);





const close = document.querySelectorAll('.close');

for (let i = 0; i < close.length; i++) {
    close[i].addEventListener('click', function(e) {
        // Perhatikan penulisan 'parentElement' (dengan huruf t di akhir)
        // Menggunakan e.target atau this lebih stabil
        e.target.parentElement.style.display = 'none';
    });
}