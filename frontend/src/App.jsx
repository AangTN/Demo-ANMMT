import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true

    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_BASE_URL}/api/products`)
        if (!response.ok) {
          throw new Error('Không thể tải danh sách sản phẩm.')
        }

        const data = await response.json()
        if (mounted) {
          setProducts(Array.isArray(data) ? data : [])
        }
      } catch (_error) {
        if (mounted) {
          setError('Kết nối API thất bại. Hãy kiểm tra backend đang chạy.')
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    fetchProducts()
    return () => {
      mounted = false
    }
  }, [])

  const subtitle = useMemo(() => {
    if (loading) {
      return 'Đang tải sản phẩm từ máy chủ...'
    }
    if (error) {
      return error
    }
    return `Hiện có ${products.length} sản phẩm.`
  }, [error, loading, products.length])

  return (
    <div className="page">
      <header className="hero">
        <p className="badge">Cafe Market</p>
        <h1>Sản phẩm nổi bật</h1>
        <p className="subtitle">{subtitle}</p>
      </header>

      <main>
        {loading && <p className="state">Đang tải dữ liệu...</p>}
        {!loading && error && <p className="state error">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p className="state">Chưa có sản phẩm nào.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <section className="grid" aria-label="Danh sách sản phẩm">
            {products.map((product) => {
              const imageUrl = `${API_BASE_URL}/images/${product.image}`

              return (
                <article key={product.id} className="card">
                  <div className="thumb-wrap">
                    <img
                      src={imageUrl}
                      alt={product.name}
                      className="thumb"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.src = 'https://placehold.co/640x420?text=No+Image'
                      }}
                    />
                  </div>
                  <div className="content">
                    <h2>{product.name}</h2>
                    <p className="description">{product.description}</p>
                    <p className="price">
                      {Number(product.price || 0).toLocaleString('vi-VN')} đ
                    </p>
                  </div>
                </article>
              )
            })}
          </section>
        )}
      </main>
    </div>
  )
}

export default App
