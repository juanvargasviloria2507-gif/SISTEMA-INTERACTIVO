# 📝 Notes List - DOM Manipulation

A simple and functional web application to manage notes using vanilla JavaScript, DOM manipulation, and Local Storage.

## 🎯 Description

This project is a notes list application that allows users to create, view, and delete notes dynamically. Notes are stored in the browser's Local Storage, so they persist even after closing and reopening the page.

## ✨ Features

- ✅ **Add notes**: Create new notes through a simple form
- ❌ **Delete notes**: Each note has its own delete button
- 💾 **Data persistence**: Notes are automatically saved to Local Storage
- 🔄 **Automatic loading**: When reloading the page, saved notes are restored
- 🎨 **Clean and modern interface**: Responsive design with modern CSS
- ⚡ **Validation**: Prevents the creation of empty notes

## 🛠️ Technologies Used

- **HTML5**: Semantic structure of the application
- **CSS3**: Modern styles with Flexbox
- **JavaScript (ES6+)**: Application logic and DOM manipulation
- **Local Storage API**: Data persistence in the browser

## 📁 Project Structure

```
HU3-M3/
│
├── css/
│   └── style.css          # Application styles
├── evidencias/
│   └── vacio.jpg          # Evidence of empty list
│   └── con_notas.jpg      # Evidence of list with notes
│   └── eliminando.jpg     # Evidence of deleting a note
│   └── arreglo.jpg       # Evidence of array in console
├── main.js                # Main JavaScript logic
├── manipulacion_dom.html  # HTML structure
└── README.md              # This file
```

## 🚀 Installation and Usage

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies or installations required

### Steps to Run

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd HU3-M3
   ```

2. **Open the HTML file**
   - Option 1: Open `manipulacion_dom.html` directly in your browser
   - Option 2: Use a local server such as Live Server in VS Code

3. **Ready to use!**
   - Type a note in the text field
   - Press the "Agregar" (Add) button
   - Your note will appear in the list
   - Use the "Eliminar" (Delete) button to remove notes

## 💻 Technical Features

### DOM Manipulation

The project demonstrates several DOM manipulation techniques:

- `document.getElementById()`: Selecting elements by ID
- `document.querySelector()`: Selecting elements with CSS selectors
- `document.createElement()`: Dynamic creation of elements
- `appendChild()`: Inserting elements into the DOM
- `removeChild()`: Removing elements from the DOM

### Data Management

- **Notes array**: Stores all notes in memory
- **Local Storage**: Persists data using `localStorage.setItem()` and `localStorage.getItem()`
- **JSON**: Serialization and deserialization of data with `JSON.stringify()` and `JSON.parse()`

### Events

- `addEventListener("click")`: Handling button clicks
- Empty input validation
- Automatic form clearing after adding a note
- Auto-focus on the input for better UX

## 🎨 Design Features

- **Centered layout**: Uses Flexbox to center the content
- **Responsive**: Adapts to different screen sizes
- **Soft color palette**: Light blue background with pleasant contrast
- **Shadows and rounded borders**: For a modern look
- **Consistent spacing**: Well-defined margins and padding

## 📝 Usage Example

1. When opening the application, you will see a text field and an "Agregar" button
2. Type "Buy milk" in the field
3. Click "Agregar"
4. The note will appear in the list with an "Eliminar" button
5. If you reload the page, the note will still be there
6. Click "Eliminar" to remove the note

## 🔍 Highlighted Code

### Add Note
```javascript
boton.addEventListener("click", () => {
    if (input.value.trim() === "") {
        alert("Por favor escribe una nota");
        return;
    }
    const nuevaNota = input.value;
    notas.push(nuevaNota);
    crearNota(nuevaNota);
    guardarNotas();
    input.value = "";
    input.focus();
});
```

### Persistence with Local Storage
```javascript
function guardarNotas() {
    localStorage.setItem("notas", JSON.stringify(notas));
}
```

## 🐛 Debugging

The code includes several `console.log()` statements to facilitate debugging:
- Verification of DOM elements
- Confirmation when adding notes
- Confirmation when deleting notes
- Number of notes loaded at startup

## 🤝 Contributing

Contributions are welcome. If you want to improve this project:

1. Fork the repository
2. Create a branch for your feature (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author
Juan Vargas
Project created as an exercise in DOM manipulation and Local Storage usage.

---

