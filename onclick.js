 function makeBlack() {
     document.body.style.backgroundColor = 'black'
 }

 function makeWhite() {
     document.body.style.backgroundColor = 'white'
 }

 function makeGold() {
     document.body.style.backgroundColor = 'gold'
 }

 function makeRed() {
     document.body.style.backgroundColor = 'red'
 }

 function makeGreen() {
     document.body.style.backgroundColor = 'green'
 }

 // ---------------------------------------------------------

 const makeBlue = document.getElementById('make-blue');
 makeBlue.onclick = function makeBlue() {
     document.body.style.backgroundColor = 'blue';
 }

 // -------------------------------------------------------------

 const makeOrange = document.getElementById('make-orange');
 makeOrange.addEventListener('click', function () {
     document.body.style.backgroundColor = 'orange'
 })
 // ----------------------------------------------------
 document.getElementById('make-lightgreen')
     .addEventListener('click', function () {
         document.body.style.backgroundColor = 'lightgreen'
     })