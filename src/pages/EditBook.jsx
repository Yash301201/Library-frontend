import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditBook() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    language: "",
    image: "",
    description: "",
    shelfLocation: "",
    totalCopies: "",
    availableCopies: "",
    loanPeriodDays: "",
    publisher: "",
    publishedYear: "",
    isbn: "",
    rating: ""
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBook();
  }, [id]);

  async function getBook() {

    setLoading(true);
    setError("");

    try {

      const response = await api.get(`/books/${id}`);

      setFormData(response.data);

    } catch (error) {

      console.log("Error fetching book:", error);
      setError("Failed to load book");

    } finally {

      setLoading(false);

    }
  }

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

      await api.put(`/books/${id}`, formData);

      alert("Book updated successfully!");

      navigate("/books");

    } catch (error) {

      console.log("Error updating book:", error);
      alert("Failed to update book");

    }
  }

  if (loading) {
    return <p>Loading book details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="form-container">

      <h1>Edit Book</h1>

      <form onSubmit={handleSubmit}>

        <label>Book Title</label>
        <input
          type="text"
          name="title"
          value={formData.title ?? ""}
          onChange={handleChange}
          required
        />

        <label>Author Name</label>
        <input
          type="text"
          name="author"
          value={formData.author ?? ""}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <input
          type="text"
          name="category"
          value={formData.category ?? ""}
          onChange={handleChange}
          required
        />

        <label>Language</label>
        <input
          type="text"
          name="language"
          value={formData.language ?? ""}
          onChange={handleChange}
          required
        />

        <label>Book Image URL</label>
        <input
          type="text"
          name="image"
          value={formData.image ?? ""}
          onChange={handleChange}
        />

        <label>Book Description</label>
        <textarea
          name="description"
          value={formData.description ?? ""}
          onChange={handleChange}
        />

        <label>Shelf Location</label>
        <input
          type="text"
          name="shelfLocation"
          value={formData.shelfLocation ?? ""}
          onChange={handleChange}
          required
        />

        <label>Total Copies</label>
        <input
          type="number"
          name="totalCopies"
          value={formData.totalCopies ?? ""}
          onChange={handleChange}
          min={1}
          required
        />

        <label>Available Copies</label>
        <input
          type="number"
          name="availableCopies"
          value={formData.availableCopies ?? ""}
          onChange={handleChange}
          min={0}
          required
        />

        <label>Loan Period (Days)</label>
        <input
          type="number"
          name="loanPeriodDays"
          value={formData.loanPeriodDays ?? ""}
          onChange={handleChange}
          min={1}
          required
        />

        <label>Publisher</label>
        <input
          type="text"
          name="publisher"
          value={formData.publisher ?? ""}
          onChange={handleChange}
        />

        <label>Published Year</label>
        <input
          type="number"
          name="publishedYear"
          value={formData.publishedYear ?? ""}
          onChange={handleChange}
          min={1}
        />

        <label>ISBN</label>
        <input
          type="text"
          name="isbn"
          value={formData.isbn ?? ""}
          onChange={handleChange}
        />

        <label>Rating</label>
        <input
          type="number"
          name="rating"
          value={formData.rating ?? ""}
          onChange={handleChange}
          min={0}
          max={5}
          step={0.1}
        />

        <button type="submit" className="submit-btn">
          Update Book
        </button>

      </form>

    </div>
  );
}

export default EditBook;