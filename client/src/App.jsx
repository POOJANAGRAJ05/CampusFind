
import { useState, useEffect } from "react";
import "./App.css";
import { getItems, createItem, updateItem, deleteItem } from "./api";

function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [image, setImage] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    type: "Lost",
  });

  // Normalize capitalization and extra spaces
  const normalizeLabel = (value) => {
    if (!value) return "";

    return value
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  // Fetch all items
  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await getItems();
      setItems(response.data.items || []);
      setError("");
    } catch (err) {
      setError("Unable to load items. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Submit a report
  const submitItem = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (key === "category" || key === "location") {
          formData.append(key, normalizeLabel(value));
        } else {
          formData.append(key, value.trim());
        }
      });

      if (image) {
        formData.append("image", image);
      }

      await createItem(formData);

      setForm({
        title: "",
        description: "",
        category: "",
        location: "",
        type: "Lost",
      });

      setImage(null);
      setShowForm(false);
      await fetchItems();
    } catch (err) {
      setError("Failed to submit report.");
    }
  };

  // Mark item as returned
  const markReturned = async (id) => {
    try {
      await updateItem(id, { status: "Returned" });
      await fetchItems();
    } catch (err) {
      setError("Failed to update item status.");
    }
  };

  // Delete report
  const removeItem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) {
      return;
    }

    try {
      await deleteItem(id);
      await fetchItems();
    } catch (err) {
      setError("Failed to delete item.");
    }
  };

  // Unique normalized categories
  const categories = [
    ...new Set(
      items
        .map((item) => normalizeLabel(item.category))
        .filter(Boolean)
    ),
  ].sort();

  // Unique normalized locations
  const locations = [
    ...new Set(
      items
        .map((item) => normalizeLabel(item.location))
        .filter(Boolean)
    ),
  ].sort();

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchesType =
      filter === "All" ||
      item.type?.toLowerCase() === filter.toLowerCase();

    const matchesCategory =
      categoryFilter === "All" ||
      normalizeLabel(item.category) === categoryFilter;

    const matchesLocation =
      locationFilter === "All" ||
      normalizeLabel(item.location) === locationFilter;

    const searchText = [
      item.title,
      item.description,
      item.category,
      item.location,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchText.includes(search.trim().toLowerCase());

    return (
      matchesType &&
      matchesCategory &&
      matchesLocation &&
      matchesSearch
    );
  });

  return (
    <div className="app">
      <header>
        <h1>CampusFind</h1>
        <p>Lost something? Found something? Let's reunite it.</p>
      </header>

      <main>
        <div className="hero">
          <h2>Find what's lost. Return what's found.</h2>
          <p>Your campus community, helping each other.</p>
        </div>

        <div className="actions">
          <input
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? "Close Form" : "+ Report an Item"}
          </button>
        </div>

        {showForm && (
          <form className="report-form" onSubmit={submitItem}>
            <h2>Report an Item</h2>

            <label htmlFor="itemTitle">Item Name</label>
            <input
              id="itemTitle"
              placeholder="Enter item name"
              required
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <label htmlFor="itemType">Report Type</label>
            <select
              id="itemType"
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              required
            >
              <option value="Lost">Lost Item</option>
              <option value="Found">Found Item</option>
            </select>

            <label htmlFor="itemDescription">
              Description (optional)
            </label>
            <textarea
              id="itemDescription"
              placeholder={
                form.type === "Lost"
                  ? "Describe the item you lost..."
                  : "Additional details about the found item..."
              }
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <label htmlFor="itemCategory">Category</label>
            <input
              id="itemCategory"
              placeholder="e.g. Electronics, Books, Accessories"
              required
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            />

            <label htmlFor="itemLocation">
              {form.type === "Lost"
                ? "Where did you last see it?"
                : "Where did you find it?"}
            </label>
            <input
              id="itemLocation"
              placeholder={
                form.type === "Lost"
                  ? "Last seen location"
                  : "Found location"
              }
              required
              value={form.location}
              onChange={(e) =>
                setForm({ ...form, location: e.target.value })
              }
            />

            <label htmlFor="itemImage">
              Upload Item Image (optional)
            </label>
            <input
              id="itemImage"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setImage(e.target.files[0] || null)}
            />

            {image && <p>Selected: {image.name}</p>}

            <button type="submit">Submit Report</button>
          </form>
        )}

        <div className="filters">
          {["All", "Lost", "Found"].map((type) => (
            <button
              key={type}
              type="button"
              className={filter === type ? "active-filter" : ""}
              onClick={() => setFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="advanced-filters">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          >
            <option value="All">All Locations</option>

            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <section className="items">
          {loading ? (
            <p>Loading items...</p>
          ) : error ? (
            <p>{error}</p>
          ) : filteredItems.length === 0 ? (
            <p>
              No {filter === "All" ? "items" : filter.toLowerCase() + " items"} found.
              Try changing your filters or report one!
            </p>
          ) : (
            filteredItems.map((item) => (
              <article className="item-card" key={item._id}>
                <span className={item.type?.toLowerCase()}>
                  {item.type}
                </span>

                {item.image && (
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.title}
                    className="item-image"
                  />
                )}

                <h3>{item.title}</h3>

                {item.description && <p>{item.description}</p>}

                <p>Category: {normalizeLabel(item.category)}</p>
                <p>Location: {normalizeLabel(item.location)}</p>
                <p>Status: {item.status}</p>

                <div className="item-actions">
                  {item.status !== "Returned" && (
                    <button onClick={() => markReturned(item._id)}>
                      Mark as Returned
                    </button>
                  )}

                  <button
                    className="delete-button"
                    onClick={() => removeItem(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
