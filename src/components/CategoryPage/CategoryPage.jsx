import React from 'react'
import Banner from '../Banner/Banner'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
import { useSearch } from '../../context/SearchContext'

const CategoryPage = ({ title, bgImage, categories = [] }) => {
  const { searchQuery } = useSearch();

  let filteredItems = categories.includes('All') ? ProductList : ProductList.filter(item => categories.includes(item.category));

  // Apply Search Filter
  filteredItems = filteredItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderProduct = filteredItems.map((product) => (
    <Cards
      key={product.id}
      product={product}
    />
  ));

  return (
    <div>
      <Banner title={title} bgImage={bgImage} />

      <div className='grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10'>
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryPage
