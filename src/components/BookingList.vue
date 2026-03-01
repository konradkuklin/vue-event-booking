<template>
  <section class="grid grid-cols-1 gap-4">
    <template v-if="!loading">
      <ErrorCard :retry="fetchBookings" v-if="error">
        <div class="text-red-500">Could not fetch Bookings</div>
      </ErrorCard>
      <BookingItem
        v-else
        v-for="booking in bookings"
        :key="booking.id"
        :title="booking.eventTitle"
        :status="booking.status"
        @remove-booking="cancelBooking(booking)"
      >
      </BookingItem
    ></template>
    <template v-else>
      <LoadingBookingItem v-for="i in 4" :key="i"></LoadingBookingItem>
    </template>
  </section>
</template>

<script setup>
import BookingItem from '@/components/BookingItem.vue'
import { onMounted } from 'vue'
import LoadingBookingItem from '@/components/LoadingBookingItem.vue'
import useBookings from '@/composables/useBookings'
import ErrorCard from './ErrorCard.vue'

const { bookings, loading, fetchBookings, cancelBooking, error } = useBookings()

onMounted(() => {
  fetchBookings()
})
</script>
