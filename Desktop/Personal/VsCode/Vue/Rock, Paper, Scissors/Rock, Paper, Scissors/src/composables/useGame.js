import { ref } from 'vue'

export function useGame() {
    const MOVES = ['Rock', 'Paper', 'Scissors']
    
    const playerScore = ref(0)
    const computerScore = ref(0)
    const playerMove = ref('')
    const computerMove = ref('')
    const result = ref('')
    
    function getRandomMove() {
        return MOVES[Math.floor(Math.random() * MOVES.length)]
    }

    function getResult(player, computer) {
    if (player === computer) return 'Tie.'
    
    const WINS_AGAINST = {
        Rock: 'Scissors',
        Paper: 'Rock',
        Scissors: 'Paper'
    }
    
    if (WINS_AGAINST[player] === computer) return 'You win.'
    return 'You lose.'
}
    
    function play(playerChoice) {
        computerMove.value = getRandomMove()
        playerMove.value = playerChoice
        result.value = getResult(playerChoice, computerMove.value)
        
        if (result.value === 'You win.') playerScore.value++
        if (result.value === 'You lose.') computerScore.value++
    }
    
    function reset() {
        playerScore.value = 0
        computerScore.value = 0
        playerMove.value = ''
        computerMove.value = ''
        result.value = ''
    }
    
    return {
        playerScore, computerScore,
        playerMove, computerMove, result,
        play, reset
    }
}