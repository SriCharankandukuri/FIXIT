import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";

const ProductDetails = () => {
    const { products, navigate, currency, addToCart } = useAppContext();
    const { id } = useParams();
    const [thumbnail, setThumbnail] = useState(null); // Added missing state
    const [relatedProducts, setRelatedProducts] = useState([]);

    const product = products.find((item) => item._id === id);

    useEffect(() => {
        if (products.length > 0 && product) { // Added null check for product
            let productsCopy = [...products]; // Better way to copy array
            productsCopy = productsCopy.filter((item) => 
                product.category === item.category && item._id !== product._id // Exclude current product
            );
            setRelatedProducts(productsCopy.slice(0, 5));
        }
    }, [products, product]); // Added product to dependencies

    useEffect(() => {
        if (product) { // Added null check
            setThumbnail(product?.image[0] ?? null); // Using nullish coalescing
        }
    }, [product]);

    if (!product) return <div className="mt-12">Product not found</div>; // Early return if no product

    return (
        <div className="mt-12 px-4 md:px-0">
            <p className="text-sm">
                <Link to="/" className="hover:text-primary-dull">Home</Link> /
                <Link to="/products" className="hover:text-primary-dull"> Products</Link> /
                <Link to={`/products/${product.category.toLowerCase()}`} className="hover:text-primary-dull"> {product.category}</Link> /
                <span className="text-primary"> {product.name}</span>
            </p>

            <div className="flex flex-col md:flex-row gap-8 md:gap-16 mt-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex flex-row md:flex-col gap-2 order-2 md:order-1">
                        {product.image.map((image, index) => (
                            <div 
                                key={index} 
                                onClick={() => setThumbnail(image)} 
                                className={`border w-16 h-16 md:w-20 md:h-20 border-gray-300 rounded overflow-hidden cursor-pointer ${thumbnail === image ? 'ring-2 ring-primary' : ''}`}
                            >
                                <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>

                    <div className="border border-gray-300 rounded-lg overflow-hidden w-full md:w-96 h-96 order-1 md:order-2">
                        <img 
                            src={thumbnail || product.image[0]} 
                            alt={product.name} 
                            className="w-full h-full object-contain p-4"
                        />
                    </div>
                </div>

                <div className="text-sm w-full md:w-1/2">
                    <h1 className="text-2xl md:text-3xl font-medium">{product.name}</h1>

                    <div className="flex items-center gap-0.5 mt-2">
                        {Array(5).fill('').map((_, i) => (
                            <img 
                                key={i} // Added key prop
                                src={i < 4 ? assets.star_icon : assets.star_dull_icon} 
                                alt={`Rating ${i + 1}`} 
                                className="w-4 h-4"
                            />
                        ))}
                        <p className="text-base ml-2">(4)</p>
                    </div>

                    <div className="mt-6">
                        <p className="text-gray-500/70 line-through">MRP: {currency}{product.price}</p>
                        <p className="text-2xl font-medium text-primary">MRP: {currency}{product.offerPrice}</p>
                        <span className="text-gray-500/70 text-sm">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-base font-medium mt-6">About Product</p>
                    <ul className="list-disc ml-5 mt-2 space-y-1 text-gray-600">
                        {product.description.map((desc, index) => (
                            <li key={index}>{desc}</li>
                        ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row gap-4 mt-10 text-base">
                        <button 
                            onClick={() => addToCart(product._id)} 
                            className="w-full py-3 px-6 cursor-pointer font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 transition rounded-lg"
                        >
                            Add to Cart
                        </button>
                        <button 
                            onClick={() => {
                                addToCart(product._id);
                                navigate("/cart");
                            }} 
                            className="w-full py-3 px-6 cursor-pointer font-medium bg-primary text-white hover:bg-primary-dull transition rounded-lg"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <div className="mt-16 ">
                    <h2 className="text-2xl font-medium mb-6 text-center  " >Related Products</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {relatedProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                    <button 
    onClick={() => { 
        navigate('/products'); 
        scrollTo(0, 0); 
    }}
    className="mx-auto cursor-pointer px-12 my-16 py-2.5 border rounded text-primary hover:bg-primary/10 transition  center-button"
    style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
>
    See more
</button>
                </div>
            )}
        </div>
    );
};

export default ProductDetails;