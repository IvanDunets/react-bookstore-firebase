import React from 'react';
import { Form } from 'react-bootstrap';

const SortComponent = ({ onSortChange, currentSort }) => {
  return (
    <Form.Select 
      size="sm" 
      className="border-warning border-2 fw-bold"
      style={{ width: '160px', fontSize: '0.8rem', cursor: 'pointer' }} 
      value={currentSort} 
      onChange={(e) => onSortChange(e.target.value)}
    >
      <option value="default">Сортувати за...</option>
      <option value="price-asc">Найдешевші</option>
      <option value="price-desc">Найдорожчі</option>
      <option value="title">Назва (А-Я)</option>
    </Form.Select>
  );
};

export default SortComponent;