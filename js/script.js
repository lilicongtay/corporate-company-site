function handleInquirySubmit(event) {
  event.preventDefault();

  const name = document.getElementById('visitorName').value.trim();
  const email = document.getElementById('visitorEmail').value.trim();
  const company = document.getElementById('visitorCompany').value.trim();
  const country = document.getElementById('visitorCountry').value.trim();
  const message = document.getElementById('visitorMessage').value.trim();

  if (!name || !email || !message) {
    alert("Vui lòng nhập đầy đủ thông tin bắt buộc.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Email không hợp lệ.");
    return;
  }

  const info =
    "Chúc mừng...!!!\n" +
    `Họ & Tên : ${name}\n` +
    `Email : ${email}\n` +
    `Công ty : ${company || '—'}\n` +
    `Quốc gia : ${country || '—'}\n` +
    `Nội dung : ${message}`;

  alert(info);
}

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('inquiryForm');
  if (form) form.addEventListener('submit', handleInquirySubmit);
});