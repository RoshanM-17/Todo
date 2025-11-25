import logo from './logo.svg';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import Content from './Content';
import AddItem from './AddItem';
import SearchItem from './SearchItem';
import { useState } from 'react';

function App() {

  const [items,setItems]=useState(JSON.parse(localStorage.getItem('todo-list') || "[]"));
  
  const [newItem,setNewItem]= useState("");

  const [searchItem, setSearchItem] = useState("");
  
      function handlechange(id){
          console.log(id);
          const listItem = items.map((item)=>item.id===id?{...item,checked:!item.checked}:item)
          setItems(listItem);
          localStorage.setItem("todo-list",JSON.stringify(listItem))
      }
      
      function handledelete(id){
          const  listItem = items.filter((item)=>item.id!==id)
          setItems(listItem);
          localStorage.setItem("todo-list",JSON.stringify(listItem))
      }

      function additem(item){
        const id = items.length ? items[items.length -1].id+1:1;
        const addNewItem ={id,checked:false,item};
        const listItems = [...items,addNewItem]
        setItems(listItems)
        localStorage.setItem("todo-list",JSON.stringify(listItems)) 
      }

      function handleSubmit(e){
        e.preventDefault();
        AddItem(newItem)
        setNewItem("");
      }
  
  return (
    <div className='app'>
      <Header />
      <SearchItem
      SearchItem={searchItem}
      setSearchItem={setSearchItem}
      />
      <AddItem
      newItem={newItem}
      setNewItem={setNewItem}
      handlesubmit={handleSubmit}
      />
      <Content
        items={items.filter((item)=>((item.item).toLowerCase()).includes(searchItem.toLowerCase()))}
        handlechange={handlechange}
        handledelete={handledelete}
      />
      <Footer />
    </div>
  )
}

export default App;
