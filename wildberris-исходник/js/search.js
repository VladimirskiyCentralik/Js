const search = function () {
    const input = document.querySelector('.search-block > button')
    const searchBtn = document.getElementById('button-addon2')

    searchBtn.addEventListener('click', function () {

        const searchValue = input.value;
        console.log(searchValue);
    });
}

search()