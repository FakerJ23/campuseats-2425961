// src/components/MenuManager.jsx
import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
} from '../services/vendors.js'

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: 'Main Course',
  photoUrl: '',
}

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId, 'All'], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleAdd(e) {
    e.preventDefault()
    const price = Number(values.price)
    if (!values.name.trim() || !(price > 0)) {
      return setError('Name and a price above 0 are required.')
    }
    setError('')
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        category: values.category.trim() || 'General',
        price,
      })
      setValues(EMPTY)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">
              {item.name} — RM {Number(item.price).toFixed(2)}{' '}
              {item.category && <span className="tag">{item.category}</span>}
            </p>
            <label>
              <input
                type="checkbox"
                checked={item.available}
                onChange={(e) => setItemAvailable(vendorId, item.id, e.target.checked)}
              />{' '}
              Available
            </label>
            <button
              type="button"
              className="link danger"
              onClick={() => deleteMenuItem(vendorId, item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        <input
          name="name"
          placeholder="Name"
          value={values.name}
          onChange={handleChange}
        />
        <input
          name="description"
          placeholder="Description"
          value={values.description}
          onChange={handleChange}
        />
        <input
          name="price"
          type="number"
          step="0.10"
          placeholder="Price (RM)"
          value={values.price}
          onChange={handleChange}
        />
        <select name="category" value={values.category} onChange={handleChange}>
          <option value="Main Course">Main Course</option>
          <option value="Nasi Lemak">Nasi Lemak</option>
          <option value="Rice Dishes">Rice Dishes</option>
          <option value="Fried Rice">Fried Rice</option>
          <option value="Noodles">Noodles</option>
          <option value="Pasta">Pasta</option>
          <option value="Burgers">Burgers</option>
          <option value="Desserts">Desserts</option>
          <option value="Snacks">Snacks</option>
          <option value="Sides">Sides</option>
        </select>
        <input
          name="photoUrl"
          placeholder="Photo link (optional)"
          value={values.photoUrl}
          onChange={handleChange}
        />
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn">
          Add item
        </button>
      </form>
    </div>
  )
}

export default MenuManager