document.addEventListener("DOMContentLoaded", () => {

  console.log("JS Loaded ✅");

  /************ CART ************/
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  window.addToCart = function(service, price) {
    cart.push({ service, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateMiniCart();
    alert(service + " added to cart");
  };

  function updateMiniCart() {
    const count = document.getElementById("cartCount");
    const total = document.getElementById("cartTotal");

    if (!count || !total) return;

    count.textContent = cart.length;
    total.textContent = cart.reduce((sum, i) => sum + i.price, 0);
  }

  updateMiniCart();

  /************ CONTACT ************/
  window.saveContact = function(e) {
    e.preventDefault();

    const contact = {
      name: document.getElementById("c-name").value,
      email: document.getElementById("c-email").value,
      message: document.getElementById("c-message").value,
      date: new Date().toLocaleString()
    };

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    contacts.push(contact);
    localStorage.setItem("contacts", JSON.stringify(contacts));

    alert("Contact saved successfully!");
    e.target.reset();
  };

  /************ FEEDBACK ************/
  window.saveFeedback = function(e) {
    e.preventDefault();

    const feedback = {
      name: document.getElementById("f-name").value,
      message: document.getElementById("f-message").value,
      date: new Date().toLocaleString()
    };

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbacks.push(feedback);
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    alert("Feedback saved successfully!");
    e.target.reset();
  };

  /************ ADMIN LOGIN ************/
  window.adminLogin = function() {
    const password = prompt("Enter admin password");

    if (password === "admin123") {
      document.getElementById("adminExport").style.display = "inline-block";
      alert("Admin access granted");
    } else {
      alert("Wrong password");
    }
  };

  /************ EXPORT CSV (FIXED) ************/
  window.exportExcel = function() {
    console.log("Export clicked");

    const contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    if (contacts.length === 0 && feedbacks.length === 0) {
      alert("No data to export");
      return;
    }

    let csv = "TYPE,NAME,EMAIL,MESSAGE,DATE\n";

    contacts.forEach(c => {
      csv += `Contact,${c.name},${c.email},"${c.message}",${c.date}\n`;
    });

    feedbacks.forEach(f => {
      csv += `Feedback,${f.name},,"${f.message}",${f.date}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "pixelwave_data.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  };

});
