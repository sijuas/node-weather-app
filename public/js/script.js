const formElement = document.querySelector('form')
const textElement = document.querySelector('input')

const messageOne = document.querySelector('#message-1')
const messageTwo = document.querySelector('#message-2')

formElement.addEventListener('submit', (e) => {
    messageOne.textContent = 'Fetching data..'
    messageTwo.textContent = ''
    e.preventDefault()
    const address = textElement.value
    fetch('http://localhost:3000/weather?address='+address).then((response) => {
        response.json().then((data) => {
            if (data.error) {
                messageOne.textContent = data.error
            } else {
                messageOne.textContent = data.location
                messageTwo.textContent = data.forecast
            }
        })
    })
})