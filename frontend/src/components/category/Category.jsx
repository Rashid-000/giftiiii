import React from 'react';
import { Link } from 'react-router-dom';
import './Category.css';
// import { MdCreditScore } from "react-icons/md";
// import { MdAccessTimeFilled } from "react-icons/md";

const Category = () => {
  return (
    <section className="categories-section" id="category">
      <div className="features-marquee">
        <div className="features-content">
          <span className="feature">
            {/* <MdCreditScore /> */}
            <img src="/pay.jpg" alt="icon" className="feature-icon" />
            Secure Payment Confidence
          </span>
            <span className="feature">
            <img src="/gifts.jpg" alt="icon" className="feature-icon" />
            Premium Gifts Wrapper
          </span>
          <span className="feature">
            {/* <MdAccessTimeFilled /> */}
            <img src="/avail.avif" alt="icon" className="feature-icon" />
            Dedicated Support, Anytime You Need 24/7 
          </span>
          <span className="feature">
            <img src="/quality.jpg" alt="icon" className="feature-icon" />
            Quality You Love at Prices You Deserve
          </span>
          <span className="feature">
            <img src="/delivery.avif" alt="icon" className="feature-icon" />
            Same Day Delivery
          </span>
           <span className="feature">
            <img src="/gifts.jpg" alt="icon" className="feature-icon" />
            Premium quality Gifts 
          </span>
        </div>
      </div>

      <h2 className="categories-heading">Our Categories</h2>
      <div className="categories-row">
        <Link to="/category/mug-collection" className="category-item">
          <div className="circle">
            <img src="/mug.jpg" alt="Mug Collection" />
          </div>
          <p>Mug Collection</p>
        </Link>
        <Link to="/category/floral-balloons" className="category-item">
          <div className="circle">
            <img src="/cusion.jpg" alt="Floral Balloons" />
          </div>
          <p>Cusion </p>
        </Link>
        <Link to="/category/engagement-gifts" className="category-item">
          <div className="circle">
            <img src="/jwellary.jpg" alt="Engagement Gifts" />
          </div>
          <p> Jewelry</p>
        </Link>
          <Link to="/category/engagement-gifts" className="category-item">
          <div className="circle">
            <img src="/ring.webp" alt="Engagement Gifts" />
          </div>
          <p>Rings</p>
        </Link>
         <Link to="/category/mithai-sweets" className="category-item">
          <div className="circle">
            <img src="/shirt.png" alt="Mithai (Sweets)" />
          </div>
          <p>Shirts</p>
        </Link>
      </div>

     
    </section>
  );
};

export default Category;