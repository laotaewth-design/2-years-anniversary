// ==========================
// ตั้งค่าข้อมูลของเรา
// ==========================


// วันที่เริ่มคบกัน
// เปลี่ยนเป็นวันจริงของคุณ
let startDate = new Date("2024-07-22 00:00:00");


// รหัสเปิดเว็บ
// เปลี่ยนได้ตามต้องการ
let secretCode = "220724";




// ==========================
// ระบบเปิดของขวัญ
// ==========================

function unlock(){


    let input = document.getElementById("password").value;


    if(input === secretCode){


        document.getElementById("lockScreen")
        .style.display="none";


        document.getElementById("main")
        .style.display="block";


        playMusic();


        typeLove();


    }

    else{


        alert("รหัสไม่ถูกต้อง ❤️ ลองใหม่อีกครั้ง");


    }


}







// ==========================
// เพลง
// ==========================


function playMusic(){


    let music =
    document.getElementById("music");


    music.volume = 0.5;


    music.play()
    .catch(()=>{

        console.log(
        "ต้องกดปุ่มเพื่อเปิดเพลง"
        );

    });


}







// ==========================
// นับเวลาความรัก
// ==========================


function updateTime(){


    let now = new Date();


    let distance =
    now - startDate;



    let days =
    Math.floor(
    distance /
    (1000*60*60*24)
    );


    let hours =
    Math.floor(
    (distance /
    (1000*60*60))
    %24);



    let minutes =
    Math.floor(
    (distance /
    (1000*60))
    %60);



    let seconds =
    Math.floor(
    (distance/1000)
    %60);




    document.getElementById("time")
    .innerHTML =

    days+" วัน "
    +hours+" ชั่วโมง "
    +minutes+" นาที "
    +seconds+" วินาที ❤️";


}



setInterval(updateTime,1000);

updateTime();








// ==========================
// จดหมายพิมพ์ทีละตัว
// ==========================


let message =

`
ถึง ดากานดา ❤️

ขอบคุณสำหรับทุกอย่างที่เข้ามาเป็นส่วนหนึ่งในชีวิตของผม
ขอบคุณที่อยู่ข้างผมในทุกช่วงเวลา ไม่ว่าจะเป็นวันที่มีความสุข วันที่หัวเราะด้วยกัน หรือวันที่เจอเรื่องที่เหนื่อยและยากลำบาก

ตลอดระยะเวลา 2 ปีที่ผ่านมา ดากานดาได้กลายเป็นคนสำคัญมาก ๆ ในชีวิตของผม เป็นคนที่ทำให้วันธรรมดา ๆ กลายเป็นวันที่มีความหมายมากขึ้น แค่ได้พูดคุย ได้เห็นรอยยิ้ม ได้ใช้เวลาอยู่ด้วยกัน ก็เป็นความสุขเล็ก ๆ ที่มีค่ามากสำหรับผม

ขอบคุณสำหรับความรัก ความเข้าใจ และความใส่ใจที่ดากานดามอบให้ผมมาตลอด ขอบคุณที่คอยสนับสนุน คอยรับฟัง และคอยอยู่ข้าง ๆ ผมในวันที่ผมต้องการกำลังใจ

2 ปีที่ผ่านมาอาจมีทั้งช่วงเวลาที่ง่ายและช่วงเวลาที่ต้องเรียนรู้กันมากขึ้น แต่ทุกช่วงเวลานั้นทำให้ผมได้รู้จักดากานดามากขึ้น เข้าใจกันมากขึ้น และทำให้ความรักของเรามีความหมายมากกว่าเดิม

ทุกความทรงจำที่เราได้สร้างด้วยกัน ไม่ว่าจะเป็นเรื่องเล็ก ๆ หรือเรื่องใหญ่ ๆ จะเป็นสิ่งที่ผมจะเก็บเอาไว้ในใจเสมอ ทั้งเสียงหัวเราะ รอยยิ้ม การพูดคุย และช่วงเวลาที่เราได้อยู่ด้วยกัน

ดากานดา ขอบคุณที่เข้ามาทำให้ชีวิตของผมมีสีสันมากขึ้น ขอบคุณที่เป็นความสบายใจ เป็นรอยยิ้ม และเป็นคนที่ทำให้ผมอยากสร้างอนาคตและความทรงจำดี ๆ ต่อไปด้วยกัน

ในวันครบรอบ 2 ปีนี้ ผมอยากบอกว่า ผมดีใจมากที่ได้เจอดากานดา และดีใจที่เรายังคงเดินจับมือกันมาถึงวันนี้

ขอให้หลังจากนี้เรายังคงดูแลกัน เข้าใจกัน และเติบโตไปพร้อมกัน
ขอให้เรามีช่วงเวลาที่ดี มีเสียงหัวเราะ มีความสุข และมีความทรงจำใหม่ ๆ ร่วมกันอีกมากมาย

ไม่ว่าวันข้างหน้าจะเป็นอย่างไร เค้าจะพยายามทำให้ทุกวันที่มีดากานดาเป็นวันที่ดีที่สุด

ขอบคุณนะ ดากานดา ❤️

รักดากานดาเสมอ
และจะรักมากขึ้นในทุก ๆ วัน ❤️

`;



let index = 0;



function typeLove(){


let box =
document.getElementById("loveText");



function typing(){


if(index < message.length){


box.innerHTML += 
message[index];


index++;


setTimeout(
typing,
80
);


}



}



typing();


}








// ==========================
// หัวใจลอย
// ==========================


function createHeart(){


let heart =
document.createElement("div");


heart.className="heart";


heart.innerHTML="❤️";



heart.style.left =
Math.random()*100+"vw";



heart.style.animationDuration =

(Math.random()*3+3)
+"s";



document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},6000);



}



setInterval(
createHeart,
400
);








// ==========================
// ปุ่มกอด
// ==========================


function hug(){



for(let i=0;i<20;i++){



let h =
document.createElement("div");


h.className="boom";


h.innerHTML="❤️";



h.style.left =
Math.random()*100+"vw";


h.style.top =
Math.random()*80+"vh";



document.body.appendChild(h);



setTimeout(()=>{

h.remove();

},1000);



}



}

// PWA Register

if("serviceWorker" in navigator){

navigator.serviceWorker.register("sw.js");

}



// เปลี่ยนหน้าแบบแอป

function showPage(page){


document
.querySelectorAll("section")
.forEach(x=>{

x.style.display="none";

});


document
.getElementById(page)
.style.display="block";


}

// =======================
// CREATE UNIVERSE STARS
// =======================


for(let i=0;i<150;i++){


let star =
document.createElement("div");


star.className="star";


star.style.left =
Math.random()*100+"vw";


star.style.top =
Math.random()*100+"vh";


star.style.animationDelay =
Math.random()*3+"s";


document
.querySelector(".space")
.appendChild(star);


}






// =======================
// SHOOTING STAR
// =======================


function shootingStar(){


let star =
document.createElement("div");


star.className="shooting";


star.style.left =
Math.random()*80+"vw";


star.style.top =
Math.random()*40+"vh";


document.body.appendChild(star);



setTimeout(()=>{

star.remove();

},2000);



}


setInterval(
shootingStar,
3000
);






// =======================
// PARALLAX EFFECT
// =======================


document.addEventListener(
"mousemove",
(e)=>{


let x =
(e.clientX/window.innerWidth-.5)*20;


let y =
(e.clientY/window.innerHeight-.5)*20;



document.querySelector(".moon")
.style.transform=
`translate(${x}px,${y}px)`;


});