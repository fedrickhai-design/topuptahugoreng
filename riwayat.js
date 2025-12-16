const list = document.getElementById("list-riwayat");
const data = JSON.parse(localStorage.getItem("riwayat")) || [];

if(data.length === 0){
  list.innerHTML = "<p>Belum ada transaksi.</p>";
}else{
  data.forEach((item, index) => {
    list.innerHTML += `
      <div class="riwayat-item">
        <b>${index + 1}. ${item.game}</b><br>
        ID: ${item.userid} (${item.server})<br>
        ${item.diamond}<br>
        Pembayaran: ${item.payment}<br>
        Status: <span class="success">${item.status}</span><br>
        <small>${item.waktu}</small>
      </div>
    `;
  });
}
