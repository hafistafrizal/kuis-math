let skor = 0        // Score Pemain
let sisaWaktu = 0   // Waktu Pemain
let jawabanUser     // Jawaban dari user
let jawabanBenar    // Jawaban yang Benar
let mesinWaktu      
let alarmText

let modePapan = "result"
let levelSekarang = 1

// Tangkap Parameter dari URL
const querySring = window.location.search
const parameter = new URLSearchParams(querySring)

const jenisOperasi = parameter.get("jenis-operasi")
const speedTimer   = parameter.get("speed-timer")
const batasAngka   = Number(parameter.get("angka-level")) || 1
const namaUser     = String(parameter.get("nama-user"))
const modeKuis     = String(parameter.get("mode-kuis"))

const layarKuis     = document.getElementById("layar-kuis")     
const layarJawaban  = document.getElementById("jawaban-layar")  
const areaSoal      = document.getElementById("area-soal")      
const areaJawaban   = document.getElementById("area-jawaban")   
const pesanTengah   = document.getElementById("pesan-tengah")  
const papanWaktu    = document.getElementById("papan-waktu")    
const papanSkor     = document.getElementById("papan-skor")     
const indikatorSkor = document.getElementById("indikator-skor") 
const buttonGenerate = document.getElementById("generate-kuis") 
const buttonAksi    = document.getElementById("grub-aksi")      
const nilaiJawaban  = document.getElementById("jawaban-user")

const layarResult = document.getElementById("layar-result")
const layarLeaderboard = document.getElementById("layar-leaderboard")



// console.log(layarResult)




if(document.getElementById("area-kuis")){
    inisialisasiGames() // Check Operasi dan Mode games
}




function inisialisasiGames() {
    if (speedTimer == "slow") sisaWaktu = 15
    else if (speedTimer == "medium") sisaWaktu = 10
    else if (speedTimer == "fast") sisaWaktu = 5
    else sisaWaktu = 10

    document.getElementById("level-game").innerText = batasAngka 
    papanWaktu.innerText = sisaWaktu + " Detik"
    document.getElementById("nama-user").innerText = namaUser

    // CHECK OPERASI
    if (jenisOperasi == "penjumlahan"){
        document.getElementById("header-operasi").innerText = "Penjumlahan"
        document.getElementById("operasi").innerText = "+"
    } else if (jenisOperasi == "pengurangan") {
        document.getElementById("header-operasi").innerText = "Pengurangan"
        document.getElementById("operasi").innerText = "-"
    } else if (jenisOperasi == "perkalian") {
        document.getElementById("header-operasi").innerText = "Perkalian"
        document.getElementById("operasi").innerText = "x"
    } else if (jenisOperasi == "pembagian") {
        document.getElementById("header-operasi").innerText = "Pembagian"
        document.getElementById("operasi").innerText = "/"
    }

    // EVENT LISTENER
    if(document.getElementById("area-jawaban")) {
        nilaiJawaban.addEventListener('input', function(event) {
            layarJawaban.innerText = event.target.value
        })
    }
}


// Timer per Detik
function mulaiTimer() {
    // inisialisasiGames()
    papanWaktu.innerText = sisaWaktu + " Detik"
    // let textPeringatan = "WAKTU PENGERJAAN SUDAH HABIS"
    
    mesinWaktu = setInterval(function() {
    sisaWaktu = sisaWaktu - 1
    papanWaktu.innerText = sisaWaktu + " Detik"
        
    if (sisaWaktu <= 0) {
        // document.getElementById("nilai1").innerText = "0"
        // document.getElementById("nilai2").innerText = "0"
        
        // layarJawaban.innerText = "?"
        // buttonGenerate.style.display = "inline-block"
        // buttonAksi.style.display = "none"
        
        clearInterval(mesinWaktu)

        localStorage.setItem("skor_terakhir", skor)
        localStorage.setItem("nama_terakhir", namaUser)
        localStorage.setItem("level_terakhir", batasAngka)

        let skorLama = Number(localStorage.getItem("skor_tertinggi")) || 0

        if(skor > skorLama) {
            localStorage.setItem("skor_tertinggi", skor)
        }
        
        window.location.href = "./rank.html"
        }
    }, 1000)
}

if(document.getElementById("layar-result")) {
    tampilLeaderboard()
}


function hitungJawaban() {
    let angkaKe1 = Number(document.getElementById("nilai1").innerText)
    let angkaKe2 = Number(document.getElementById("nilai2").innerText)

    if(jenisOperasi == "penjumlahan") jawabanBenar = angkaKe1 + angkaKe2
    else if(jenisOperasi == "pengurangan") jawabanBenar = angkaKe1 - angkaKe2
    else if(jenisOperasi == "perkalian") jawabanBenar = angkaKe1 * angkaKe2
    else if(jenisOperasi == "pembagian") jawabanBenar = angkaKe1 / angkaKe2
}
    

function pilihanGanda() {
    let pilihJawaban = []
    let angkaPalsu
    pilihJawaban.push(jawabanBenar) // Jawaban Benar masuk Array
        
    while(pilihJawaban.length < 4) {
        
        let selisihAngka = Math.floor(Math.random() * 7) - 3;
        angkaPalsu = jawabanBenar + selisihAngka
        
        if(angkaPalsu !== jawabanBenar && angkaPalsu > 0 && !pilihJawaban.includes(angkaPalsu)) {
            pilihJawaban.push(angkaPalsu)
        }
    } 
        
    // Mengacak index Array Jawaban Benar
    pilihJawaban.sort(() => Math.random() - 0.5);

    document.getElementById("aksi-1").innerText = pilihJawaban[0]
    document.getElementById("aksi-2").innerText = pilihJawaban[1]
    document.getElementById("aksi-3").innerText = pilihJawaban[2]
    document.getElementById("aksi-4").innerText = pilihJawaban[3]
}


function inputJawaban() {
    if(nilaiJawaban.value == "") return

    checkAnswer(nilaiJawaban.value)
    nilaiJawaban.value = ""
}


function buatAngkaSoal() {
    let numberRange = Math.floor(Math.random() * batasAngka) + 1    // Random Range Number
    let numberRandom = Math.floor(Math.random() * 9) + 1            // Random Number

    if(jenisOperasi == "penjumlahan") {
        if (Math.random() < 0.5) {
            document.getElementById("nilai1").innerText = numberRange
            document.getElementById("nilai2").innerText = numberRandom
        } else {
            document.getElementById("nilai1").innerText = numberRandom
            document.getElementById("nilai2").innerText = numberRange
        }

    } else if (jenisOperasi == "pengurangan") {
        if (numberRange < numberRandom) {
            document.getElementById("nilai1").innerText = numberRandom
            document.getElementById("nilai2").innerText = numberRange
        } else {
            document.getElementById("nilai1").innerText = numberRange
            document.getElementById("nilai2").innerText = numberRandom
        }

    } else if (jenisOperasi == "perkalian") {
        if (Math.random() < 0.5) {
            document.getElementById("nilai1").innerText = numberRange
            document.getElementById("nilai2").innerText = numberRandom
        } else {
            document.getElementById("nilai1").innerText = numberRandom
            document.getElementById("nilai2").innerText = numberRange
        }

    } else if (jenisOperasi == "pembagian") {
        let angkaX = numberRandom
        let angkaY = numberRange
        let hasilKali = angkaX * angkaY

        document.getElementById("nilai1").innerText = hasilKali
        document.getElementById("nilai2").innerText = angkaX
    }
}

// Generate Number
function generateKuis() {
    clearTimeout(alarmText)
    clearInterval(mesinWaktu)
    mulaiTimer()

    buttonGenerate.style.display = "none"
    areaSoal.style.display = "flex";
    areaJawaban.style.display = "block";
    pesanTengah.style.display = "none";
    
    indikatorSkor.innerText = ""
    indikatorSkor.classList.remove("text-muncul")
    buttonAksi.style.display = "block"
    
    buatAngkaSoal() // Function buat Angka Random Soal

    hitungJawaban() // Function Hitung Jawaban

    // CHECK MODE
    if(modeKuis === "pilih-jawaban") {
        document.getElementById("mode-pilihan").style.display = "block"
        document.getElementById("mode-input").style.display = "none"
        pilihanGanda()
        
    } else if(modeKuis === "input-jawaban") {
        document.getElementById("mode-input").style.display = "block"
        document.getElementById("mode-pilihan").style.display = "none"

        document.getElementById("jawaban-user").value = ""
        document.getElementById("jawaban-user").focus()
    }
}


// Layar Kuis Kedip
function kedipLayar() {
    layarKuis.style.backgroundColor = "#0f380f"
    layarKuis.style.color = "#8bac0f"

    setTimeout(function() {
        layarKuis.style.backgroundColor = ""
        layarKuis.style.color = ""
    }, 100) 
}


// Fungsi Cek Jawaban
function checkAnswer(pilihanUser) {
    let jawabanUser = Number(pilihanUser)
    layarJawaban.innerText = jawabanUser;

    // Cek Jawaban Benar atau Salah
    if(jawabanUser === jawabanBenar) {

        indikatorSkor.innerText = "+5"
        indikatorSkor.classList.add("text-muncul")

        skor += 5
        papanSkor.innerText = skor + " Skor"

        kedipLayar()

        setTimeout(function() {
            layarJawaban.innerText = "?"
            generateKuis()
        }, 600);
            
    } else {
        areaSoal.style.display = "none";
        areaJawaban.style.display = "none";
        pesanTengah.style.display = "block";
        layarJawaban.innerText = "?"

        skor -= 3
        if (skor < 0) skor = 0

        indikatorSkor.innerText = "-3"
        indikatorSkor.classList.add("text-muncul")
        papanSkor.innerText = skor + " Skor"
        layarKuis.classList.add("layar-error");

        alarmText = setTimeout(function(){
            layarKuis.classList.remove("layar-error")
            layarJawaban.innerText = "?"
            generateKuis() 
        }, 800)
    }  
}

// Fungsi Reset Form
function formReset() {
    layarJawaban.innerText = "?"
    nilaiJawaban.value = ""
}

// RECORD AND LEADERBOARD
function gantiPapan() {
    const tombol = document.getElementById("ganti-layar-papan")
    kedipLayar()

    if(modePapan === "result") {
        layarResult.style.display = "none"
        layarLeaderboard.style.display = "block"
        tombol.innerText = "Hasil"
        modePapan = "leaderboard"
    } else {
        layarResult.style.display = "block"
        layarLeaderboard.style.display = "none"
        tombol.innerText = "Peringkat"
        modePapan = "result"
    }
}

// KIRIM LEADERBOARD
function tampilLeaderboard() {
    const skorPlayer = localStorage.getItem("skor_terakhir") || 0
    const namaPlayer = localStorage.getItem("nama_terakhir") || "NO NAME"
    const rekorSkor  = localStorage.getItem("skor_tertinggi") || 0
    const levelPlayer = localStorage.getItem("level_terakhir") || 1

    document.getElementById("nama-user").innerText = namaPlayer
    document.getElementById("papan-skor").innerText = skorPlayer
    document.getElementById("papan-rekor").innerText = rekorSkor
    document.getElementById("level-game").innerText = levelPlayer

    console.log(skorPlayer)
    console.log(namaPlayer)
    console.log(rekorSkor)
    console.log(levelPlayer)

}



// Fungsi Check halaman Beranda
function validasiFormKuis() {
    const operasiKuis   = document.querySelector('input[name="jenis-operasi"]:checked')
    const speedTimer    = document.querySelector('input[name="speed-timer"]:checked')
    const modeKuis      = document.querySelector('input[name="mode-kuis"]:checked')
    
    let textPeringatan = ""
    
    if (!operasiKuis) {
        textPeringatan = "PILIH OPERASI MATEMATIKA"
    } else if(!speedTimer) {
        textPeringatan = "PILIH WAKTU PENGERJAAN"
    } else if(!modeKuis) {
        textPeringatan = "PILIH MODE KUIS"
    } 
    
    if(textPeringatan !== "") {
        document.getElementById("text-peringatan").innerText = textPeringatan
        document.getElementById("modal-peringatan").style.display = "flex"
        return false
    }
    
    return true
}


function tutupPeringatan() {
    document.getElementById("modal-peringatan").style.display = "none"
}

function kedipLayar() {
    const layar = document.getElementById("layar-kuis")

    layar.style.backgroundColor = "#0f380f"
    layar.style.color = "#8bac0f"

    setTimeout(function() {
        layar.style.backgroundColor = ""
        layar.style.color = ""
    }, 100) 
}




function tambahLevel() {
    if(levelSekarang < 10) {
        levelSekarang++
    }

    document.getElementById("angka-slider").innerText = levelSekarang
    document.getElementById("angka-level").innerText = levelSekarang
    document.getElementById("hidden-level").value = levelSekarang
    kedipLayar()
}

function kurangLevel() {
    if(levelSekarang > 1) {
        levelSekarang--
    }
    
    document.getElementById("angka-slider").innerText = levelSekarang
    document.getElementById("angka-level").innerText = levelSekarang
    document.getElementById("hidden-level").value = levelSekarang
    kedipLayar()
}

function gantiLayar(idTujuan, textNew) {
    document.getElementById(idTujuan).innerText = textNew
    kedipLayar()
}

// MODAL NAMA
function simpanNama() {
    const nama = document.getElementById("input-nama").value

    let textPeringatan = ""

    if(nama === "") {
        textPeringatan = "MASUKKAN NAMA ANDA"
    }

    if(textPeringatan !== "") {
        document.getElementById("text-peringatan").innerText = textPeringatan
        document.getElementById("modal-peringatan").style.display = "flex"

        return false
    }
    
    document.getElementById("nama-user").innerText = nama
    document.getElementById("hidden-nama").value = nama
    
    // Menghilangkan Modal
    document.getElementById("modal-nama").style.display = "none"

    return true
}


function backHome() {
    window.location.href = "./index.html"
}
