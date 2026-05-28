import React from 'react';

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (window.emailjs) {
      window.emailjs.sendForm('service_gt1tyaa', 'template_q8i9yyu', e.currentTarget)
        .then(() => {
          alert('Message sent successfully!');
          e.target.reset();
        }, (error) => {
          alert('Failed to send message. Please try again.');
          console.error(error);
        });
    } else {
      alert('EmailJS is not loaded yet. Please try again in a moment.');
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Get In <span>Touch</span></h2>
        <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">Let's work together</p>
        <div className="row justify-content-center">
          <div className="col-lg-8" data-aos="fade-up" data-aos-delay="200">
            <div className="contact-card">
              <form id="contactForm" onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="name">Your Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="Ali Raza"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="email">Your Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      placeholder="aliraza@example.com"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label" htmlFor="message">Your Message</label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Write your message here..."
                      required
                    ></textarea>
                  </div>
                  <div className="col-12 text-center mt-4">
                    <button type="submit" className="btn btn-primary-custom px-5">
                      <i className="bi bi-send me-2"></i>Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
