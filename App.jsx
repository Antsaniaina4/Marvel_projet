import React, { useState } from 'react';
import './App.css';

function App() {
  const [heroes, setHeroes] = useState([
    { id: 1, name: "Spider‑Man", realName: "Peter Parker", universe: "Earth‑616" },
    { id: 2, name: "Iron Man", realName: "Tony Stark", universe: "Earth‑616" },
    { id: 3, name: "Captain America", realName: "Steve Rogers", universe: "Earth‑616" },
    { id: 4, name: "Thor", realName: "Thor Odinson", universe: "Asgard" },
    { id: 5, name: "Black Widow", realName: "Natasha Romanoff", universe: "Earth‑616" },
    { id: 6, name: "Doctor Strange", realName: "Stephen Strange", universe: "Earth‑616" },
    { id: 7, name: "Black Panther", realName: "T'Challa", universe: "Earth‑616" },
    { id: 8, name: "Scarlet Witch", realName: "Wanda Maximoff", universe: "Earth‑616" }
  ]);

  const [formData, setFormData] = useState({ name: '', realName: '', universe: '' });
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ name: '', realName: '', universe: '' });

  const handleChange = e => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleAdd = e => {
    e.preventDefault();
    if (!formData.name || !formData.realName || !formData.universe) return;
    setHeroes(prev => [...prev, { id: Date.now(), ...formData }]);
    setFormData({ name: '', realName: '', universe: '' });
  };
  const handleDelete = id => setHeroes(prev => prev.filter(hero => hero.id !== id));
  const handleEdit = hero => {
    setEditId(hero.id);
    setEditData({ name: hero.name, realName: hero.realName, universe: hero.universe });
  };
  const handleEditChange = e => setEditData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSave = id => {
    setHeroes(prev => prev.map(hero => hero.id === id ? { ...hero, ...editData } : hero));
    setEditId(null);
  };
  const handleCancel = () => setEditId(null);

  return (
    <div className="container">
      <h1>MARVEL PERSONNAGE</h1>

      <form onSubmit={handleAdd} className="form">
        <div className="form-group">
          <label>Nom du héros</label>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Spider‑Man" />
        </div>
        <div className="form-group">
          <label>Nom réel</label>
          <input name="realName" value={formData.realName} onChange={handleChange} placeholder="Peter Parker" />
        </div>
        <div className="form-group">
          <label>Univers</label>
          <input name="universe" value={formData.universe} onChange={handleChange} placeholder="Earth‑616" />
        </div>
        <button type="submit" className="btn-add">Ajouter</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Nom réel</th>
            <th>Univers</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {heroes.map(hero => (
            <tr key={hero.id}>
              {editId === hero.id ? (
                <>
                  <td><input name="name" value={editData.name} onChange={handleEditChange} /></td>
                  <td><input name="realName" value={editData.realName} onChange={handleEditChange} /></td>
                  <td><input name="universe" value={editData.universe} onChange={handleEditChange} /></td>
                  <td>
                    <button className="btn save" onClick={() => handleSave(hero.id)}>✅</button>
                    <button className="btn cancel" onClick={handleCancel}>❌</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{hero.name}</td>
                  <td>{hero.realName}</td>
                  <td>{hero.universe}</td>
                  <td>
                    <button className="btn update" onClick={() => handleEdit(hero)}>Modifier</button>
                    <button className="btn delete" onClick={() => handleDelete(hero.id)}>Supprimer</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
