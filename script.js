
const boxes = document.querySelectorAll('.box');
const myButton = document.getElementById('topBtn');

window.onscroll = function() {scrollFunction()};

function scrollFunction() {
    document.body.scrollTop > 20 || document.documentElement.scrollTop > 20 ? myButton.style.display = "block" : myButton.style.display = "none";
}

function topFunction(){
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

window.addEventListener('scroll', checkBoxes);

checkBoxes();

function checkBoxes() {
    const triggerBottom = window.innerHeight / 5 * 4;
    boxes.forEach(box => {
        const boxTop = box.getBoundingClientRect().top;
        if (boxTop < triggerBottom){
            box.classList.add('show');
        } else {
            box.classList.remove('show')
        }
    })
}