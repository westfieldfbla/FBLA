document.addEventListener('DOMContentLoaded', () => {
  const eventsGrid = document.querySelector('.events-grid');
  if (!eventsGrid) return;

  // Helper function to parse date string from event-date element
  function parseEventDate(dateStr) {
    // dateStr example: "📅 September 17, 2025"
    // Remove the calendar emoji and trim
    const cleanStr = dateStr.replace('📅', '').trim();
    return new Date(cleanStr);
  }

  // Get all event cards
  const eventCards = Array.from(eventsGrid.querySelectorAll('.event-card'));

  // Filter out past events
  const now = new Date();
  const upcomingEvents = eventCards.filter(card => {
    const dateElem = card.querySelector('.event-date');
    if (!dateElem) return false;
    const eventDate = parseEventDate(dateElem.textContent);
    return eventDate >= now;
  });

  // Sort upcoming events by date ascending
  upcomingEvents.sort((a, b) => {
    const dateA = parseEventDate(a.querySelector('.event-date').textContent);
    const dateB = parseEventDate(b.querySelector('.event-date').textContent);
    return dateA - dateB;
  });

  // Clear current events grid
  eventsGrid.innerHTML = '';

  // Append sorted upcoming events
  upcomingEvents.forEach(event => eventsGrid.appendChild(event));
});
