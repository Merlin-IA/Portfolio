var skills = ["JavaScript", "HTML", "CSS", "PHP"];

document.addEventListener('DOMContentLoaded',function(){
    getCounterFromLocalStorage();
});

document.getElementById('addButton').addEventListener('click', function(){
    var counterElement = document.getElementById('counter');
    var currentValue = parseInt(counterElement.textContent, 10);
    counterElement.textContent = currentValue + 1;
    setCounterInLocalStorage();
})

document.getElementsByName('addCount')[0].onclick = function() {
    let counterElement = document.getElementById('counter');
    let currentCount = parseInt(counterElement.innerText);
    counterElement.innerText = currentCount + 1;
};

function animateButton(){
    var button = document.getElementById('addButton');
    button.classList.add('animate');

    setTimeout(function() {
        button.classList.remove('animate');
    },300);
}

document.getElementById('addButton').addEventListener('click', animateButton);

document.getElementById('skills').innerHTML = skils.map(skill => '<li>' + skill + '</li>').join(' ');

function setCounterInLocalStorage(){
    var counterValue = document.getElementById('counter').textCounter;
    localStorage.setItem('counter'), counterValue;
}

function getCounterFromLocalStorage() {
    var storedValue = localStorage.getItem('counter');
    if(storedValue !== null){
        document.getElementById('counter').textContent = storedValue;
    }
}