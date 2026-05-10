import React from 'react';
import $ from 'jquery';

const Formation = ({ etudes }) => {
  
  const toggleDetails = (id) => {
    
    $(`#details-${id}`).slideToggle(400); 
    // كيدور السهم باش يبان التفاعل
    $(`#icon-${id}`).toggleClass('rotate');
  };

  return (
    <section className="formation-section">
      <h2>Formation</h2>
      {etudes && etudes.map((item) => (
        <div key={item.id} className="formation-item">
          <div className="formation-header" onClick={() => toggleDetails(item.id)}>
            <h3>{item.diplome} — <span>{item.annee}</span></h3>
            <span id={`icon-${item.id}`} className="arrow">▼</span>
          </div>

          <div id={`details-${item.id}`} className="formation-details" style={{display: 'none'}}>
            <p><strong>Établissement:</strong> {item.etablissement}</p>
            <p>{item.details}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Formation;