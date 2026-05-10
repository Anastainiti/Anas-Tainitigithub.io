import React from 'react';
import $ from 'jquery';

const ContactForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = $('#name').val();
    const email = $('#email').val();
    const message = $('#message').val();

    if (!name || !email || !message) {
      alert("عافاك عمر كاع الخانات!");
    } else {
      alert("شكراً " + name + "! الميساج وصل.");
      $('#contact-form')[0].reset();
    }
  };

  return (
    <section className="contact">
      <h2>Contact</h2>
      <form id="contact-form" onSubmit={handleSubmit}>
        <input type="text" id="name" placeholder="Nom complet" />
        <input type="email" id="email" placeholder="Email" />
        <textarea id="message" placeholder="Votre message"></textarea>
        <button type="submit">Envoyer</button>
      </form>
    </section>
  );
};

export default ContactForm;