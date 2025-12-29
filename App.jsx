import { useState } from "react";
import nftData from "./data/nftData";
import NFTCard from "./components/NFTCard";
import FilterBar from "./components/FilterBar";
import "./styles.css";

function App() {
  const [selectedNFT, setSelectedNFT] = useState(null);
  const [artist, setArtist] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  if (selectedNFT) {
    return (
      <div className="details">
        <button onClick={() => setSelectedNFT(null)}>⬅ Back</button>
        <img src={selectedNFT.image} alt={selectedNFT.name} />
        <h2>{selectedNFT.name}</h2>
        <p>Artist: {selectedNFT.artist}</p>
        <p>Price: {selectedNFT.price} PKR</p>
      </div>
    );
  }
  let filteredNFTs = artist
    ? nftData.filter((nft) => nft.artist === artist)
    : nftData;
  filteredNFTs = filteredNFTs.sort((a, b) =>
    sortOrder === "asc" ? a.price - b.price : b.price - a.price
  );

  return (
    <div className="container">
      <h1>NFT Gallery</h1>

      <FilterBar setArtist={setArtist} setSort={setSortOrder} />

      <div className="grid">
        {filteredNFTs.map((nft) => (
          <NFTCard
            key={nft.id}
            nft={nft}
            onSelect={setSelectedNFT}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
