const selectionButtons = document.querySelectorAll('[data-selection]')
const finalColumn = document.querySelector('[data-final-column]')
const computerScoreSpan = document.querySelector('[data-computer-score]')
const yourScoreSpan = document.querySelector('[data-your-score]')

const SELECTIONS = [
  { name: 'rock', emoji: '✊', beats: 'scissors' },
  { name: 'paper', emoji: '✋', beats: 'rock' },
  { name: 'scissors', emoji: '✌', beats: 'paper' }
]

// 🔹 Tambahkan elemen untuk pesan hasil (akan muncul di tengah)
const resultMessage = document.createElement('div')
resultMessage.style.gridColumn = '1 / span 2'
resultMessage.style.textAlign = 'center'
resultMessage.style.fontSize = '2rem'
resultMessage.style.fontWeight = 'bold'
resultMessage.style.marginTop = '1rem'
resultMessage.style.transition = 'opacity 0.3s ease'
resultMessage.style.opacity = '0'
finalColumn.after(resultMessage)

selectionButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selectionName = button.dataset.selection
    const selection = SELECTIONS.find(sel => sel.name === selectionName)
    makeSelection(selection)
  })
})

function makeSelection(selection) {
  const computerSelection = randomSelection()
  const yourWinner = isWinner(selection, computerSelection)
  const computerWinner = isWinner(computerSelection, selection)

  clearOldSelections()

  addSelectionResult(selection, yourWinner)
  addSelectionResult(computerSelection, computerWinner)

  if (yourWinner) {
    incrementScore(yourScoreSpan)
    showResultMessage('Anda Menang!', 'green')
  } else if (computerWinner) {
    incrementScore(computerScoreSpan)
    showResultMessage('Anda Kalah!', 'red')
  } else {
    showResultMessage('Seri!', 'gray')
  }
}

function incrementScore(scoreSpan) {
  scoreSpan.innerText = parseInt(scoreSpan.innerText) + 1
}

function addSelectionResult(selection, winner) {
  const div = document.createElement('div')
  div.innerText = selection.emoji
  div.classList.add('result-selection')
  if (winner) div.classList.add('winner')
  finalColumn.after(div)
}

// 🔹 Bersihkan hasil lama biar nggak numpuk
function clearOldSelections() {
  const oldSelections = document.querySelectorAll('.result-selection')
  oldSelections.forEach(el => el.remove())
}

function isWinner(selection, opponentSelection) {
  return selection.beats === opponentSelection.name
}

function randomSelection() {
  const randomIndex = Math.floor(Math.random() * SELECTIONS.length)
  return SELECTIONS[randomIndex]
}

// 🔹 Tampilkan pesan hasil (menang/kalah/seri)
function showResultMessage(text, color) {
  resultMessage.textContent = text
  resultMessage.style.color = color
  resultMessage.style.opacity = '1'

  // Hilangkan setelah 1.5 detik
  setTimeout(() => {
    resultMessage.style.opacity = '0'
  }, 1500)
}
