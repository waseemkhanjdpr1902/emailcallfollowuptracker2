document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("followupForm");
  const tableBody = document.getElementById("followupTable");

  let followups = JSON.parse(localStorage.getItem("followups")) || [];

  function renderTable() {
    tableBody.innerHTML = "";
    followups.forEach((item, index) => {
      const row = `
        <tr>
          <td>${item.email}</td>
          <td>${item.subject}</td>
          <td>${item.date}</td>
          <td class="status-${item.status}">${item.status}</td>
          <td>
            <button onclick="markSent(${index})">Mark Sent</button>
            <button onclick="deleteItem(${index})">Delete</button>
          </td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  }

  window.markSent = function(index) {
    followups[index].status = "sent";
    localStorage.setItem("followups", JSON.stringify(followups));
    renderTable();
  };

  window.deleteItem = function(index) {
    followups.splice(index, 1);
    localStorage.setItem("followups", JSON.stringify(followups));
    renderTable();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const date = document.getElementById("date").value;

    followups.push({
      email,
      subject,
      date,
      status: "pending"
    });

    localStorage.setItem("followups", JSON.stringify(followups));
    form.reset();
    renderTable();
  });

  renderTable();
});