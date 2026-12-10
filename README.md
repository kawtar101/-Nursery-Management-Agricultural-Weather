# 🌿 FloraDesk – Nursery Management & Agricultural Weather

## 📌 About the Project

**FloraDesk** is a web-based nursery management application designed to help nursery owners manage their plant inventory, monitor stock levels, and track their inventory value.

The application also integrates real-time weather information to help users make better decisions about plant care.

Built with **HTML5, Tailwind CSS, and Vanilla JavaScript**, FloraDesk provides a simple, responsive, and user-friendly interface for managing nursery operations.

## ✨ Features

### 📊 Dashboard
- Display the total number of plant references.
- Calculate the total quantity of plants in stock.
- Calculate the total inventory value.
- Display inventory statistics dynamically.

### 🌱 Plant Inventory Management
- Load plant data dynamically from a JSON file.
- Add new plants to the inventory.
- Edit existing plant information.
- Delete plants from the inventory.
- Search plants by common or scientific name.
- Filter plants by category.
- Sort plants by name and price.
- Highlight critical stock levels (quantity less than or equal to 5).

### 🌦️ Weather Integration
- Search for weather information by city.
- Retrieve real-time weather data using an external API.
- Display current temperature.
- Display wind speed.
- Display precipitation information.

### ✅ Form Validation
- Validate plant names and scientific names.
- Validate quantity and price.
- Prevent duplicate plant names.
- Display validation errors directly below the corresponding inputs.
- Use Regular Expressions (Regex) to validate user input.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| Tailwind CSS | Styling and responsive design |
| JavaScript (ES6+) | Application logic and interactivity |
| DOM Manipulation | Dynamically update the interface |
| Fetch API | Retrieve external data |
| JSON | Store initial plant inventory |
| Meteosource API | Weather information |
| Git & GitHub | Version control and collaboration |

## 📂 Project Structure

```text
soutenance-croisee/
│
├── assets/
│
├── css/
│   ├── input.css
│   └── output.css
│
├── data/
│   └── plants.json
│
├── js/
│   ├── api.js
│   ├── filters.js
│   ├── main.js
│   ├── plants.js
│   ├