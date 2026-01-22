import React, { useEffect, useState } from 'react'
import style from "./product.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

export default function Product() {

    const [products, setproducts] = useState([]);
    const [isloader, setisloader] = useState(true);
    const [error, seterror] = useState('');

    const getproducts = async () => {
        try {
            const response = await fetch("https://dummyjson.com/products");
            const data = await response.json();
            console.log(data);
            setproducts(data.products);
        }
        catch (error) {
            seterror("something went wrong....");
        }
        finally {
            setisloader(false);
        }
    }

    useEffect(() => {
        getproducts();
    }, []);

    if (isloader)
        return <h2>Loading ...</h2>

    if (error) {
        return <h2>{error}</h2>
    }


    return (
        <div className="container">
            <h1 className="text-center mb-5">Products</h1>

            <div className="row g-4 ">
                {products.map((product) => {
                    return <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6">
                        <div className="card h-100 shadow-sm position-relative">
                            <span className="badge bg-danger position-absolute top-0 start-0 m-2">
                                -{product.discountPercentage}%
                            </span>
                            <img
                                src={product.thumbnail}
                                className={`${style.imgsize} card-img-top`}
                            />

                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title text-danger-emphasis">{product.title}</h5>
                                <p className="text-danger-emphasis small mb-1">
                                    {product.brand
                                        ? `${product.brand}, ${product.category}`
                                        : product.category}
                                </p>
                                <p className="card-text text-secondary small">
                                    {product.description}
                                </p>


                                <div className="d-flex justify-content-between mt-auto">
                                    <p className="fw-bold mb-2 text-danger-emphasis">${product.price}</p>

                                    <p className="small"><FontAwesomeIcon icon={faStar} className='text-warning' /> {product.rating}</p>
                                </div>


                            </div>
                        </div>
                    </div>
                })}
            </div>
        </div>
    );
}





