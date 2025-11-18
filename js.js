
        //  Kode ini memastikan bahwa semua elemen HTML sudah siap digunakan oleh JavaScript 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Untuk menampilkan hasil perhitungan, menampilkan gambar status tertentu,  
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Menyimpan URL gambar untuk 3 kondisi tampilan, normal (awal), sukses (ketika hasil berhasil dihitung), error (ketika terjadi kesalahan perhitungan)  
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Mengubah gambar statusImage sesuai dengan kondisi kalkulator 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Untuk mengatur ulang gambar status kalkulator ke kondisi normal 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Menghapus isi tampilan dan mengembalikan gambar ke kondisi normal
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Menghapus isi angka terakhir dari teks yang sedang tampil di layar kalkulator 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Menambahkan angka atau simbol yang ditekan ke layar kalkulator
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Melakukan perhitungan hasil dari layar kalkulator  
             */
            function calculateResult() {
                //  Untuk menangani kondisi ketika layar kalkulator kosong saat pengguna menekan tombol =   
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Menghapus tampilan kalkulator secara otomatis
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Mengubah tanda persen jadi pembagian 100, lalu menghitung hasil dan menyimpannya kke variabel 
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Mengganti semua tanda persen dalam teks dengan /100
                    ); 
                    
                    //  Untuk memastikan bahwa hanya hasil perhitungan yang valid (angka nyata) yang akan ditampilkan di layar, akan mengubah gambar status menjadi sukses 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Unruk memicu error secara sengaja kalau hasil perhitungan tidak valid 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Digunakan setelah terjadi error atau pesan "Sukses!", supaya layar kalkulator otomatis bersih kembali setelah beberapa saat
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Menguulangi semua tombol kalkulator yang punya class, menjalankan koda setiap kali tombol di klik, dan mengambil nilai dari atribur data-value pada tombol 
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Untuk menentukan aksi berdasarkan nilai tombol yang diklik 
                    switch(value) {
                        case 'C':
                            //  Untuk menghapus semua isi layar dan kembali ke gambar normal 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Untuk menghapus satu karakter terakhir di layar kalkulator 
                            deleteLastChar();
                            break;
                        case '=':
                            //  Untuk menghitung hasil operasi matematikan yang ada di layar 
                            calculateResult();
                            break;
                        default:
                            //  Jika status gambar sedang "Sukses" atau  " Error", bersihkan layar dulu, lalu tambahkan nilai tombol ke layar kalkulator lewat 
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //   Untuk menghubungkan keyboard dengan kalkulator
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
   