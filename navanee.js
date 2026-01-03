
document.addEventListener("DOMContentLoaded", () => {
  const donorForm = document.getElementById("donorForm");
  const donorList = document.getElementById("donorList");

  donorForm.addEventListener("submit", (event) => {
    event.preventDefault(); 
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const weight = document.getElementById("weight").value.trim();
    const bloodGroup = document.getElementById("bloodGroup").value;
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    if (!name || !age || !weight || !bloodGroup || !phone || !address) {
      alert("Please fill in all fields!");
      return;
    }
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>Name:</strong> ${name} | 
      <strong>Age:</strong> ${age} | 
      <strong>Weight:</strong> ${weight}kg | 
      <strong>Blood Group:</strong> ${bloodGroup} | 
      <strong>Phone:</strong> ${phone} | 
      <strong>Address:</strong> ${address}
    `;
    donorList.appendChild(li);
    donorForm.reset();
  });
});
