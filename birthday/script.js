const music = document.querySelector("#music");

const title = document.getElementById("title");
const text = document.getElementById("text");
const btn = document.getElementById("btn");

setTimeout(()=>{
    title.innerHTML = "Menghubungkan ke server...";
    text.innerHTML = "Connection Established";
},2000);

setTimeout(()=>{
    title.innerHTML = "Memverifikasi penerima hadiah...";
    text.innerHTML = "Checking Access...";
},5000);

setTimeout(()=>{
    title.innerHTML = "Akses diterima ✅";
    text.innerHTML = "Selamat! Kamu adalah orang spesial yang menerima hadiah ini.";
    btn.style.display = "inline-block";
},8000);

function start(){

    music.play();

    title.innerHTML = "🎉 HAPPY BIRTHDAY SAYANG 🎉";

    text.innerHTML = `
   whos birthday today?? yapp pacar akuuu,
   kamu pikir aku lupa yaa...
   gamungkin lupa dong,
   sorry kalau ngucapinnya lama,
   selamat ulang tahun ya sayaaangkuu❤️
   semoga dengan bertambahnya usia kamu, kamu selalu jadi pribadi yang
   lebi baik lagi dari hari ke hari, lebih dewasa. sikap childishnya nya dikurangi,
   semoga kamu slalu diberi ksehatan, baik fisik maupun mentalnya, 
   dilancarkan rezekinya. dipermudah semua urusannya, 
   dan dikuatkan di setiap proses yg sedang kamu jalani.

   
   
   makasii byk karna kamu udah ngelewatin hal-hal berat di dunia ini 
   dan kamu menyelesaikannya dgn sangat' baik, i'm so proud of uu,
   semoga tujuan dan impian kamu bisa tercapai satu per satu,
   jangan pernah nyerah yaa karna lelah itu wajar tapi berhenti bukan solusinya, 
   kalo km lagi butuh seseorang buat jadi tmpat crita segala keluh kesah km,
   selagi ada aku, i will always be here for u. 
   

   aku always support km tentang hal apapun itu, always remembering
   that everything is going to be ok and ur life is going to be better.

   makasii juga udah mau belajar saling mengerti,
   maaf kadang sering bikin kamu kesel, 
   happy birthdayy sayangg, always loff uu sayangkuu❤️

 

    `;

    btn.style.display = "none";
}