// this is for the education form component which allows users to add, edit, and delete their education entries
import { useState, useEffect } from 'react';
import axios from 'axios';

function EducationForm() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({ school: '', degree: '', year: '' });
  const [editingId, setEditingId] = useState(null);

  const role = JSON.parse(localStorage.getItem('user'))?.role;

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    const res = await axios.get('http://localhost:5000/education');
    setEntries(res.data);
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    if (editingId) {
      await axios.put(`http://localhost:5000/education/${editingId}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await axios.post('http://localhost:5000/education', form, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    setForm({ school: '', degree: '', year: '' });
    setEditingId(null);
    fetchEntries();
  };

  const handleEdit = (entry) => {
    setForm({ school: entry.school, degree: entry.degree, year: entry.year });
    setEditingId(entry._id);
  };

  const handleDelete = async id => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:5000/education/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchEntries();
  };

  return (
    <div>
      <h2>Education</h2>

      {role === 'admin' && (
        <form onSubmit={handleSubmit}>
          <input name="school" placeholder="School" value={form.school} onChange={handleChange} required />
          <input name="degree" placeholder="Degree" value={form.degree} onChange={handleChange} required />
          <input name="year" placeholder="Year" value={form.year} onChange={handleChange} required />
          <button type="submit">{editingId ? 'Update' : 'Add'}</button>
        </form>
      )}

      <ul>
        {entries.map(entry => (
          <li key={entry._id}>
            <strong>{entry.school}</strong> — {entry.degree} ({entry.year})
            {role === 'admin' && (
              <>
                <button onClick={() => handleEdit(entry)}>Edit</button>
                <button onClick={() => handleDelete(entry._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EducationForm;
