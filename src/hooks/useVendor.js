// src/hooks/useVendor.js
import { useEffect, useState } from 'react'
import { subscribeToVendor, subscribeToMenu } from '../services/vendors.js'

export function useVendor(vendorId, category = 'All') {
  const [vendor, setVendor] = useState(undefined)
  const [menu, setMenu] = useState([])
  const [categories, setCategories] = useState(['All'])
  const [error, setError] = useState(null)

  // Listener 1 & 2: Vendor details + full category list so filter buttons stay visible
  useEffect(() => {
    setVendor(undefined)
    setError(null)

    const stopVendor = subscribeToVendor(vendorId, setVendor, (err) =>
      setError(err.message),
    )
    const stopCategories = subscribeToMenu(
      vendorId,
      'All',
      (allItems) => {
        setCategories(['All', ...new Set(allItems.map((item) => item.category))])
      },
      (err) => setError(err.message),
    )

    return () => {
      stopVendor()
      stopCategories()
    }
  }, [vendorId])

  // Listener 3: Runs a new Firestore query whenever category changes
  useEffect(() => {
    const stopMenu = subscribeToMenu(
      vendorId,
      category,
      setMenu,
      (err) => setError(err.message),
    )
    return stopMenu
  }, [vendorId, category])

  return {
    vendor,
    menu,
    categories,
    loading: vendor === undefined && !error,
    error,
  }
}