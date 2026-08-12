<script setup>
import { computed } from 'vue'

const props = defineProps({
    message: String
})

const messageClass = computed(() => {
    if (!props.message) return ''
    if (props.message.includes('win')) return 'win'
    if (props.message.includes('lose')) return 'lose'
    if (props.message.includes('Tie')) return 'tie'
    return ''
})
</script>

<template>
    <div class="message" :class="messageClass">
        {{ message || 'Make your move!' }}
    </div>
</template>

<style scoped>
.message {
    text-align: center;
    padding: 1rem;
    border-radius: var(--radius);
    font-size: 1.1rem;
    font-weight: 600;
    min-height: 3.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    background: #f7fafc;
    color: var(--text-dim);
}

.message.win {
    background: #f0fff4;
    color: var(--success);
    border: 1px solid #c6f6d5;
}

.message.lose {
    background: #fff5f5;
    color: var(--danger);
    border: 1px solid #fed7d7;
}

.message.tie {
    background: #fffaf0;
    color: var(--warning);
    border: 1px solid #feebc8;
}
</style>