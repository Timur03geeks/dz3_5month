import styles from '../Product/ProductCard.module.scss';

function ProductCard({ product, images }) {
  const randomImg = images[Math.floor(Math.random() * images.length)];

  const ShowInfo = () => {
    console.log(`id: ${product.id}`);
    console.log(`Name: ${product.title}`);
  }

  return (
    <div className={styles.card}>
      <img src={randomImg} alt={product.title} />
      <h2>{product.title}</h2>
      <button onClick={ShowInfo}>Buy now</button>
    </div>
  );
}

export default ProductCard;