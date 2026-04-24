const buttons = document.querySelectorAll('.button');
const body=document.querySelector('body');


// 🧩 Key Point
// e.target → tells which button clicked,where the event happened
// document.body → where you apply the color




// 1) Using if else statement

// buttons.forEach(function(button){
//     button.addEventListener('click',function(e){
//        if(e.target.id==='grey'){
//         body.style.backgroundColor='grey';
//        }
//         if(e.target.id==='white'){
//         body.style.backgroundColor=e.target.id;
//        }
//         if(e.target.id==='blue'){
//         e.target.style.backgroundColor='red';
//        }
//         if(e.target.id==='yellow'){
//         body.style.backgroundColor=e.target.id;
//        }

//     })
// })

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// 2) Using switch case


// buttons.forEach(function(button){
//     button.addEventListener('click',function(e){
//         switch(e.target.id){
//             case 'grey':
//                 body.style.backgroundColor=e.target.id;
//                 break;
//             case 'white':
//                 body.style.backgroundColor='white';
//                 break;
//             case 'blue':
//                 body.style.backgroundColor='blue';
//                 break;
//             case 'yellow':
//                 body.style.backgroundColor='yellow';
//                 break;
//         }
//     })
// })/

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


// 3) Object (mapping) approach — recommended

const colors = {
    blue: 'blue',
    yellow: 'yellow',
    white: 'white',
    grey: 'grey'
};

buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.body.style.backgroundColor = colors[e.target.id];
    });
});