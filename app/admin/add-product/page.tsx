import React from 'react'
import AddProduct from '@/components/Admin/AddProduct/AddProduct'
import ProductList from '@/components/Admin/AddProduct/ProductList'

function page() {
  return (
    <>
      <AddProduct />
      <div className='mt-14'>
        <ProductList />
      </div>
    </>
  )
}

export default page