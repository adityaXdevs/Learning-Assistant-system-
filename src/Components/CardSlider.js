import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const CardSlider = () => {
  const cards = [
    {
      title: 'SRM Institute',
      text: 'Online MBA Degree Program',
      duration: '2 years ・ Online',
      imgSrc: require('../img/py.jpeg'), // Adjust the path as necessary
    },
    {
      title: 'SRM Institute',
      text: 'Online MBA Degree Program',
      duration: '2 years ・ Online',
      imgSrc: require('../img/py.jpeg'), // Adjust the path as necessary
    },
    {
      title: 'SRM Institute',
      text: 'Online MBA Degree Program',
      duration: '2 years ・ Online',
      imgSrc: require('../img/py.jpeg'), // Adjust the path as necessary
    },
    {
      title: 'SRM Institute',
      text: 'Online MBA Degree Program',
      duration: '2 years ・ Online',
      imgSrc: require('../img/py.jpeg'), // Adjust the path as necessary
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Show 3 cards at a time
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2, // Show 2 cards on medium screens
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1, // Show 1 card on small screens
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="card-frame" style={{ width: '100%', maxWidth: '1100px', margin: 'auto' }}>
      <Slider {...settings}>
        {cards.map((card, index) => (
          <div className="degree-card" key={index} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '15px' }}>
            <div className="degree-card-img-wrapper">
              <span className="badge bg-warning text-dark sponsored-badge">SPONSORED</span>
              <img src={card.imgSrc} className="degree-card-img-top" alt={card.title} style={{ width: '100%', height: 'auto' }} />
            </div>
            <div className="degree-card-body">
              <h5 className="degree-card-title">{card.title}</h5>
              <p className="degree-card-text">{card.text}</p>
              <p>{card.duration}</p>
              <button className="btn btn-link">Download Brochure</button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CardSlider;
