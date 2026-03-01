<script setup>
import SectionedCard from '@/components/SectionedCard.vue'
import CustomButton from '@/components/CustomButton.vue'
import { LoaderCircle, Check } from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps({
  title: String,
  status: String,
})

defineEmits(['removeBooking'])

const pending = computed(() => props.status === 'pending')
const icon = computed(() => (pending.value ? LoaderCircle : Check))
</script>

<template>
  <SectionedCard>
    <div class="flex justify-between">
      <div class="flex space-x-2">
        <div>{{ title }}</div>
        <div><component :is="icon" :class="{ 'animate-spin': pending }" /></div>
      </div>
      <CustomButton variant="danger" @click="$emit('removeBooking')"> Cancel </CustomButton>
    </div>
  </SectionedCard>
</template>
