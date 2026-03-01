import { ref } from 'vue'

const bookings = ref([])
const loading = ref(false)
const error = ref(null)

const fetchBookings = async () => {
  error.value = null
  loading.value = true
  try {
    const response = await fetch(' http://localhost:3001/bookings')
    bookings.value = await response.json()
  } catch (e) {
    error.value = e
  } finally {
    loading.value = false
  }
}

const findBookingById = (id) => {
  const index = bookings.value.findIndex((b) => b.id === id)
  return index
}

const cancelBooking = async (booking) => {
  const index = findBookingById(booking.id)
  const originalBooking = bookings.value[index]
  console.log(index)
  // console.log('canceled', booking)
  // bookings.value.splice(booking, 1)
  bookings.value.splice(index, 1)
  try {
    const response = await fetch(`http://localhost:3001/bookings/${booking.id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Something went wrong')
    }
  } catch (e) {
    console.error('failed to cancel', e)
    bookings.value.splice(index, 0, originalBooking)
  }
}

const registerEvent = async (event) => {
  if (bookings.value.some((booking) => booking.eventId === event.id)) {
    alert('already registered')
    return
  }

  const newBooking = {
    id: Date.now(),
    userId: 1,
    eventId: event.id,
    eventTitle: event.title,
    status: 'pending',
  }

  bookings.value.push(newBooking)

  try {
    const response = await fetch('http://localhost:3001/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newBooking, status: 'confirmed' }),
    })

    if (response.ok) {
      const index = findBookingById(newBooking.id)
      bookings.value[index] = await response.json()
      // const test = await response.json()
      console.log(bookings.value[index])
    } else {
      throw new Error('Failed to confirm booking')
    }
  } catch (e) {
    console.error('failed to refister to event:', e)
    bookings.value = bookings.value.filter((b) => b.id !== newBooking.id)
  }
}

export default function useBookings() {
  return {
    bookings,
    loading,
    error,
    fetchBookings,
    cancelBooking,
    registerEvent,
  }
}
