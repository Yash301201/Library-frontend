import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function AddBook() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
  title: "",
  author: "",
  category: "",
  language: "English",
  image: "",
  description: "",
  shelfLocation: "",
  totalCopies: "",
  availableCopies: "",
  loanPeriodDays: 14,
  publisher: "",
  publishedYear: "",
  isbn: "",
  rating: ""
});

  function handleChange(e) {
  const { name, value, type } = e.target;

  setFormData({
    ...formData,
    [name]: type === "number" && value !== ""
      ? Number(value)
      : value
  });
}

  async function handleSubmit(e) {
    e.preventDefault();
    if (formData.availableCopies > formData.totalCopies) {
  alert("Available copies cannot exceed total copies");
  return;
}

    try {
      await api.post("/books", formData);

      alert("Book added successfully!");

      navigate("/books");

    } catch (error) {
      console.log(error);
      alert("Error adding book");
    }
  }

  return (
  <div className="form-container">
    <h1>Add New Book</h1>

    <form onSubmit={handleSubmit}>

      <label>Book Title</label>
      <input
        type="text"
        name="title"
        placeholder="Book Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <label>Author Name</label>
      <input
        type="text"
        name="author"
        placeholder="Author Name"
        value={formData.author}
        onChange={handleChange}
        required
      />

      <label>Category</label>
      <input
        type="text"
        name="category"
        placeholder="Book Category"
        value={formData.category}
        onChange={handleChange}
        required
      />

      <label>Language</label>
      <input
        type="text"
        name="language"
        placeholder="Book Language"
        value={formData.language}
        onChange={handleChange}
        required
      />

      <label>Book Image URL</label>
      <input
        type="text"
        name="image"
        placeholder="Book Image URL"
        value={formData.image}
        onChange={handleChange}
      />

      <label>Book Description</label>
      <textarea
        name="description"
        placeholder="Book Description"
        value={formData.description}
        onChange={handleChange}
      />

      <label>Shelf Location</label>
      <input
        type="text"
        name="shelfLocation"
        placeholder="Example: F-01"
        value={formData.shelfLocation}
        onChange={handleChange}
        required
      />

      <label>Total Copies</label>
      <input
        type="number"
        name="totalCopies"
        placeholder="Total Copies"
        value={formData.totalCopies}
        onChange={handleChange}
        min={1}
        required
      />

      <label>Available Copies</label>
      <input
        type="number"
        name="availableCopies"
        placeholder="Available Copies"
        value={formData.availableCopies}
        onChange={handleChange}
        min={0}
        required
      />

      <label>Loan Period (Days)</label>
      <input
        type="number"
        name="loanPeriodDays"
        value={formData.loanPeriodDays}
        onChange={handleChange}
        min={1}
        required
      />

      <label>Publisher</label>
      <input
        type="text"
        name="publisher"
        placeholder="Publisher Name"
        value={formData.publisher}
        onChange={handleChange}
      />

      <label>Published Year</label>
      <input
        type="number"
        name="publishedYear"
        placeholder="Published Year"
        value={formData.publishedYear}
        onChange={handleChange}
        min={1}
      />

      <label>ISBN</label>
      <input
        type="text"
        name="isbn"
        placeholder="ISBN Number"
        value={formData.isbn}
        onChange={handleChange}
      />

      <label>Rating</label>
      <input
        type="number"
        name="rating"
        placeholder="Rating out of 5"
        value={formData.rating}
        onChange={handleChange}
        min={0}
        max={5}
        step={0.1}
      />

      <button type="submit" className="submit-btn">
        Add Book
      </button>

    </form>
  </div>
);
}

export default AddBook;
