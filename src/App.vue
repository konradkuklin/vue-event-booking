<template>
  <main class="container mx-auto my-8 space-y-8">
    <h1 class="text-4xl">Even Booking App</h1>
    <h2 class="text-2xl">All Events</h2>
    <EventList></EventList>
    <h2 class="text-2xl">Your Bookings</h2>
    <BookingList />
  </main>
</template>

<style scoped></style>

<script setup>
import BookingList from './components/BookingList.vue'
import EventList from '@/components/EventList.vue'
</script>
