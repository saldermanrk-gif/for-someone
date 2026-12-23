// MEMORY ARCHIVE

const archiveGrid = document.getElementById("archiveGrid");

const memories = [
    {
        image: "assets/image.png",
        caption: "chat pertama elu sama manusia tampan."
    },
    {
        image: "assets/image copy.png",
        caption: "lucu ya, dulu se kagak mau itu di panggil kak (padahal kan emang duluan elu yang lahir)."
    },
    {
        image: "assets/image copy 2.png",
        caption: "ini part terbodoh kita sih."
    },
    {
        image: "assets/image copy 3.png",
        caption: "perhatian banget, sayang ya sama gue?."
    },
    {
        image: "assets/image copy 5.png",
        caption: "elu selalu kalah ama gamtek di pikir'."
    },
    {
        image: "assets/image copy 4.png",
        caption: "gatau, kagak punya caption lagi(segini aja lah, kagak sanggup scroll sampe atas)."
    }
];

function displayMemories() {
    archiveGrid.innerHTML = "";

    memories.forEach(memory => {
        const card = document.createElement("div");
        card.className = "archive-card";

        const img = document.createElement("img");
        img.src = memory.image;
        img.alt = memory.caption;

        const caption = document.createElement("p");
        caption.className = "archive-caption";
        caption.textContent = memory.caption;

        card.appendChild(img);
        card.appendChild(caption);

        archiveGrid.appendChild(card);
    });
}

displayMemories();



// =====================================
// 2. LETTER POPUP
// =====================================

const letterModal = document.getElementById("letterModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");


// LETTER COLLECTION

const letters = {

    love: {

        title: "untukmu, tentang rasa sayang.",

        content: `
            <p>
                ada banyak hal yang ingin kusampaikan,
                tetapi terkadang kata-kata terasa tidak cukup
                untuk menjelaskan semuanya.
            </p>

            <p>
                terima kasih karena pernah menjadi seseorang
                yang begitu berarti dalam hari-hariku.
                mungkin aku tidak selalu pandai menunjukkannya,
                tetapi kehadiranmu pernah membawa banyak arti.
            </p>
        `

    },


    longing: {

        title: "untukmu, tentang rindu.",

        content: `
            <p>
                sebernernya nih ya, tiap hari gue ngerasa kangen anjir sama elu, tapi gue
                terlalu gengsi buat ngakuinnya, malu juga sih (gini' gue masih punya malu dew)
                gue gapernah nyesel ketemu elu, yang gue sesali cuman cara gue memperlakukan elu.
                tapi nasi udah jadi bubur ya, gue juga malu njir mau deket sebagai temen juga
            </p>

            <p>
                gue buat ini 1 minggu terakhir, selama jam 3, setelah aktivitas gue selesai,
                rasa kangen sama elu sering muncul, tapi karna gue ngerasa malu buat bilangf
                langsung, jadinya bikin ini.
                udrah segiyu aja dew, bingung ngungkapinnya (masih jadi coeok bingung).
            </p>
        `

    },


    apology: {

        title: "untukmu, sebuah permintaan maaf.",

        content: `
            <p>
                dew, sorry ya, buat semmuanya, buat kata' yang mungkin nyakitib elu,
                buat sikap perilaku gue, gue pengen minta maaff secara langsung
                tapi belum punya keberansn banyak, melalui ini, gue minta maaf ya
                semoga elu bisa maafin gue dew.
            </p>

            <p>
                mungkin maaf doang gaada artinya buat lu dew
            </p>
        `

    },


    gratitude: {

        title: "untukmu, sebuah ucapan terima kasih.",

        content: `
            <p>
                thanks udah hadir dan ngasih cinta sebanyak kemrin,
                makasih juuga buat perhatian' sederhaananya, thanks udah hadir
                dan ngasih kesan baik buat gue.
            </p>

            <p>
                terima kasih untuk percakapan sederhana,
                tawa, perhatian, dan semua hal kecil
                yang pernah kamu bagikan.
            </p>

            <p>
                mungkin perjalanan kita tidak berlangsung
                selamanya, tetapi aku tetap menghargai
                bahwa kita pernah saling mengenal.
            </p>
        `

    }

};


// OPEN LETTER

document.querySelectorAll(".letter-card").forEach(card => {

    card.addEventListener("click", function () {

        const letterType = this.dataset.letter;
        const selectedLetter = letters[letterType];

        if (!selectedLetter) return;

        modalTitle.textContent = selectedLetter.title;
        modalContent.innerHTML = selectedLetter.content;

        letterModal.classList.add("active");

    });

});


// CLOSE LETTER

closeModal.addEventListener("click", function () {

    letterModal.classList.remove("active");

});


// CLOSE WHEN CLICKING OUTSIDE

letterModal.addEventListener("click", function (event) {

    if (event.target === letterModal) {

        letterModal.classList.remove("active");

    }

});



// =====================================
// 3. BACKGROUND MUSIC
// =====================================

const backgroundMusic = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");


// PLAY / PAUSE MUSIC

musicBtn.addEventListener("click", function () {

    if (backgroundMusic.paused) {

        backgroundMusic.play()
            .then(() => {
                musicBtn.textContent = "♫ jeda musik";
            })
            .catch(() => {
                alert("musik belum bisa diputar. periksa file musikmu.");
            });

    } else {

        backgroundMusic.pause();
        musicBtn.textContent = "♫ musik";

    }

});


// UPDATE BUTTON WHEN MUSIC STOPS

backgroundMusic.addEventListener("pause", function () {

    musicBtn.textContent = "♫ musik";

});


// UPDATE BUTTON WHEN MUSIC PLAYS

backgroundMusic.addEventListener("play", function () {

    musicBtn.textContent = "♫ jeda musik";

});