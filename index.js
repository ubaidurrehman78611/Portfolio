var target1 = document.querySelector('.closebtn');
var target2 = document.querySelector('.openbtn');
var target3 = document.getElementById('popnavbar');

target2.addEventListener('click', () => {
	target3.style.display = 'block';
});
target1.addEventListener('click', () => {
	target3.style.display = 'none';
});
