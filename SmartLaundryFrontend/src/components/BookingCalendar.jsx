import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import "../styles/bookingCalendar.css";
function BookingCalendar({ bookings }) {

    const events = bookings.map((booking) => ({
        title: `${booking.machineNumber} (${booking.startTime} - ${booking.endTime})`,
        date: booking.bookingDate
    }));

    return (
        <FullCalendar

    plugins={[dayGridPlugin, interactionPlugin]}

    initialView="dayGridMonth"

    height="auto"

    aspectRatio={2}

    fixedWeekCount={false}

    events={events}

/>
    );
}

export default BookingCalendar;