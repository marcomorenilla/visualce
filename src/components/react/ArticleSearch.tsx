import { useState, type FormEvent } from 'react';

interface ArticleSearchProps {
  onSelectArticle: (number: number) => void;
}

export default function ArticleSearch({ onSelectArticle }: ArticleSearchProps) {
  const [articleNumber, setArticleNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = articleNumber.trim();
    if (!/^\d+$/.test(value)) {
      setErrorMessage('Escribe un número de artículo.');
      return;
    }

    const number = Number(value);
    if (!Number.isInteger(number) || number < 1 || number > 169) {
      setErrorMessage('El número debe estar entre 1 y 169.');
      return;
    }

    setErrorMessage('');
    onSelectArticle(number);
  }

  return (
    <section className="search-panel" aria-labelledby="search-panel-heading">
      <h2 id="search-panel-heading">Ir a un artículo</h2>
      <p>Introduce su número para consultar el texto y su contexto.</p>
      <form className="search-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="article-number">Número del artículo</label>
        <div className="search-controls">
          <input
            id="article-number"
            className="search-input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            placeholder="Por ejemplo, 14"
            value={articleNumber}
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? 'search-error' : 'search-hint'}
            onChange={(event) => {
              setArticleNumber(event.currentTarget.value);
              if (errorMessage) setErrorMessage('');
            }}
          />
          <button className="primary-button" type="submit">
            Ver artículo
          </button>
        </div>
        {errorMessage ? (
          <p className="form-error" id="search-error" role="alert">
            {errorMessage}
          </p>
        ) : (
          <p className="form-hint" id="search-hint">
            Disponible del artículo 1 al 169.
          </p>
        )}
      </form>
    </section>
  );
}
