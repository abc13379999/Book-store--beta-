document.querySelector('.soCong').addEventListener('click', () => {
    let temp = document.getElementById('so-luong').value;
    temp++;
    document.getElementById('so-luong').value = temp;
})

document.querySelector('.sotru').addEventListener('click', () => {
    let temp = document.getElementById('so-luong').value;
    if (temp == 0) {
        document.getElementById('so-luong').innerText = '0';
    }
    if (!document.getElementById('so-luong').value == 0) {
        temp--;
        document.getElementById('so-luong').value = temp;
    }
})

var btn = document.querySelectorAll('#Huy');

function removeSHIT(btn) {
    let temp = btn.parentElement.parentElement;
    document.getElementById(temp.id).remove();
}
for (let i = 0; i<btn.length; i++) {
    btn[i].addEventListener('click', () => {
        document.getElementById(btn[i].parentElement.parentElement.id).remove()
    }
    )
}


document.querySelector('.dropdown-button').addEventListener('click', function () {
    const dropdownMenu = document.querySelector('.dropdown-menu');
    dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
});

document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', function () {
        const dropdownButton = document.querySelector('.dropdown-button');
        dropdownButton.innerHTML = this.textContent + ' <span>&#9662;</span>';
        document.querySelector('.dropdown-menu').style.display = 'none';
    });
});


