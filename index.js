    let nameInput = document.getElementById('nameInput')
    let ageInput = document.getElementById('ageInput')
    let genderInput = document.getElementById('genderInput')
    let urlInput = document.getElementById('urlInput')
    let btnCancel = document.getElementById('btn-cancel')
    let btnSave = document.getElementById('btn-save')

    btnSave.addEventListener('click', () => {
        let name = document.getElementById('profile-name')
        name.innerText = "Name:" + nameInput.value

        let age = document.getElementById('profile-age')
        age.innerText = "Age:" + ageInput.value

        let gender = document.getElementById('profile-gender')
        gender.innerText = "Gender:" + genderInput.value

        let url = document.getElementById('profile-img')
        url.setAttribute('src', urlInput.value)
    })
btnCancel.addEventListener('click', () => {
    let name = document.getElementById('profile-name')
    name.innerText = "Name:" 

    let age = document.getElementById('profile-age')
    age.innerText = "Age:"

    let gender = document.getElementById('profile-gender')
    gender.innerText = "Gender:"

    let url = document.getElementById('profile-img')
    url.setAttribute('src', 'https://aviyen.com/Images/Login-Image.png')

    // CLEAR the inputs too
    nameInput.value = ""
    ageInput.value = ""
    genderInput.value = ""
    urlInput.value = ""
})



