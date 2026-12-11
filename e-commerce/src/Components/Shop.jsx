import React, { useEffect, useState } from 'react'
import Card from '../ReuseableComponent/Card'
import axios from 'axios'

const Shop = () => {
    const [products, setProducts] = useState([])
    const fetchProduct = async () => {
        try {
            const response = await axios.get("https://dummyjson.com/products")
            console.log(response.data.products)
            setProducts(response.data.products)
        }
        catch (err) {
            console.log(err)

        }
    }
    useEffect(() => {
        fetchProduct()
    }, [])

    return (
        <>
            <div className="container">
                <div className="col-12 row">

                    {
                        products.map((item) => (
                            <div className="col-3 mt-5" key={item.id}>
                                <Card title={item.title}
                                    description={item.description}
                                    imageUrl={item.images}
                                    price={item.price}
                                />
                            </div>
                        ))
                    }

                </div >
            </div >

        </>
    )
}

export default Shop