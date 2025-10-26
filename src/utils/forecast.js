const request = require('request')

const forecast = (latitude, longitude, callback) => {
    const url = 'https://api.weatherstack.com/current?access_key=48156df249c50800728f3d55de510e5f&query=' + latitude + ',' + longitude

    request({ url, json: true }, (error, { body }) => {
        if (error) {
            callback('Unable to connect to weather service!', undefined)
        } else if (body.error) {
            callback('Unable to find location', undefined)
        } else {


            callback(undefined, 'It is currently ' + body.current.temperature + ' degress out.')
        }
    })
}

module.exports = forecast