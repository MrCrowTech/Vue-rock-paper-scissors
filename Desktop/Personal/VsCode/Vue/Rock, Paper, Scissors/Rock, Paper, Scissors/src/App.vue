<script setup>
import { useGame } from './composables/useGame.js'
import MoveButtons from './components/ButtonsMove.vue'
import MovesDisplay from './components/MovesDisplay.vue'
import MessageDisplay from './components/Messages.vue'
import ScoreBoard from './components/ScoreBoard.vue'

const {
    playerScore, computerScore,
    playerMove, computerMove, result,
    play, reset
} = useGame()
</script>

<template>
    <div class="container">
        <h1>Rock Paper Scissors</h1>
        
        <ScoreBoard 
            :player-score="playerScore" 
            :computer-score="computerScore" 
        />
        
        <MoveButtons @select-move="play" />
        
        <MovesDisplay 
            :player-move="playerMove" 
            :computer-move="computerMove" 
        />
        
        <MessageDisplay :message="result" />
        
        <button class="reset-btn" @click="reset">Reset Game</button>
    </div>
</template>

<style>
.container {
    background: var(--surface);
    border-radius: var(--radius);
    box-shadow: var(--shadow-lg);
    padding: 2.5rem;
    max-width: 500px;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.title {
    text-align: center;
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--text);
    letter-spacing: -0.5px;
}

.reset-btn {
    background: transparent;
    color: var(--text-dim);
    border: 1px solid #e2e8f0;
    padding: 0.6rem 1.2rem;
    border-radius: var(--radius-sm);
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.2s ease;
    align-self: center;
}

.reset-btn:hover {
    background: #f7fafc;
    color: var(--text);
    border-color: #cbd5e0;
}
</style>