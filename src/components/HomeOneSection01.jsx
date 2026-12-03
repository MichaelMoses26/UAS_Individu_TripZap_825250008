import React from 'react';

const slides = [
  {
    image: '/tripzap-assets/goods-thumb1.png',
    title: 'Our Premier Boats',
    description: 'Enjoy the perfect service and luxury',
  },
  {
    image: '/tripzap-assets/goods-thumb3.png',
    title: 'Boats and Yacht Rentals',
    description: 'Discover a better way to explore the sea',
  },
];

export default function HomeOneSection01() {
  return (
    <section className="elementor-section elementor-top-section elementor-element elementor-element-a319a85 elementor-section-full_width elementor-section-height-default tripzap-hero-section">
      <div
        id="tripzapHeroCarousel"
        className="carousel slide dreamit-slick-slider tripzap-hero-carousel"
        data-bs-ride="carousel"
        data-bs-interval="7000"
        data-bs-pause="hover"
        data-bs-touch="true"
      >
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div className={`carousel-item${index === 0 ? ' active' : ''}`} key={slide.title}>
              <div className="single-slick style-two align-items-center d-flex text-center">
                <div className="slide-img parallax-effect" style={{ backgroundImage: `url("${slide.image}")` }} />
                <div className="container">
                  <div className="hero-text-wrap">
                    <div className="hero-text">
                      <div className="white-color">
                        <h1 className="font-600">{slide.title}</h1>
                        <p>{slide.description}</p>
                        <a className="btn btn-gradient btn-md btn-animated-none" href="/our-yachts">
                          Discover More <i className="flaticon flaticon-right-arrow" aria-hidden="true" />
                        </a>
                      </div>
                      <div className="single_image" aria-hidden="true">
                        <h2 className="font-600">Explore the sea<br />in comfort and style</h2>
                        <div className="slick_shape5 rotateme">
                          <img decoding="async" src="/tripzap-assets/source/home-one/circle2.png" alt="" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="slick_shape4 bounce-animate2" aria-hidden="true">
                  <img decoding="async" src="/tripzap-assets/source/home-one/circle3.png" alt="" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#tripzapHeroCarousel" data-bs-slide="prev" aria-label="Slide sebelumnya">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#tripzapHeroCarousel" data-bs-slide="next" aria-label="Slide berikutnya">
          <span className="carousel-control-next-icon" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
