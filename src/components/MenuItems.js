import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Make sure this is imported in your root file (e.g., index.js)

function MenuItems({ selectedMenu, addToCart }) {
  return (
    <div className="py-4  min-vh-100">
        <h2 className="mb-4 text-start">{selectedMenu.name}</h2>
      <div className="container">
        {/* Menu Title */}
        

        {/* Grid Layout */}
        <div className="row g-4 ">
          {selectedMenu.items.map((item) => (
            <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-4">
              <div className="card  h-50 w-300 shadow-sm">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.alt}
                  className="card-img-top"
                  style={{ height: '180px', objectFit: 'cover' }}
                />

                {/* Card Body */}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">Price: ₹{item.price}</p>

                  <button
                    className="btn btn-primary mt-auto"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MenuItems;
