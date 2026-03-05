import React from 'react'
interface SearchBarProps {
    busqueda: string
    setBusqueda(busqueda: string): void
}

const SearchBar = ({ busqueda, setBusqueda }: SearchBarProps) => {
    return (
        <div className='form items-center'>
            <input type='text' placeholder='Nombre del juego' className='search-input w-full' value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}>
            </input>
        </div>
    )
}

export default SearchBar