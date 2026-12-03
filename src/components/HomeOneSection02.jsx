import React, { useState } from 'react';

function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function HomeOneSection02() {
  const today = getToday();
  const [pickUpDate, setPickUpDate] = useState('');
  const [dropOffDate, setDropOffDate] = useState('');
  const [boatType, setBoatType] = useState('all');
  const [message, setMessage] = useState('');
  const [searchCompleted, setSearchCompleted] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!pickUpDate || !dropOffDate) {
      setMessage('Silakan pilih tanggal keberangkatan dan tanggal pengembalian.');
      setSearchCompleted(false);
      return;
    }

    if (dropOffDate < pickUpDate) {
      setMessage('Tanggal pengembalian tidak boleh lebih awal dari tanggal keberangkatan.');
      setSearchCompleted(false);
      return;
    }

    const typeLabel = {
      all: 'Semua tipe',
      boat: 'Boat',
      ship: 'Ship',
      speed: 'Boat Speed',
    }[boatType];

    setMessage(`Pencarian demo diterima: ${typeLabel}, ${pickUpDate} sampai ${dropOffDate}. Daftar kapal dapat dilihat pada bagian di bawah.`);
    setSearchCompleted(true);
  };

  return (
    <section className="elementor-section elementor-top-section elementor-element elementor-element-4125153 elementor-section-boxed elementor-section-height-default tripzap-booking-section" id="booking-search">
      <div className="elementor-container elementor-column-gap-no">
        <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-6cbb817">
          <div className="elementor-widget-wrap elementor-element-populated">
            <form className="tripzap-booking-form row g-3 align-items-end" onSubmit={handleSearch}>
              <div className="col-lg-3 col-md-6">
                <label className="form-label" htmlFor="tripzap-pickup-date">Pick-up Date</label>
                <input
                  className="form-control"
                  type="date"
                  id="tripzap-pickup-date"
                  name="pickupDate"
                  min={today}
                  value={pickUpDate}
                  onChange={(event) => {
                    setPickUpDate(event.target.value);
                    if (dropOffDate && event.target.value > dropOffDate) setDropOffDate('');
                    setMessage('');
                    setSearchCompleted(false);
                  }}
                  required
                />
              </div>

              <div className="col-lg-3 col-md-6">
                <label className="form-label" htmlFor="tripzap-dropoff-date">Drop-off Date</label>
                <input
                  className="form-control"
                  type="date"
                  id="tripzap-dropoff-date"
                  name="dropOffDate"
                  min={pickUpDate || today}
                  value={dropOffDate}
                  onChange={(event) => {
                    setDropOffDate(event.target.value);
                    setMessage('');
                    setSearchCompleted(false);
                  }}
                  required
                />
              </div>

              <div className="col-lg-3 col-md-6">
                <label className="form-label" htmlFor="tripzap-boat-type">Select Type</label>
                <select
                  className="form-select"
                  id="tripzap-boat-type"
                  name="boatType"
                  value={boatType}
                  onChange={(event) => {
                    setBoatType(event.target.value);
                    setMessage('');
                    setSearchCompleted(false);
                  }}
                >
                  <option value="all">All Makes</option>
                  <option value="boat">Boat</option>
                  <option value="ship">Ship</option>
                  <option value="speed">Boat Speed</option>
                </select>
              </div>

              <div className="col-lg-3 col-md-6">
                <button className="btn tripzap-booking-submit w-100" type="submit">Search</button>
              </div>
            </form>
            {message && (
              <div className="tripzap-booking-message" role="status" aria-live="polite">
                <p>{message}</p>
                {searchCompleted && (
                  <button type="button" className="tripzap-booking-results-link" onClick={() => document.getElementById('fleet-of-luxury-boats')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                    Lihat pilihan kapal
                  </button>
                )}
              </div>
            )}
            <p className="tripzap-booking-note">Form ini merupakan simulasi pencarian untuk keperluan demo dan belum terhubung ke sistem pemesanan online.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
