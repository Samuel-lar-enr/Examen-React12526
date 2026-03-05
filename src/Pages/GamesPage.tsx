import React, { use, useState } from 'react'
import { GamesContext } from '../context/GamesContext'
import { FavoritesContext } from '../context/FavoritesContext'
import { AuthContext } from '../context/AuthContext'
import SearchBar from '../components/SearchBar'
import { Game } from '../types'
import { Link } from 'react-router-dom'

const BASE_URL = import.meta.env.VITE_API_URL_BASE

const GamesPage = () => {
    const {isAuthenticated} = use(AuthContext)
    const { games, deleteById } = use(GamesContext)
    const { toggleFavorite,isFavorite } = use(FavoritesContext)
    const [busqueda, setbusqueda] = useState<string>("")
    function filtrar(busqueda:string):Game[]{
        let juegosfiltrados = games
        if(busqueda){
            juegosfiltrados=  games.filter((g)=>{ return g.title.toLocaleLowerCase().trim().includes(busqueda.toLocaleLowerCase().trim())})
        }
        return juegosfiltrados
    }
    const juegosfiltrados = filtrar(busqueda)
    return (
        
        <div className=''>
            
            <SearchBar busqueda={busqueda} setBusqueda={setbusqueda}  />
            
            <div className='games-grid '>
                {juegosfiltrados.map((g) => {
                    return (
                        <div className='card' id={`${g.id}`}>
                        <Link to={`/games/${g.id}`}></Link>
                            <img
                                className="card-cover"
                                src={`${BASE_URL}${g.cover}`}
                                alt={g.title}
                            />
                            <div className='card-body'>
                                <p className='card-title'>{g.title}</p>
                                <p className='card-footer badge-cusa'>{g.cusa}</p>
                            </div>
                            {isAuthenticated && (
                                <div className='flex-wrap'>
                                    {!isFavorite(g.id) && (<button className='btn btn-favorite  mr-2'
                                    onClick={()=>toggleFavorite(g.id)}>Añadir a favoritos</button>)}
                                    {isFavorite(g.id) && (<button className='btn btn-danger   mr-2'
                                    onClick={()=>toggleFavorite(g.id)}>Eliminar de favoritos</button>)}
                                    <button className='btn btn-danger mb-3'
                                    onClick={()=>deleteById(g.id)}>Eliminar de Juegos</button>
                                </div>
                            )}
                            
                        </div>

                    )
                })}

            </div>

        </div>
    )
}

export default GamesPage