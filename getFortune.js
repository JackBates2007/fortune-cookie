const fortunes = require('./fortunes.json')
const getFortune = () =>
{
    randomNumber = Math.floor(Math.random() * 10)
    return fortunes[randomNumber]
}

module.exports = getFortune()