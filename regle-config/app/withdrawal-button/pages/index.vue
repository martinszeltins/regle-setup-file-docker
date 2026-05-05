<template>
    <div>
        <h3>Hello, World!</h3>
        <span>is "fullName" required? {{ (withdrawalForm.fullName.$isRequired) ? 'Yes' : 'No' }}</span>
    </div>
</template>

<script setup lang="ts">
    const { withdrawalForm } = useFormWithdrawal()
</script>
