document.getElementsByName('addCount')[0].onclick = function() {
    let conterElement = document.getElementById('conter');
    let curentConter = parseInt(conterElement.innerText);
    counterElement.innerText = curentConter + 1;
};
