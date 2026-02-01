function getPilihanKomputer() {
    const comp = Math.random();
    if( comp < 0.34 ) return 'gajah';
    if( comp >= 0.34 && comp < 0.67 ) return 'orang';
    return 'semut';
}

function getHasil(comp, player) {
    if( player == comp ) return 'SERI!';
    if( player == 'gajah' ) return ( comp == 'orang' ) ? 'MENANG!' : 'KALAH!';
    if( player == 'orang' ) return ( comp == 'gajah' ) ? 'KALAH!' : 'MENANG!';
    if( player == 'semut' ) return ( comp == 'orang' ) ? 'KALAH!' : 'MENANG!';
}

function putar() {
    const imgKomputer = document.querySelector('.img-komputer');
    const gambar = ['gajah', 'semut', 'orang'];
    let i = 0;
    const waktuMulai = new Date().getTime();
    
    // Perbaikan: Simpan interval ke variabel agar bisa di-clear
    const interval = setInterval(function() {
        if( new Date().getTime() - waktuMulai > 1000 ) {
            clearInterval(interval); // Perbaikan sintaks clearInterval
            return;
        }
        // Perbaikan: Hapus 'img/' jika gambar tidak di dalam folder
        // Sesuaikan ekstensi file (contoh: semuanya .png)
        imgKomputer.setAttribute('src', gambar[i++] + '.png');
        if( i == gambar.length ) i = 0;
    }, 100);
}

const pilihan = document.querySelectorAll('li img');
pilihan.forEach(function(pil) {
    pil.addEventListener('click', function() {
        const pilihanKomputer = getPilihanKomputer();
        const pilihanPlayer = pil.className;
        const hasil = getHasil(pilihanKomputer, pilihanPlayer);

        putar(); 

        setTimeout(function() {
            const imgKomputer = document.querySelector('.img-komputer');
            // Perbaikan: Hapus 'img/' jika gambar tidak di dalam folder
            imgKomputer.setAttribute('src', pilihanKomputer + '.png');

            const info = document.querySelector('.info');
            info.innerHTML = hasil;
        }, 1000);
    });
});