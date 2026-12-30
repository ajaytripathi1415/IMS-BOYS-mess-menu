// Weekly Mess Menu Data
const messMenu = {
  monday: [
    { name: "Breakfast", time: "7:30–9:00 AM", items: ["Poha", "Boiled Eggs / Sprouts", "Tea / Coffee", "Milk"] },
    { name: "Lunch", time: "12:30–2:00 PM", items: ["Rajma Masala", "Steamed Rice", "Chapati", "Mix Veg", "Salad & Raita"] },
    { name: "Snacks", time: "4:30–5:30 PM", items: ["Veg Cutlet", "Tea / Coffee"] },
    { name: "Dinner", time: "7:30–9:00 PM", items: ["Paneer Lababdar / Chicken Curry", "Dal Tadka", "Chapati", "Jeera Rice", "Kheer"] }
  ],
  tuesday: [
    { name: "Breakfast", time: "7:30–9:00 AM", items: ["Aloo Paratha", "Curd", "Tea / Coffee", "Milk"] },
    { name: "Lunch", time: "12:30–2:00 PM", items: ["Kadhi Pakora", "Steamed Rice", "Chapati", "Aloo Jeera", "Salad"] },
    { name: "Snacks", time: "4:30–5:30 PM", items: ["Biscuit / Rusks", "Tea / Coffee"] },
    { name: "Dinner", time: "7:30–9:00 PM", items: ["Mix Veg Curry", "Yellow Dal", "Chapati", "Rice", "Gulab Jamun"] }
  ],
  wednesday: [
    { name: "Breakfast", time: "7:30–9:00 AM", items: ["Idli Sambhar", "Coconut Chutney", "Tea / Coffee", "Milk"] },
    { name: "Lunch", time: "12:30–2:00 PM", items: ["Chole Masala", "Bhatura / Chapati", "Jeera Rice", "Salad"] },
    { name: "Snacks", time: "4:30–5:30 PM", items: ["Maggi / Noodles", "Tea / Coffee"] },
    { name: "Dinner", time: "7:30–9:00 PM", items: ["Egg Curry / Shahi Paneer", "Dal Fry", "Chapati", "Rice", "Ice Cream"] }
  ],
  thursday: [
    { name: "Breakfast", time: "7:30–9:00 AM", items: ["Bread Omelette / Sprouts", "Butter & Toast", "Tea / Coffee", "Milk"] },
    { name: "Lunch", time: "12:30–2:00 PM", items: ["Dal Makhani", "Plain Rice", "Chapati", "Bhindi Fry", "Salad"] },
    { name: "Snacks", time: "4:30–5:30 PM", items: ["Samosa", "Chutney & Tea"] },
    { name: "Dinner", time: "7:30–9:00 PM", items: ["Matar Mushroom / Chicken Korma", "Dal Palak", "Chapati", "Rice", "Fruit Custard"] }
  ],
  friday: [
    { name: "Breakfast", time: "7:30–9:00 AM", items: ["Upma", "Chutney", "Tea / Coffee", "Milk"] },
    { name: "Lunch", time: "12:30–2:00 PM", items: ["Sambhar Rice", "Friedums", "Chapati", "Cabbage Poriyal", "Salad"] },
    { name: "Snacks", time: "4:30–5:30 PM", items: ["Bread Pakora", "Tea / Coffee"] },
    { name: "Dinner", time: "7:30–9:00 PM", items: ["Paneer Bhurji / Egg Bhurji", "Dal Tadka", "Chapati", "Pulao", "Halwa"] }
  ],
  saturday: [
    { name: "Breakfast", time: "7:30–9:00 AM", items: ["Chole Kulche", "Tea / Coffee", "Milk"] },
    { name: "Lunch", time: "12:30–2:00 PM", items: ["Dal Fry", "Steamed Rice", "Chapati", "Aloo Gobi", "Raita"] },
    { name: "Snacks", time: "4:30–5:30 PM", items: ["Puff / Patty", "Tea / Coffee"] },
    { name: "Dinner", time: "7:30–9:00 PM", items: ["Chicken Biryani / Veg Biryani", "Mirchi Ka Salan", "Raita", "Rasgulla"] }
  ],
  sunday: [
    { name: "Breakfast", time: "7:30–9:00 AM", items: ["Puri Sabji", "Jalebi", "Tea / Coffee", "Milk"] },
    { name: "Lunch", time: "12:30–2:00 PM", items: ["Shahi Paneer", "Veg Pulao", "Chapati", "Dal Makhani", "Boondi Raita"] },
    { name: "Snacks", time: "4:30–5:30 PM", items: ["French Fries", "Tea / Coffee"] },
    { name: "Dinner", time: "7:30–9:00 PM", items: ["Special Thali (Dal, Paneer, Rice, Roti, Papad, Sweet)", "Ice Cream"] }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const dayTabs = document.querySelectorAll(".day-tab");
  const mealsGrid = document.getElementById("mealsGrid");
  const detailPanel = document.getElementById("detailPanel");
  const detailTitle = document.getElementById("detailTitle");
  const detailTime = document.getElementById("detailTime");
  const detailItems = document.getElementById("detailItems");
  const closeDetail = document.getElementById("closeDetail");

  // Function to render meals for the selected day
  function renderMeals(day) {
    mealsGrid.innerHTML = "";
    const dayMeals = messMenu[day] || [];
    
    dayMeals.forEach(meal => {
      const card = document.createElement("div");
      card.className = "meal-card";
      card.innerHTML = `
        <div class="meal-card-header">
          <h4>${meal.name}</h4>
          <span class="meal-time">${meal.time}</span>
        </div>
        <ul class="meal-preview-list">
          ${meal.items.slice(0, 3).map(item => `<li>• ${item}</li>`).join("")}
          ${meal.items.length > 3 ? `<li class="more-items">+ ${meal.items.length - 3} more items...</li>` : ""}
        </ul>
      `;
      
      // Open detailed view when card is clicked
      card.addEventListener("click", () => {
        openDetailPanel(meal);
      });
      
      mealsGrid.appendChild(card);
    });
  }

  // Function to display the detail panel
  function openDetailPanel(meal) {
    detailTitle.textContent = meal.name;
    detailTime.textContent = meal.time;
    detailItems.innerHTML = meal.items.map(item => `<div class="detail-item">✓ ${item}</div>`).join("");
    detailPanel.classList.add("active");
  }

  // Close panel event
  closeDetail.addEventListener("click", () => {
    detailPanel.classList.remove("active");
  });

  // Day tab switching event
  dayTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      dayTabs.endswith?.forEach?.(t => t.classList.remove("active")); // Fallback clean loop
      dayTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const selectedDay = tab.getAttribute("data-day");
      renderMeals(selectedDay);
    });
  });

  // Default render for Monday on page load
  renderMeals("monday");
});