import {moviesData} from './data.js'

const genresRadioContainer = document.querySelector(".genres-radio-container")
const checkboxInput = document.querySelector('#checkbox-input')
const modalInner = document.querySelector(".modal-inner")
const modal = document.querySelector(".modal")
const pickForMe = document.querySelector(".pick-for-me")
const modalCloseBtn = document.querySelector(".modal-close-btn")

function getGenresArray(data) {
    let genresArray = []
    for (let movie of data) {
        for (let genre of movie.genres) {
            if (!genresArray.includes(genre)) {
                genresArray.push(genre)
            }
        }
    }
    return genresArray
}

function renderGenresArray(data) {
    const genresArray  = getGenresArray(data)
    let innerHtml = ``
    for (let genre of genresArray) {
        innerHtml +=    `<div class="genre-radio">
                            <label for="${genre}">${genre}</label>
                            <input type="radio" id="${genre}" name="radio-input" value="${genre}">
                        </div>`
    }
    genresRadioContainer.innerHTML = innerHtml
}
renderGenresArray(moviesData)

genresRadioContainer.addEventListener('change', addHighlightOption)

function addHighlightOption(e) {
    const genreRadio = document.querySelectorAll('.genre-radio')
    for (let genre of genreRadio) {
        genre.classList.remove('highlight')
    }
    e.target.parentElement.classList.add('highlight')
}

function getMatchingMovies() {
    const radioButtonChecked = document.querySelector('input[type="radio"]:checked')
    if (!radioButtonChecked) {
        return []
    }
    const selectedGenre = radioButtonChecked.value
    const seriesOnly = checkboxInput.checked

    return moviesData.filter(function(movie) {
        if (seriesOnly) {
            return movie.genres.includes(selectedGenre) && movie.isSeries
        }
        return movie.genres.includes(selectedGenre)
    })
}

function getRandomMovie() {
    const matchingMovies = getMatchingMovies()
    const randomIndex = Math.floor(Math.random() * matchingMovies.length)
    return matchingMovies[randomIndex]
}

function renderMovie() {
    const randomMovie = getRandomMovie()
    if (!randomMovie) {
        modalInner.innerHTML = `<p>No results. Pick a genre or uncheck "Series only".</p>`
        modalInner.style.display = 'flex'
        return
    }

    modalInner.innerHTML = `<img class="movie-img" src="./images/${randomMovie.image}" alt="${randomMovie.alt}">
    <h2 class="movie-title">${randomMovie.title}</h2>
    <p class="movie-genre">${randomMovie.genres.join(' · ')}</p>`

    modal.style.display = 'flex'
}

function modalClose() {
    modal.style.display = 'none'
}

pickForMe.addEventListener('click', renderMovie)

modalCloseBtn.addEventListener('click', modalClose)

