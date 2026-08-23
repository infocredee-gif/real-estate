import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  createProperty,
  deleteProperty,
  fetchProperties,
  updateProperty,
} from '../lib/propertiesApi'
import PropertyForm from '../components/PropertyForm'

export default function PropertyListPage() {
  const { user, signOut } = useAuth()

  const [properties, setProperties] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  // フォームの表示状態(nullは非表示、オブジェクトなら編集対象の物件)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProperty, setEditingProperty] = useState(null)

  useEffect(() => {
    loadProperties()
  }, [])

  const loadProperties = async () => {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const data = await fetchProperties()
      setProperties(data)
    } catch (error) {
      setErrorMessage('物件情報の取得に失敗しました。')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    signOut()
  }

  const handleOpenCreateForm = () => {
    setEditingProperty(null)
    setIsFormOpen(true)
  }

  const handleOpenEditForm = (property) => {
    setEditingProperty(property)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingProperty(null)
  }

  const handleSubmitForm = async (formValues) => {
    if (editingProperty) {
      const updated = await updateProperty(editingProperty.id, formValues)
      setProperties((prev) =>
        prev.map((property) => (property.id === updated.id ? updated : property)),
      )
    } else {
      const created = await createProperty({ userId: user.id, ...formValues })
      setProperties((prev) => [created, ...prev])
    }

    handleCloseForm()
  }

  const handleDelete = async (propertyId) => {
    const confirmed = window.confirm('この物件を削除しますか?')
    if (!confirmed) return

    try {
      await deleteProperty(propertyId)
      setProperties((prev) => prev.filter((property) => property.id !== propertyId))
    } catch (error) {
      setErrorMessage('物件の削除に失敗しました。')
    }
  }

  return (
    <div className="property-page">
      <header className="property-header">
        <div>
          <h1>物件一覧</h1>
          <p className="user-email">{user?.email} でログイン中</p>
        </div>
        <div className="property-header-actions">
          <button type="button" onClick={handleOpenCreateForm}>
            物件を新規登録
          </button>
          <button type="button" className="logout-button" onClick={handleLogout}>
            ログアウト
          </button>
        </div>
      </header>

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      {isLoading && <p className="loading-text">読み込み中...</p>}

      {!isLoading && properties.length === 0 && (
        <p className="empty-text">登録されている物件はまだありません。</p>
      )}

      <div className="property-grid">
        {properties.map((property) => (
          <div className="property-card" key={property.id}>
            <h2 className="property-name">{property.name}</h2>
            <p className="property-rent">
              家賃: {property.rent.toLocaleString()}円 / 月
            </p>
            <p className="property-area">エリア: {property.area}</p>
            <p className="property-layout">間取り: {property.layout}</p>
            <div className="property-card-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => handleOpenEditForm(property)}
              >
                編集
              </button>
              <button
                type="button"
                className="danger-button"
                onClick={() => handleDelete(property.id)}
              >
                削除
              </button>
            </div>
          </div>
        ))}
      </div>

      {isFormOpen && (
        <PropertyForm
          initialValues={
            editingProperty
              ? {
                  name: editingProperty.name,
                  rent: String(editingProperty.rent),
                  area: editingProperty.area,
                  layout: editingProperty.layout,
                }
              : undefined
          }
          onSubmit={handleSubmitForm}
          onCancel={handleCloseForm}
        />
      )}
    </div>
  )
}
