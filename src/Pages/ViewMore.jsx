import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { API_BASE_URL } from "../api/config";
import { addToCart } from "../api/cart";

const ViewMore = () => {
  let params = useParams();
  let productid = params.id;
  const navigate = useNavigate();
  const locationobj = useLocation();
  let bool = locationobj.pathname.startsWith("/adminportal");


  let [oneProduct, setOneProduct] = useState({});
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        let singleProduct = await axios.get(
          `${API_BASE_URL}/products/${productid}`,
        );
        setOneProduct(singleProduct.data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
        toast.error("Unable to load this product. Check that the API server is running.");
      }
    };

    fetchProduct();
  }, [productid]);

  let { id, title, description, category, image, price, rating } = oneProduct;

  let handleDelete = async () => {
    let bool = window.confirm(`Do you want to delelte this product?`);
    if (bool) {
      try {
        await axios.delete(`${API_BASE_URL}/products/${productid}`);
        toast.info(`Product is delete`);
        navigate(`/adminportal/products`);
      } catch (error) {
        console.error("Failed to delete product:", error);
        toast.error("Unable to delete product. Please try again.");
      }
    } else {
      toast.warn(`Product is not Deleted`);
    }
  };
  
  let handlecart = () => {
    try {
      addToCart(oneProduct, Math.floor(Number(oneProduct.price) * 92.65));
      toast.success(`${title} added to cart`);
      navigate("/usersportal/cart");
    } catch (error) {
      console.error("Failed to add product to cart:", error);
      toast.error("Unable to add this product to your cart.");
    }
  }

  let handleclose = () =>{
    {
      bool
        ? navigate(`/adminportal/products`)
        : navigate(`/usersportal/products`);
    }
  }

  return (
    <>
      <div className="viewmore">
        <div className="card-container">
          <div className="close">
            <button onClick={handleclose}>
              ❌
            </button>
          </div>
          <div className="left-container">
            <div className="category">{category}</div>
            <div className="image">
              <img src={image} alt="" />
            </div>
          </div>
          <div className="right-container">
            <div className="title">{title}</div>
            <div className="desc">{description}</div>
            <div className="box">
              <div className="rating">
                <div className="rate">{rating?.rate}</div>
                <div className="count">{rating?.count}</div>
              </div>
              <div className="price">₹{Math.floor(price * 92.65)}.00/-</div>
            </div>
            {bool ? 
            <div className="btn">
              <button onClick={handleDelete}>Delete</button>
            </div>
            :
            <div className="btn">
              <button onClick={handlecart}>Add Cart</button>
            </div>}
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewMore;