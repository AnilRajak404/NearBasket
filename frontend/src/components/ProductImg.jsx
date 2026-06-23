import React, { useState, useEffect } from "react";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

const ProductImg = ({ images }) => {
  const [mainImg, setMainImg] = useState("");

  useEffect(() => {
    if (images && images.length > 0) {
      const firstImage = images[0]?.url || images[0];
      setMainImg(firstImage);
    }
  }, [images]);

  if (!images || images.length === 0) {
    return <div className="text-center py-20 border w-[500px]">No Images Available</div>;
  }

  return (
    <div className="flex gap-5 w-max">
      <div className="gap-5 flex flex-col">
        {images.map((img, index) => {
          const imgUrl = img?.url || img;
          return (
            <img
              key={index}
              src={imgUrl}
              alt=""
              onClick={() => setMainImg(imgUrl)}
              className={`w-20 h-20 cursor-pointer shadow-lg border ${mainImg === imgUrl ? 'border-pink-400' : 'border-transparent'}`}
            />
          );
        })}
      </div>

      <Zoom>
        <img
          src={mainImg}
          alt=""
          className="w-[500px] border shadow-lg"
        />
      </Zoom>
    </div>
  );
};

export default ProductImg;