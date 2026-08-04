import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants/categories';

const SubmitButton = ({ buttonLabel }) => {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="btn btn-primary" disabled={pending}>
      <i className="fas fa-save"></i> {pending ? 'Guardando...' : buttonLabel}
    </button>
  );
};

const NoteForm = ({
  initialData = { title: '', content: '', category: 'General' },
  onSubmit,
  buttonLabel = 'Guardar',
}) => {
  const [formData, setFormData] = useState(initialData);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  const [submitState, submitAction] = useActionState(
    async () => {
      try {
        await onSubmit(formData);
        return { error: null };
      } catch (error) {
        return {
          error: error?.message || 'No se pudo guardar la nota.',
        };
      }
    },
    { error: null },
  );

  const selectedCategory = CATEGORIES.find((category) => category.value === formData.category);
  const categoryIcon = selectedCategory ? selectedCategory.icon : 'fa-tag';

  return (
    <form className="note-form" action={submitAction}>
      <div className="form-group">
        <label htmlFor="title">
          <i className="fas fa-heading" style={{ marginRight: '0.3rem', color: '#f093fb' }}></i> Titulo
        </label>
        <input
          type="text"
          id="title"
          name="title"
          className="form-input"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="Escribe un titulo..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">
          <i className="fas fa-tags" style={{ marginRight: '0.3rem', color: '#f093fb' }}></i> Categoria
        </label>
        <select
          id="category"
          name="category"
          className="form-input"
          value={formData.category}
          onChange={handleChange}
          style={{ appearance: 'auto' }}
        >
          {CATEGORIES.map((category) => (
            <option
              key={category.value}
              value={category.value}
              style={{ background: '#2d1b4e', color: '#fff' }}
            >
              {category.value}
            </option>
          ))}
        </select>
        <div style={{ marginTop: '0.3rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
          <i className={`fas ${categoryIcon}`} style={{ marginRight: '0.3rem' }}></i>
          Categoria: {formData.category}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="content">
          <i className="fas fa-align-left" style={{ marginRight: '0.3rem', color: '#f093fb' }}></i> Contenido
        </label>
        <textarea
          id="content"
          name="content"
          className="form-textarea"
          value={formData.content}
          onChange={handleChange}
          required
          placeholder="Escribe el contenido de tu nota..."
        />
      </div>

      {submitState?.error ? (
        <div className="error-message" role="alert" style={{ marginBottom: '1rem' }}>
          {submitState.error}
        </div>
      ) : null}

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
          <i className="fas fa-times"></i> Cancelar
        </button>
        <SubmitButton buttonLabel={buttonLabel} />
      </div>
    </form>
  );
};

export default NoteForm;
