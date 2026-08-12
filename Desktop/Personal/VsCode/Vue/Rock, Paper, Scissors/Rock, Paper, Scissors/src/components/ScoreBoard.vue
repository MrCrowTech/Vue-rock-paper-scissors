<script setup>
defineProps({
    playerScore: Number,
    computerScore: Number
})
</script>

<template>
    <div class="scoreboard">
        <div>You: {{ playerScore }}</div>
        <div>Computer: {{ computerScore }}</div>
    </div>
</template>

<style scoped>
.scoreboard {
    display: flex;
    justify-content: space-around;
    background: #f7fafc;
    padding: 1.5rem;
    border-radius: var(--radius);
    border: 1px solid #edf2f7;
}

.score {
    text-align: center;
}

.score-label {
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--text-dim);
    font-weight: 600;
    margin-bottom: 0.5rem;
}

.score-value {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--text);
    font-variant-numeric: tabular-nums;
}
</style>