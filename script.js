// โหลดสินค้าอะไหล่จาก JSON
async function loadParts() {
  const response = await fetch("parts.json");
  const parts = await response.json();

  const partList = document.getElementById("part-list");

  parts.forEach(part => {
    const div = document.createElement("div");
    div.className = "bg-white shadow-lg rounded-lg p-4 hover:scale-105 transition transform";
    div.innerHTML = `
      <img src="${part.image}" alt="${part.name}" class="w-full h-40 object-cover rounded">
      <h3 class="text-lg font-bold mt-2">${part.name}</h3>
      <p class="text-sm text-gray-500">${part.make}</p>
      <p class="text-orange-600 font-semibold mt-1">${part.price}</p>
      <button class="mt-2 w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition">สั่งซื้อ</button>
    `;
    partList.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", loadParts);
