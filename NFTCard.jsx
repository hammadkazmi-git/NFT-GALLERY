function NFTCard({ nft, onSelect }) {
  return (
    <div className="card" onClick={() => onSelect(nft)}>
      <img src={nft.image} alt={nft.name} />
      <h3>{nft.name}</h3>
      <p>{nft.artist}</p>
      <p>{nft.price} PKR</p>
    </div>
  );
}

export default NFTCard;
