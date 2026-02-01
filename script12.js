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
       // e.target.parentElement.style.display = 'none';
        //e.preventDefault();
        //e.stopPropagation();
    //});
//});

//const cards = document.querySelectorAll('.card');

//cards.forEach(function(card) {
    //card.addEventListener('click', function(e) {
       // alert('ok');
   // });
//}); 



const container = document.querySelector('.container');

container.addEventListener('click', function(e) {
    if( e.target.className == 'close' ) {
        e.target.parentElement.style.display = 'none';
        e.preventDefault();
    };
});


















