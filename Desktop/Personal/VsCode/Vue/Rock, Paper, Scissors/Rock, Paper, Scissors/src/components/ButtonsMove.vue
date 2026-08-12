<script setup>
const moves = ['Rock', 'Paper', 'Scissors']

defineEmits(['select-move'])
</script>

<template>
    <div class="buttons">
        <button 
            v-for="move in moves" 
            :key="move"
            @click="$emit('select-move', move)"
        >
            {{ move }}
        </button>
    </div>
</template>

<style scoped>
.buttons {
    display: flex;
    gap: 0.8rem;
    justify-content: center;
}

.buttons button {
    flex: 1;
    padding: 1.2rem 0.5rem;
    border: 2px solid #e2e8f0;
    background: white;
    color: var(--text);
    font-size: 0.95rem;
    font-weight: 600;
    border-radius: var(--radius);
    cursor: pointer;
    transition: all 0.2s ease;
    text-transform: capitalize;
}

.buttons button:hover {
    border-color: var(--primary);
    background: #f7fafc;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.buttons button:active {
    transform: translateY(0);
}
</style>