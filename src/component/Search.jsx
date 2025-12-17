import React,{useRef} from 'react'

const Search = ({setSearch}) => {

  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  }

  return (
    <div>
        <input type='search' placeholder='Search user' className='w-75 border-2 border-warning rounded' onChange={(e) => setSearch(e.target.value)} ref={inputRef} />
        <button className='btn btn-primary' onClick={handleFocus}>Focus</button>
    </div>
  )
}

export default Search