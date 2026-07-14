import { img } from "../lib/assets";

export default function Shop() {
  return (
    <section className="shop" id="shop">
      <div className="shop__inner">
        <div className="product-card">
          <div className="product-card__img-wrap">
            <img src={img("img-d6f53892fd.png")} alt="2025 SCMA SCHEDULE" />
            <div className="product-card__quick-view">Quick View</div>
          </div>
          <div className="product-card__name">2025 SCMA SCHEDULE</div>
          <div className="product-card__price">$0.00</div>
        </div>
      </div>
    </section>
  );
}
