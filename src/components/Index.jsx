import React from 'react'
import './Styles.css'
import MenuList from './MenuList'

const Index = ({menus = []}) => {
  return (
    <div className='tree-view-container'>
      <MenuList list={menus}/>
    </div>
  )
}


export default Index
