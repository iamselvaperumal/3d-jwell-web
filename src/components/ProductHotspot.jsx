const PRODUCTS = [
  {
    id: "royal-filigree-chain",
    position: [0.45, 8.75, -2.75],
    size: [4.2, 5.2, 3.2],
    details: {
      name: "Royal Filigree Pendant Chain",
      purity: "99K Gold",
      weight: "42.8 g",
      price: "Rs. 15,49,999",
    },
  },
  {
    id: "heritage-necklace-set",
    position: [0.4, 8.75, -13.35],
    size: [4.1, 5.2, 3.3],
    details: {
      name: "Heritage Bridal Necklace Set",
      purity: "99K Gold",
      weight: "58.4 g",
      price: "Rs. 21,25,000",
    },
  },
  {
    id: "classic-gold-ring",
    position: [0.15, 7.25, -5.65],
    size: [1.5, 1.6, 1.5],
    details: {
      name: "Classic Gold Ring",
      purity: "99K Gold",
      weight: "8.6 g",
      price: "Rs. 3,12,000",
    },
  },
  {
    id: "temple-gold-ring",
    position: [0.15, 7.25, -7.9],
    size: [1.5, 1.6, 1.5],
    details: {
      name: "Temple Motif Gold Ring",
      purity: "99K Gold",
      weight: "9.2 g",
      price: "Rs. 3,38,000",
    },
  },
  {
    id: "floral-gold-ring",
    position: [0.15, 7.25, -10.25],
    size: [1.5, 1.6, 1.5],
    details: {
      name: "Floral Gold Ring",
      purity: "99K Gold",
      weight: "7.9 g",
      price: "Rs. 2,88,000",
    },
  },
  {
    id: "display-pendant-chain",
    position: [0.45, 5.65, -2.45],
    size: [2.2, 1.8, 1.1],
    details: {
      name: "Display Pendant Chain",
      purity: "99K Gold",
      weight: "18.5 g",
      price: "Rs. 6,72,000",
    },
  },
  {
    id: "display-gold-bangle",
    position: [0.42, 5.65, -7.95],
    size: [1.8, 1.6, 1.8],
    details: {
      name: "Gold Bangle Pair",
      purity: "99K Gold",
      weight: "26.4 g",
      price: "Rs. 9,61,000",
    },
  },
  {
    id: "display-chain-set",
    position: [0.45, 5.75, -13.4],
    size: [2.3, 1.8, 1.2],
    details: {
      name: "Layered Chain Set",
      purity: "99K Gold",
      weight: "31.7 g",
      price: "Rs. 11,54,000",
    },
  },
];

function ProductHotspot({ onSelect }) {
  return (
    <group>
      {PRODUCTS.map((product) => (
        <mesh
          key={product.id}
          position={product.position}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(product.details);
          }}
          onPointerOver={(event) => {
            event.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "";
          }}
        >
          <boxGeometry args={product.size} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

export default ProductHotspot;
