import React from "react";

const SearchResults = ({ songs }) => {
    if (!songs || songs.length === 0) {
        return <p>No se encontraron canciones.</p>;
    }

    return (
        <div className="songs-container">
            <h2>Resultados</h2>
            <ul>
                {albums.map((album) => (
                    <li key={album.idAlbum}>
                        <h3>{album.strAlbum}</h3>
                        <p>Artista: {album.strArtist}</p>
                        <p>Año: {album.intYearReleased}</p>
                        {album.strAlbumThumb && (
                            <img src={album.strAlbumThumb} alt={album.strAlbum} />
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SearchResults;