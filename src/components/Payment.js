function Payment() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    if (!form.checkValidity()) {
      form.classList.add("was-submitted");
      return;
    }

    alert("Payment details submitted successfully!");
    form.reset();
    form.classList.remove("was-submitted");
  };

  return (
    <div className="payment-page">
      <h2>Payment Details</h2>

      <form className="payment-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <input type="text" required />
            <p className="invalid">Please enter first name.</p>
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input type="text" required />
            <p className="invalid">Please enter last name.</p>
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" required />
            <p className="invalid">Please enter phone number.</p>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Address</label>
            <input type="text" required />
            <p className="invalid">Please provide your address.</p>
          </div>

          <div className="form-group">
            <label>State</label>
            <select required>
              <option value="">Choose...</option>
              <option>Tamil Nadu</option>
              <option>Kerala</option>
              <option>Karnataka</option>
            </select>
            <p className="invalid">Please select a valid state.</p>
          </div>

          <div className="form-group">
            <label>Pin Code</label>
            <input type="text" required />
            <p className="invalid">Please provide a valid pin code.</p>
          </div>
        </div>

        <button type="submit">Submit Payment</button>
      </form>
    </div>
  );
}

export default Payment;