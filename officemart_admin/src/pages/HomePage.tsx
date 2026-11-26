import React from 'react'
import ProductTable from '../components/ProductTable'
import sampleProducts from '../data/sample'



const HomePage = () => {

  const handleDelete = (id: number) => {
    console.log("delete id", {id});
  }

  const hanedleEdit = (id: number) => {
    console.log("edit id", {id});
  }

  return (
    <div style={{display: "flex", justifyContent: "center"}}>
      <ProductTable products={sampleProducts} onDelete={(handleDelete)} onEdit={hanedleEdit}></ProductTable>
    </div>
  )
}

export default HomePage