import { useState } from 'react'

const emptyForm = { name: '', rent: '', area: '', layout: '' }

// 物件の新規登録・編集を行うフォーム
// initialValues を渡すと編集モード、渡さない場合は新規登録モードになる
export default function PropertyForm({ initialValues, onSubmit, onCancel }) {
  const [formValues, setFormValues] = useState(initialValues ?? emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const isEditMode = Boolean(initialValues)

  const handleChange = (field) => (event) => {
    setFormValues((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      await onSubmit({
        name: formValues.name,
        rent: Number(formValues.rent),
        area: formValues.area,
        layout: formValues.layout,
      })
    } catch (error) {
      setErrorMessage('保存に失敗しました。入力内容をご確認ください。')
      setIsSubmitting(false)
      return
    }

    setIsSubmitting(false)
  }

  return (
    <div className="modal-overlay">
      <form className="property-form" onSubmit={handleSubmit}>
        <h2>{isEditMode ? '物件を編集' : '物件を新規登録'}</h2>

        <label htmlFor="name">物件名</label>
        <input
          id="name"
          type="text"
          value={formValues.name}
          onChange={handleChange('name')}
          required
        />

        <label htmlFor="rent">家賃(円)</label>
        <input
          id="rent"
          type="number"
          min="0"
          value={formValues.rent}
          onChange={handleChange('rent')}
          required
        />

        <label htmlFor="area">エリア名</label>
        <input
          id="area"
          type="text"
          value={formValues.area}
          onChange={handleChange('area')}
          required
        />

        <label htmlFor="layout">間取り</label>
        <input
          id="layout"
          type="text"
          placeholder="例: 1LDK"
          value={formValues.layout}
          onChange={handleChange('layout')}
          required
        />

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <div className="property-form-actions">
          <button type="button" className="secondary-button" onClick={onCancel}>
            キャンセル
          </button>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? '保存中...' : '保存する'}
          </button>
        </div>
      </form>
    </div>
  )
}
