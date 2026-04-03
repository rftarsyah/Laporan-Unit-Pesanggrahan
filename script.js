// --- FITUR BARU: Menghitung Grup dan Hari secara Otomatis ---
function updateJadwal() {
    const inputTanggal = document.getElementById('tanggal').value;
    if (!inputTanggal) return;

    const dateObj = new Date(inputTanggal);
    
    // 1. Tentukan Nama Hari
    const namaHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    document.getElementById('hari').value = namaHari[dateObj.getDay()];

    // 2. Logika Siklus Shift Piket
    // Karena 3 April 2026 adalah Grup C, maka 4 April 2026 adalah awal Grup A.
    const tanggalReferensiA = new Date('2026-04-04'); 
    
    // Hitung selisih hari antara tanggal yang dipilih dengan tanggal referensi
    const selisihWaktu = dateObj.getTime() - tanggalReferensiA.getTime();
    const selisihHari = Math.floor(selisihWaktu / (1000 * 60 * 60 * 24));

    // Rumus Modulo (sisa bagi) untuk mencari siklus ke 0, 1, atau 2
    // Rumus ini aman walaupun pengguna memilih tanggal mundur (negatif)
    const siklus = ((selisihHari % 3) + 3) % 3;

    let grupPiket = "";
    if (siklus === 0) grupPiket = "A";
    else if (siklus === 1) grupPiket = "B";
    else if (siklus === 2) grupPiket = "C";

    document.getElementById('grup').value = grupPiket;
}

// Menjalankan fungsi otomatis saat aplikasi pertama kali dibuka
window.onload = function() {
    const today = new Date();
    // Membentuk format YYYY-MM-DD agar kalender terisi otomatis tanggal hari ini
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    
    document.getElementById('tanggal').value = `${yyyy}-${mm}-${dd}`;
    updateJadwal(); // Langsung eksekusi pencarian jadwal hari ini
};

// --- LOGIKA FORM LAPORAN YANG SEBELUMNYA ---

function tambahKeterangan() {
    const container = document.getElementById('keterangan-container');
    const html = `
        <div class="keterangan-item inline-group">
            <input type="number" class="ket-jml" placeholder="Jml">
            <input type="text" class="ket-status" placeholder="Status (Sakit/Cuti)">
            <input type="text" class="ket-nama" placeholder="Nama">
            <input type="text" class="ket-detail" placeholder="Ket Tambahan">
            <button type="button" onclick="this.parentElement.remove()" style="background:#e53935; width:auto; margin-top:5px; padding:8px;">X</button>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', html);
}

function generateLaporan() {
    const formatStatus = (statusId, ketId) => {
        let status = document.getElementById(statusId).value;
        let ket = document.getElementById(ketId).value;
        return ket ? `${status} (${ket})` : status;
    };

    // Ambil Data Header yang Otomatis
    let grup = document.getElementById('grup').value;
    let hari = document.getElementById('hari').value;
    
    // Ubah format tanggal YYYY-MM-DD menjadi format teks Indonesia (misal: 1 April 2026)
    let tanggalInput = document.getElementById('tanggal').value;
    let dateObj = new Date(tanggalInput);
    const namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    let tanggalFormatOutput = `${dateObj.getDate()} ${namaBulan[dateObj.getMonth()]} ${dateObj.getFullYear()}`;

    // Logika Motor Tempel
    let mt1 = document.getElementById('mt_1').value;
    let mt2 = document.getElementById('mt_2').value;
    let outputMotorTempel = "";
    if (mt1 === 'Baik' && mt2 === 'Baik') {
        outputMotorTempel = "Dalam Kondisi Baik";
    } else if (mt1 === 'Rusak' && mt2 === 'Rusak') {
        outputMotorTempel = "Dalam Kondisi Rusak";
    } else {
        outputMotorTempel = "- 1 dalam kondisi baik\n- 1 dalam kondisi rusak";
    }

    // Logika Rincian Personil (ASN/CPNS/PJLP)
    let asn = document.getElementById('pers_asn').value;
    let cpns = document.getElementById('pers_cpns').value;
    let pjlp = document.getElementById('pers_pjlp').value;
    let rincianArr = [];
    if (asn) rincianArr.push(`${asn} ASN`);
    if (cpns) rincianArr.push(`${cpns} CPNS`);
    if (pjlp) rincianArr.push(`${pjlp} PJLP`);
    let stringRincian = rincianArr.length > 0 ? `\n( terdiri dari ${rincianArr.join(' ')} )` : '';

    // Logika Keterangan Personil Dinamis
    let ketItems = document.querySelectorAll('.keterangan-item');
    let ketArr = [];
    ketItems.forEach(item => {
        let jml = item.querySelector('.ket-jml').value;
        let status = item.querySelector('.ket-status').value;
        let nama = item.querySelector('.ket-nama').value;
        let detail = item.querySelector('.ket-detail').value;
        if (jml || status || nama || detail) {
            ketArr.push(`${jml} personil ${status} atas nama ${nama} ${detail}`.trim());
        }
    });
    let stringKeterangan = ketArr.length > 0 ? ketArr.join(', ') : '-';

    // Rangkai Teks Laporan
    let laporan = `*SUDIN PENANGGULANGAN KEBAKARAN DAN PENYELAMATAN KOTA ADMINISTRASI JAKARTA SELATAN*
*SEKTOR X KEC PESANGGRAHAN KOTA ADM. JAKARTA SELATAN* 
*Izin melaporkan pagi*
Melaksanakan pengecekan kesiapan unit dan melaporkan kehadiran personil

Grup       : ${grup}
Hari       : ${hari}
Tanggal    : ${tanggalFormatOutput}

*Tempat kegiatan*
Kantor Sektor 4.20 kec. Pesanggrahan

*Unit Medium Pressure pompa 4000 L*
- Kondisi ${formatStatus('mp_kondisi', 'mp_kondisi_ket')}
- Peralatan ${formatStatus('mp_alat', 'mp_alat_ket')}

*Quick Respon Hydro* - Kondisi ${formatStatus('qr_kondisi', 'qr_kondisi_ket')}
- Peralatan ${formatStatus('qr_alat', 'qr_alat_ket')}

*Light Rescue*
- Kondisi ${formatStatus('lr_kondisi', 'lr_kondisi_ket')}
- Peralatan ${formatStatus('lr_alat', 'lr_alat_ket')}

*Watermis Ford Ranger* - Kondisi ${formatStatus('wf_kondisi', 'wf_kondisi_ket')}
    
*2 Unit Kuda Besi*
- 1 Unit UPRC kondisi ${formatStatus('kb_uprc_kondisi', 'kb_uprc_ket')}
- 1 Unit Honda CBR 150 ${formatStatus('kb_cbr_kondisi', 'kb_cbr_ket')}
      
*2 unit Perahu*
- 1 Perahu Karet ${formatStatus('pk_kondisi', 'pk_ket')}  
- 1 Perahu Fiber ${formatStatus('pf_kondisi', 'pf_ket')}

*2 unit motor tempel*
${outputMotorTempel}
  
*1 unit kompresor pengisian BA* Kondisi ${document.getElementById('kompresor').value}

*CCTV kantor sektor 4.20*
Kondisi ${document.getElementById('cctv').value}
    
*Kekuatan personil*
Jumlah         :  ${document.getElementById('pers_jumlah').value || 0} orang${stringRincian}
Kurang         :  ${document.getElementById('pers_kurang').value || 0} orang
Hadir          :  ${document.getElementById('pers_hadir').value || 0} orng 
Keterangan  :  ${stringKeterangan}
                    
*Demikian dilaporkan terima kasih*`;

    document.getElementById('outputLaporan').value = laporan;
    document.getElementById('btnCopy').style.display = 'block';
}

function copyLaporan() {
    let copyText = document.getElementById("outputLaporan");
    copyText.select();
    copyText.setSelectionRange(0, 99999); 

    navigator.clipboard.writeText(copyText.value).then(() => {
        alert("Laporan berhasil di-copy! Silakan paste ke WhatsApp.");
    }).catch(err => {
        alert("Gagal copy otomatis. Silakan blok teks dan copy manual.");
    });
}