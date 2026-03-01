<template>
  <SectionedCard class="border border-gray-200 bg-white rounded-md">
    <template #header>
      {{ title }}
    </template>

    <template #default>
      {{ when }}
    </template>

    <template #footer>
      <p>{{ description }}</p>
      <div class="flex justify-end p-4">
        <CustomButton @click="$emit('register')"> Register </CustomButton>
      </div>
    </template>
  </SectionedCard>
</template>

<script setup>
import CustomButton from '@/components/CustomButton.vue'
import SectionedCard from '@/components/SectionedCard.vue'

defineProps({
  title: String,
  when: String,
  description: String,
})

defineEmits(['register'])
</script>
