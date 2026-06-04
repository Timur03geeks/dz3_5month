import products from './db/products.json';
import styles from './App.module.scss';
import ProductCard from './components/Product/ProductCard';

function App() {

  const images = [
    'https://macfinder.co.uk/wp-content/uploads/2023/12/img-MacBook-Pro-Retina-16-Inch-24323-scaled.jpg',
    'https://asiastore.kg/image/cache/catalog/iphone/iphone15/1515%2B/blue/iphone_15_plus_blue_pdp_image_position-1__ww-en-1200x1200.jpg',
    'https://softech.kg/image/cache/catalog/Products/Phones/Samsung/S24%20Ultra/3-800x800.jpg',
    'https://softech.kg/image/catalog/Products/Acsessuary/Apple/AirPods/AirPods%204/1.jpg'
  ]

  return (
    <div className={styles.container}>
      <h1>Internet Shop</h1>
      <div className={styles.products}>
        {products.map((item) => (
          <ProductCard key={item.id} product={item} images={images} />
        ))}
      </div>
    </div>
  );
};

export default App;