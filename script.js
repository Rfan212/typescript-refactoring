"use strict";
const murid = [
    {
        name: 'Andi Saputra',
        class: 'Full Stack A',
        score: 87,
    },
    {
        name: 'Budi Santoso',
        class: 'Full Stack A',
        score: 80,
    },
    {
        name: 'Citra Lestari',
        class: 'Full Stack B',
        score: 91,
    },
    {
        name: 'Dewi Anggraini',
        class: 'Backend Core',
        score: 86,
    },
    {
        name: 'Eko Prasetyo',
        class: 'Backend Core',
        score: 77,
    },
    {
        name: 'Fina Amelia',
        class: 'Full Stack A',
        score: 97,
    },
    {
        name: 'Gilang Ramadhan',
        class: 'Full Stack B',
        score: 82,
    },
    {
        name: 'Hani Fitriani',
        class: 'Backend Core',
        score: 88,
    },
    {
        name: 'Irfan Hakim',
        class: 'Full Stack B',
        score: 68,
    },
    {
        name: 'Joko Susilo',
        class: 'Backend Core',
        score: 83,
    },
];
function renderMurid(dataMurid) {
    const container = document.getElementById('tabelMurid');
    const projectsHTML = dataMurid.map((siswa, nomer) => {
        // BACKGROUND SCORE
        let colorScore;
        if (siswa.score < 75) {
            colorScore = 'nilaiMerah';
        }
        else if (siswa.score < 85) {
            colorScore = 'nilaiKuning';
        }
        else {
            colorScore = 'nilaiHijau';
        }
        return `
        <tr>
          <th scope="row">${nomer + 1}</th>
          <td class="fw-bold text-start">${siswa.name}</td>
          <td><div class="bgClass">${siswa.class}</div></td>
          <td><div class="${colorScore}">${siswa.score}</div></td>
        </tr>`;
    });
    if (container instanceof HTMLTableSectionElement) {
        container.innerHTML = projectsHTML.join('');
    }
    // RATA-RATA NILAI
    const totalNilai = dataMurid.reduce((sumMurid, siswa) => sumMurid + siswa.score, 0);
    let average;
    if (dataMurid.length > 0) {
        average = totalNilai / dataMurid.length;
    }
    else {
        average = 0;
    }
    const hasilNilai = document.getElementById('avScore');
    if (hasilNilai instanceof HTMLSpanElement) {
        hasilNilai.textContent = average.toFixed(1);
    }
}
renderMurid(murid);
// TOMBOL SEARCH
const tombolCari = document.getElementById('exampleGhostInput');
if (tombolCari instanceof HTMLInputElement) {
    tombolCari.addEventListener('search', function () {
        const hurufKecil = tombolCari.value.toLowerCase().trim();
        const cariSiswa = murid.filter((siswa) => siswa.name.toLowerCase().includes(hurufKecil));
        renderMurid(cariSiswa);
        tombolCari.value = '';
    });
}
