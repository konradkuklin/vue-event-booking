<template>
  <SectionedCard>
    <div class="space-y-4 items-center flex flex-col">
      <slot> </slot>
      <div>
        <CustomButton @click="retry" v-if="retry"> Retry now</CustomButton>
      </div>
    </div>
  </SectionedCard>
</template>

<script setup>
import SectionedCard from './SectionedCard.vue'
import CustomButton from './CustomButton.vue'

defineProps({
  retry: {
    type: Function,
    required: false,
  },
})
</script>
