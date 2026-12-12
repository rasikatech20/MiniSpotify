const res = await fetch(
  "https://itunes.apple.com/search?term=tamil&country=IN&entity=song&limit=50"
);
const data = await res.json();

const songs = data.results.map((t) => ({
  songName: t.trackName,
  artist: t.artistName,
  imageURL: t.artworkUrl100.replace("100x100", "300x300"),
  songURL: t.previewUrl,
  genre: t.primaryGenreName,
}));

console.log(songs);