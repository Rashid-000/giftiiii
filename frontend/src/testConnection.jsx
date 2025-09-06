import { useEffect, useState } from 'react';
import axios from 'axios';

function TestConnection() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    console.log('Fetching products...');
    axios
      .get('http://localhost:5000/api/products')
      .then((response) => {
        console.log('Response:', response.data);
        setProducts(response.data);
      })
      .catch((err) => {
        console.error('Error:', err);
        setError('Failed to connect to backend: ' + err.message);
      });
  }, []);

  return (
    <div>
      <h1>Test Backend Connection</h1>
      {error ? <p>{error}</p> : (
        <ul>
          {products.length === 0 ? <p>No products yet</p> : products.map((p) => (
            <li key={p._id}>{p.name} - ${p.price}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TestConnection;