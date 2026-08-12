<script setup>
defineProps({
    playerMove: String,
    computerMove: String
})
</script>

<template>
    <div class="moves">
        <div class="move-display">
            <div class="move-label">You</div>
            <div class="move-value" :class="{ empty: !playerMove }">
                {{ playerMove || '—' }}
            </div>
        </div>
        <div class="move-display">
            <div class="move-label">Computer</div>
            <div class="move-value" :class="{ empty: !computerMove }">
                {{ computerMove || '—' }}
            </div>
        </div>
    </div>
</template>

<style scoped>
.moves {
    display: flex;
    justify-content: space-around;
    padding: 1rem;
    background: #f7fafc;
    border-radius: var(--radius);
}

.move-display {
    text-align: center;
}

.move-label {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--text-dim);
    font-weight: 600;
    margin-bottom: 0.4rem;
}

.move-value {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text);
    min-height: 1.5rem;
    text-transform: capitalize;
}

.move-value.empty {
    color: #cbd5e0;
    font-weight: 400;
}
</style>