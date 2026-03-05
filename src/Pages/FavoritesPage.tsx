import React, { use } from 'react'
import { FavoritesContext } from '../context/FavoritesContext'
import { AuthContext } from '../context/AuthContext'
import { GamesContext } from '../context/GamesContext'

const BASE_URL = import.meta.env.VITE_API_URL_BASE

const FavoritesPage = () => {
    const { favorites, toggleFavorite } = use(FavoritesContext)
    const {user, token, isAuthenticated} = use(AuthContext)
    const {  deleteById } = use(GamesContext)
    
        return (
            <div className=''>
                <div className='games-grid '>
                    {favorites.map((g) => {
                        return (
                            <div className='card'>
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
                                    <button className='btn btn-favorite mr-2'
                                    onClick={()=>toggleFavorite(g.id)}>Añadir a favoritos</button>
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

export default FavoritesPage