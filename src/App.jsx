import React, { useState } from 'react';
import { movies } from './moviesData';
import './App.css';

function App() {
  const [currentTab, setCurrentTab] = useState('movies');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [bookingStep, setBookingStep] = useState(1); 
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const totalSeats = Array.from({ length: 24 }, (_, i) => i + 1);
  const getSeatInfo = (num) => num > 12 ? { type: 'VIP', price: 8000 } : { type: 'Standard', price: 5000 };

  const handleSeatClick = (num) => {
    selectedSeats.includes(num)
      ? setSelectedSeats(selectedSeats.filter(s => s !== num))
      : setSelectedSeats([...selectedSeats, num]);
  };

  const calculateTotal = () => selectedSeats.reduce((sum, num) => sum + getSeatInfo(num).price, 0);

  const closeBookingModal = () => {
    setSelectedMovie(null);
    setBookingStep(1);
    setSelectedSeats([]);
    setFormData({ name: '', email: '', phone: '' });
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <h1 className="logo" onClick={() => setCurrentTab('movies')} style={{cursor: 'pointer'}}>
          Canal Olympia <span>Kigali</span>
        </h1>
        <nav>
          <button 
            className={`nav-btn ${currentTab === 'movies' ? 'active' : ''}`} 
            onClick={() => setCurrentTab('movies')}
          >
            Now Showing
          </button>
          <button 
            className={`nav-btn ${currentTab === 'about' ? 'active' : ''}`} 
            onClick={() => setCurrentTab('about')}
          >
            About
          </button>
        </nav>
      </header>

      <section className="hero">
        <h2>Experience Cinema in Rwanda</h2>
        <p>Book your favorite movies easily online.</p>
      </section>

      <main className="main-content">
        {currentTab === 'movies' && (
          <div className="animate-fade">
            <h3 className="section-title">Now Showing</h3>
            <div className="movie-grid">
              {movies.map((movie) => (
                <div key={movie.id} className="movie-card">
                  <div className="text-poster">
                    <span className="poster-emoji">{movie.emoji}</span>

                  </div>
                  <div className="movie-info">
                    <h4>{movie.title}</h4>
                    <p className="genre">{movie.genre}</p>
                    <p className="details">⏱ {movie.duration} | 🗣 {movie.language}</p>
                    <button className="book-btn" onClick={() => setSelectedMovie(movie)}>
                      Book Tickets
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentTab === 'about' && (
          <div className="about-page animate-fade">
            <h3 className="section-title">About the Cinema</h3>
            <div className="about-card">
              <h4>Canal Olympia Rebero Kigali</h4>
              <p className="about-lead">Rwanda's premier eco-responsible cinema and open-air theater venue.</p>
              
              <div className="about-grid">
                <div className="about-info-box">
                  <h5>🌱 Eco-Friendly Hub</h5>
                  <p>Canal Olympia venues are entirely powered by solar energy installations, cutting out carbon footprints while bringing premium laser projections to life.</p>
                </div>
                <div className="about-info-box">
                  <h5>📍 Great Location</h5>
                  <p>Perched beautifully on Rebero Hill within the Kigali Cultural Village, offering incredible panoramic views of the city skyline during evening showtimes.</p>
                </div>
              </div>

              <div className="pricing-info-block">
                <h5>Ticket Classes Reference</h5>
                <ul>
                  <li><strong>Standard Admission:</strong> 5,000 RWF (Front and Middle Rows)</li>
                  <li><strong>VIP Luxury Admission:</strong> 8,000 RWF (Premium Back Row Leather Loungers)</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>

      {selectedMovie && (
        <div className="modal-overlay" onClick={closeBookingModal}>
          <div className="modal-card animate-scale" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={closeBookingModal}>&times;</button>

            <div className="steps-indicator">
              <span className={bookingStep === 1 ? "step active" : "step"}>1. Seats</span>
              <span className="step-line"></span>
              <span className={bookingStep === 2 ? "step active" : "step"}>2. Details</span>
              <span className="step-line"></span>
              <span className={bookingStep === 3 ? "step active" : "step"}>3. Pass</span>
            </div>

            {bookingStep === 1 && (
              <div className="animate-fade">
                <h3 className="flow-title">Choose Seats for <span className="highlight">{selectedMovie.title}</span></h3>
                <div className="cinema-screen">SCREEN</div>
                <div className="seats-grid">
                  {totalSeats.map((num) => (
                    <button
                      key={num}
                      className={`seat ${getSeatInfo(num).type.toLowerCase()} ${selectedSeats.includes(num) ? 'selected' : ''}`}
                      onClick={() => handleSeatClick(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>

                <div className="legend">
                  <div className="legend-item"><span className="seat-sample standard-sample"></span> Standard (5k)</div>
                  <div className="legend-item"><span className="seat-sample vip-sample"></span> VIP (8k)</div>
                  <div className="legend-item"><span className="seat-sample selected"></span> Chosen</div>
                </div>

                <div className="action-row">
                  <p className="running-total">Total: <span>{calculateTotal().toLocaleString()} RWF</span></p>
                  <button className="next-btn" disabled={selectedSeats.length === 0} onClick={() => setBookingStep(2)}>
                    Next Info →
                  </button>
                </div>
              </div>
            )}

            {bookingStep === 2 && (
              <div className="animate-fade">
                <h3 className="flow-title">Guest Details</h3>
                <form className="checkout-form" onSubmit={(e) => { e.preventDefault(); setBookingStep(3); }}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" required placeholder="e.g. Keza Alice" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" required placeholder="0788XXXXXX" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                  </div>

                  <div className="mini-summary">
                    <p>🎟 <strong>{selectedSeats.length} Tickets</strong> (Seats: {selectedSeats.join(', ')})</p>
                    <p>💰 <strong>Total due:</strong> {calculateTotal().toLocaleString()} RWF</p>
                  </div>

                  <div className="action-row">
                    <button type="button" className="back-btn" onClick={() => setBookingStep(1)}>← Back</button>
                    <button type="submit" className="confirm-btn">Confirm Pass</button>
                  </div>
                </form>
              </div>
            )}

            {bookingStep === 3 && (
              <div className="ticket-pass animate-fade">
                <div className="ticket-header">
                  <h4>CANAL OLYMPIA PASS</h4>
                </div>
                <div className="ticket-body">
                  <h3>{selectedMovie.title}</h3>
                  <div className="ticket-details">
                    <p><strong>Name:</strong> {formData.name}</p>
                    <p><strong>Seats:</strong> {selectedSeats.join(', ')}</p>
                    <p><strong>Price:</strong> {calculateTotal().toLocaleString()} RWF</p>
                  </div>
                  <div className="mock-qrcode">📱 VALID ENTRY CODE</div>
                </div>
                <button className="done-btn" onClick={closeBookingModal}>Finish & Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
