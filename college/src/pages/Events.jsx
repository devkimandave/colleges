function Events() {
  return (
    <div className="events-page">
      <h1>Welcome to Events</h1>
      <p>Check out our Upcoming Events and join!</p>
      
      <div className="event-list">
        <div className="event-card">
          <h3>Tech Meetup 2026</h3>
          <p><strong>Date:</strong> 15 October 2026</p>
          <p><strong>Location:</strong> Nagpur, Maharashtra</p>
          <p>React, AI, and Web Development </p>
          <button>Register Now</button>
        </div>

        <div className="event-card">
          <h3>Hackathon 2026</h3>
          <p><strong>Date:</strong> 28 October 2026</p>
          <p><strong>Location:</strong> Online</p>
          <p>48 hours Coding Challenge with Prizes</p>
          <button>Register Now</button>
        </div>

        <div className="event-card">
          <h3>Workshop: React Basics</h3>
          <p><strong>Date:</strong> 5 November 2026</p>
          <p><strong>Location:</strong> Nagpur</p>
          <p>Beginners Free React Workshop</p>
          <button>Register Now</button>
        </div>
      </div>
    </div>
  )
}

export default Events