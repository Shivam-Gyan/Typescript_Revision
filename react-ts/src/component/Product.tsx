import type { Iproduct } from "../interface/product.interface"

interface ProductProps {
    product: Iproduct;
    handleclick(id: number): void;
}



const Product = ({ product, handleclick }: ProductProps) => {
    return (
        <>
            {
                <div key={product.id} onClick={() => handleclick(product.id)}>
                    <h3>{product.name}</h3>
                    <p>${product.price}</p>
                    {product.description && <p>{product.description}</p>}
                    <button onClick={()=>handleclick(product.id)}>Add to Cart</button> 
                </div>
            }
        </>
    )
}

export default Product