import { useState, type FormEvent, type ChangeEvent } from 'react';
import { ARTICLE_COUNT } from '../data/articleConstants';

export default function useArticleSearch(onSelectArticle: (number: number) => void) {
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
    if (!Number.isInteger(number) || number < 1 || number > ARTICLE_COUNT) {
      setErrorMessage(`El número debe estar entre 1 y ${ARTICLE_COUNT}.`);
      return;
    }

    setErrorMessage('');
    onSelectArticle(number);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setArticleNumber(event.currentTarget.value);
    if (errorMessage) setErrorMessage('');
  }

  return { articleNumber, errorMessage, handleChange, handleSubmit };
}
