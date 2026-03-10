import { useParams } from "react-router-dom";
import ProductDetail from "./ProductDetail";

import art from "./art.json";
import antiques from "./antiques.json";
import furnitures from "./furnitures.json";
import jewellery from "./jewellery.json";
import collectibles from "./collectibles.json";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import antique1 from "../assets/antique1.jpg";
import antique2 from "../assets/antique2.jpg";
import antique3 from "../assets/antique3.jpg";
import antique4 from "../assets/antique4.jpg";
import furniture1 from "../assets/furniture1.jpg";
import furniture2 from "../assets/furniture2.jpg";
import furniture3 from "../assets/furniture3.jpg";
import furniture4 from "../assets/furniture4.jpg";
import jewel1 from "../assets/jewel1.jpg";
import jewel2 from "../assets/jewel2.jpg";
import jewel3 from "../assets/jewel3.jpg";
import jewel4 from "../assets/jewel4.jpg";
import collectible1 from "../assets/collectible1.jpg";
import collectible2 from "../assets/collectible2.jpg";
import collectible3 from "../assets/collectible3.jpg";
import collectible4 from "../assets/collectible4.jpg";
import sponsored1 from "../assets/sponsored1.jpg";
import sponsored2 from "../assets/sponsored2.jpg";
import sponsored3 from "../assets/sponsored3.jpg";
import sponsored4 from "../assets/sponsored4.jpg";

const imageMap = {
  "/assets/img1.jpg": img1,
  "/assets/img2.jpg": img2,
  "/assets/img3.jpg": img3,
  "/assets/img4.jpg": img4,
  "/assets/antique1.jpg": antique1,
  "/assets/antique2.jpg": antique2,
  "/assets/antique3.jpg": antique3,
  "/assets/antique4.jpg": antique4,
  "/assets/furniture1.jpg": furniture1,
  "/assets/furniture2.jpg": furniture2,
  "/assets/furniture3.jpg": furniture3,
  "/assets/furniture4.jpg": furniture4,
  "/assets/jewel1.jpg": jewel1,
  "/assets/jewel2.jpg": jewel2,
  "/assets/jewel3.jpg": jewel3,
  "/assets/jewel4.jpg": jewel4,
  "/assets/collectible1.jpg": collectible1,
  "/assets/collectible2.jpg": collectible2,
  "/assets/collectible3.jpg": collectible3,
  "/assets/collectible4.jpg": collectible4,
  "/assets/sponsored1.jpg": sponsored1,
  "/assets/sponsored2.jpg": sponsored2,
  "/assets/sponsored3.jpg": sponsored3,
  "/assets/sponsored4.jpg": sponsored4,
};

const allProducts = [
  ...art,
  ...antiques,
  ...furnitures,
  ...jewellery,
  ...collectibles,
];

function ProductDetailWrapper() {
  const { id } = useParams();
  const product = allProducts.find((item) => String(item.id) === String(id));

  if (!product) {
    return <div className="text-center mt-5">Product not found</div>;
  }

  const resolvedImage = imageMap[product.image];
  const productWithImage = { ...product, image: resolvedImage };

  return <ProductDetail product={productWithImage} />;
}

export default ProductDetailWrapper;
