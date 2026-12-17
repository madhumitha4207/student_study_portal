import React, { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000/api/materials/";

const SUBJECT_OPTIONS = [
  { id: "1", label: "Python (ID 1)" },
  { id: "52", label: "Data Communication and Networking (ID 52)" },
  { id: "55", label: "Malware Threats in Cybersecurity (ID 55)" },
  { id: "56", label: "Cloud Computing (ID 56)" },
  { id: "57", label: "Machine Learning (ID 57)" },
  { id: "58", label: "Software Engineering (ID 58)" },
  { id: "59", label: "Database Management Systems (ID 59)" },
  { id: "60", label: "Operating Systems (ID 60)" },
  { id: "61", label: "Computer Networks (ID 61)" },
  { id: "62", label: "Web Technology (ID 62)" },
  { id: "63", label: "Data Structures and Algorithms (ID 63)" },
];

export default function MaterialsPage({
  externalSearchQuery = "",
  onExternalSearchChange,
}) {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [searchQuery, setSearchQuery] = useState(externalSearchQuery);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setSearchQuery(externalSearchQuery);
  }, [externalSearchQuery]);

  const fetchMaterials = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) return;
      const data = await res.json();
      setMaterials(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Failed to load materials:", err);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, []);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (onExternalSearchChange) {
      onExternalSearchChange(val);
    }
  };

  const resetForm = () => {
    setTitle("");
    setDepartment("");
    setSubject("");
    setFile(null);
    setEditingId(null);
    const fileInput = document.getElementById("material-pdf");
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!title.trim() || !subject) {
      setMessage("Please enter a material title and select a subject.");
      return;
    }
    if (!editingId && !file) {
      setMessage("Please choose a PDF file to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    if (department) formData.append("department", department);
    formData.append("subject", subject);
    formData.append("subject_id", subject);
    if (file) formData.append("pdf_file", file);

    setLoading(true);
    try {
      const url = editingId ? `${API_URL}${editingId}/` : API_URL;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        body: formData,
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Upload failed");
      }

      setMessage(editingId ? "Material updated." : "Material uploaded.");
      resetForm();
      await fetchMaterials();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setTitle(item.title || "");
    setDepartment(item.department || "");
    setSubject(String(item.subject_id || item.subject || ""));
    setFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}${id}/`, { method: "DELETE" });
      if (res.ok) {
        setMaterials((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const getFileUrl = (item) => {
    const raw = item.pdf_file || item.file_url || item.file || "";
    if (!raw) return "#";
    if (raw.startsWith("http")) return raw;
    return `http://127.0.0.1:8000${raw.startsWith("/") ? "" : "/"}${raw}`;
  };

  const filteredMaterials = materials.filter((item) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    const searchableText = [
      item.title,
      item.subject_name,
      item.subject,
      item.subject_id,
      item.department,
      item.department_name,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return searchableText.includes(q);
  });

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "24px auto",
        padding: "0 16px",
        color: "#1e1b4b",
      }}
    >
      <input
        type="text"
        placeholder="Search materials, subjects..."
        value={searchQuery}
        onChange={(e) => handleSearchChange(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 12px",
          marginBottom: "20px",
          color: "#1e1b4b",
          backgroundColor: "#f5f3ff",
          border: "1px solid #8b5cf6",
          borderRadius: "8px",
        }}
      />

      <div
        style={{
          border: "1px solid #c4b5fd",
          borderRadius: "10px",
          padding: "20px",
          marginBottom: "24px",
          backgroundColor: "#f5f3ff",
          color: "#1e1b4b",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "16px",
          }}
        >
          <h2 style={{ margin: 0, color: "#4c1d95", fontWeight: 700 }}>
            Study Materials Manager
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <input
            type="text"
            placeholder="Material title (e.g., Unit 1 Notes)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              padding: "10px 12px",
              color: "#1e1b4b",
              backgroundColor: "#ede9fe",
              border: "1px solid #a78bfa",
              borderRadius: "6px",
            }}
          />

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            style={{
              padding: "10px 12px",
              color: "#1e1b4b",
              backgroundColor: "#ede9fe",
              border: "1px solid #a78bfa",
              borderRadius: "6px",
            }}
          >
            <option value="">Select Department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
          </select>

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={{
              padding: "10px 12px",
              color: "#1e1b4b",
              backgroundColor: "#ede9fe",
              border: "1px solid #a78bfa",
              borderRadius: "6px",
            }}
          >
            <option value="">Select Subject</option>
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <div>
            <label
              htmlFor="material-pdf"
              style={{
                display: "block",
                marginBottom: "6px",
                fontWeight: 600,
                color: "#4c1d95",
              }}
            >
              Upload PDF
            </label>
            <input
              id="material-pdf"
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              style={{ color: "#1e1b4b" }}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "8px 16px",
                cursor: "pointer",
                backgroundColor: "#6d28d9",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                fontWeight: 600,
              }}
            >
              {loading
                ? "Saving..."
                : editingId
                ? "Update Material"
                : "Upload Material"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                style={{
                  padding: "8px 16px",
                  cursor: "pointer",
                  backgroundColor: "#ddd6fe",
                  color: "#4c1d95",
                  border: "1px solid #8b5cf6",
                  borderRadius: "6px",
                }}
              >
                Cancel
              </button>
            )}
          </div>

          {message && (
            <p style={{ margin: "6px 0 0", color: "#4c1d95", fontWeight: 500 }}>
              {message}
            </p>
          )}
        </form>
      </div>

      <div
        style={{
          border: "1px solid #c4b5fd",
          borderRadius: "10px",
          padding: "20px",
          backgroundColor: "#f5f3ff",
          color: "#1e1b4b",
        }}
      >
        <h3 style={{ marginTop: 0, color: "#4c1d95" }}>
          Uploaded Materials ({filteredMaterials.length})
        </h3>

        <input
          type="text"
          placeholder="Search uploaded material"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          style={{
            padding: "8px 12px",
            marginBottom: "16px",
            width: "260px",
            color: "#1e1b4b",
            backgroundColor: "#ede9fe",
            border: "1px solid #a78bfa",
            borderRadius: "6px",
          }}
        />

        {filteredMaterials.length === 0 ? (
          <p style={{ color: "#5b21b6" }}>No materials found.</p>
        ) : (
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {filteredMaterials.map((item) => (
              <li
                key={item.id}
                style={{
                  borderBottom: "1px solid #ddd6fe",
                  paddingBottom: "10px",
                  color: "#1e1b4b",
                }}
              >
                <div style={{ marginBottom: "6px", color: "#1e1b4b" }}>
                  <strong>{item.title}</strong> —{" "}
                  {item.subject_name || item.subject_id || item.subject}
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <a
                    href={getFileUrl(item)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button
                      type="button"
                      style={{
                        cursor: "pointer",
                        backgroundColor: "#7c3aed",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "5px",
                        padding: "5px 12px",
                      }}
                    >
                      View
                    </button>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: "#ede9fe",
                      color: "#4c1d95",
                      border: "1px solid #8b5cf6",
                      borderRadius: "5px",
                      padding: "5px 12px",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: "#fee2e2",
                      color: "#991b1b",
                      border: "1px solid #f87171",
                      borderRadius: "5px",
                      padding: "5px 12px",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}