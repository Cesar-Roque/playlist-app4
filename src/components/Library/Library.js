import React from "react";

const Library = ({ songs }) => {
  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="library-container">
      {songs.length === 0 ? (
        <h1>No tienes canciones en tu biblioteca.</h1>
      ) : (
        <ul>
          {songs.map((song) => (
            <li key={song.id}>
              {song.artist} - {song.title} - {formatDuration(song.duration)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Library;