import { useState } from "react";
import { ShoppingBag, Heart, Star, SlidersHorizontal, X, ArrowLeft } from "lucide-react";

const PRODUCTS = [
  {
    id: 1,
    name: "Himalayan Lounge Chair",
    category: "Seating",
    material: "Sal Wood",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    original: 42000,
    discount: 20,
    rating: 4.9,
    reviews: 38,
    badge: "Best Seller",
    badgeColor: "#C49A3C",
  },
  {
    id: 2,
    name: "Newari Dining Table",
    category: "Tables",
    material: "Teak Wood",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    original: 78000,
    discount: 15,
    rating: 4.8,
    reviews: 52,
    badge: "New",
    badgeColor: "#6B7C5C",
  },
  {
    id: 3,
    name: "Bhaktapur Bed Frame",
    category: "Bedroom",
    material: "Sal Wood",
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    original: 95000,
    discount: 25,
    rating: 5.0,
    reviews: 21,
    badge: "25% Off",
    badgeColor: "#B85C38",
  },
  {
    id: 4,
    name: "Valley Bookshelf",
    category: "Storage",
    material: "Pine Wood",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    original: 34000,
    discount: 10,
    rating: 4.7,
    reviews: 44,
    badge: null,
    badgeColor: null,
  },
  {
    id: 5,
    name: "Patan Side Table",
    category: "Tables",
    material: "Reclaimed Wood",
    img: "https://images.unsplash.com/photo-1530018352490-c6eef07fd7b0?w=800&q=80",
    original: 18500,
    discount: 30,
    rating: 4.6,
    reviews: 29,
    badge: "30% Off",
    badgeColor: "#B85C38",
  },
  {
    id: 6,
    name: "Artisan Coffee Table",
    category: "Tables",
    material: "Teak Wood",
    img: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80",
    original: 52000,
    discount: 0,
    rating: 4.8,
    reviews: 17,
    badge: "Handcrafted",
    badgeColor: "#7B5B3A",
  },
  {
    id: 7,
    name: "Kathmandu Wardrobe",
    category: "Bedroom",
    material: "Sal Wood",
    img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    original: 120000,
    discount: 18,
    rating: 4.9,
    reviews: 33,
    badge: "Premium",
    badgeColor: "#C49A3C",
  },
  {
    id: 8,
    name: "Sherpa Accent Chair",
    category: "Seating",
    material: "Pine Wood",
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
    original: 28000,
    discount: 12,
    rating: 4.5,
    reviews: 61,
    badge: null,
    badgeColor: null,
  },
];

const CATEGORIES = ["All", "Seating", "Tables", "Bedroom", "Storage"];

const fmt = (n) =>
  "Rs. " + n.toLocaleString("en-IN");

const discounted = (original, pct) =>
  Math.round(original * (1 - pct / 100));

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --walnut:  #3B2A1A;
    --oak:     #7B5B3A;
    --linen:   #F5F0E8;
    --ash:     #E8E0D4;
    --gold:    #C49A3C;
    --rust:    #B85C38;
    --sage:    #6B7C5C;
    --charcoal:#2C2C2C;
    --white:   #FDFCFA;
    --muted:   #B0977A;
  }

  .pp {
    font-family: 'Inter', sans-serif;
    background: var(--white);
    color: var(--charcoal);
    min-height: 100vh;
    width: 100%;
    overflow-x: hidden;
  }

  /* ── PAGE HEADER ── */
  .pp-header {
    background: var(--walnut);
    padding: 56px 80px 52px;
    display: flex; align-items: flex-end; justify-content: space-between;
    gap: 24px;
  }
  .pp-header-eyebrow {
    font-size: 10px; letter-spacing: 5px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 12px; display: flex; align-items: center; gap: 10px;
  }
  .pp-header-eyebrow::before { content:''; width:24px; height:1px; background:var(--gold); display:block; }
  .pp-header-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(28px, 6vw, 54px);
    font-weight: 700; color: var(--white); line-height: 1.1;
  }
  .pp-header-title span { color: var(--gold); }
  .pp-header-sub {
    font-size: 14px; color: #C8B99A; margin-top: 12px; line-height: 1.7;
    max-width: 460px;
  }
  .pp-header-count {
    font-family: 'Playfair Display', serif;
    font-size: 48px; color: var(--gold); font-weight: 700; line-height: 1;
    flex-shrink: 0;
  }
  .pp-header-count span { font-size: 13px; color: #9B8060; display: block; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px; font-family: 'Inter', sans-serif; font-weight: 400; }

  /* ── TOOLBAR ── */
  .pp-toolbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 80px; border-bottom: 1px solid var(--ash);
    background: var(--white); gap: 16px; flex-wrap: wrap;
  }
  .pp-cats {
    display: flex; gap: 4px; flex-wrap: nowrap;
    overflow-x: auto; -webkit-overflow-scrolling: touch;
    scrollbar-width: none; max-width: 100%;
  }
  .pp-cats::-webkit-scrollbar { display: none; }
  .pp-cat-btn {
    padding: 8px 18px; border: 1.5px solid var(--ash);
    background: transparent; cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 12px; font-weight: 500; letter-spacing: 1px;
    text-transform: uppercase; color: var(--oak);
    transition: all 0.2s; flex-shrink: 0; white-space: nowrap;
  }
  .pp-cat-btn:hover { border-color: var(--oak); color: var(--walnut); }
  .pp-cat-btn--active {
    background: var(--walnut); color: var(--linen);
    border-color: var(--walnut);
  }
  .pp-sort {
    display: flex; align-items: center; gap: 10px;
    font-size: 12px; color: var(--oak); flex-shrink: 0;
  }
  .pp-sort select {
    border: 1.5px solid var(--ash); background: transparent;
    font-family: 'Inter', sans-serif; font-size: 12px; color: var(--walnut);
    padding: 8px 12px; cursor: pointer; outline: none;
    transition: border-color 0.2s; max-width: 100%;
  }
  .pp-sort select:focus { border-color: var(--gold); }

  /* ── SALE BANNER ── */
  .pp-sale-banner {
    background: linear-gradient(135deg, var(--rust) 0%, #8B3A1E 100%);
    padding: 14px 80px;
    display: flex; align-items: center; justify-content: center; gap: 16px;
    color: var(--white); font-size: 13px; letter-spacing: 1px;
    text-align: center; flex-wrap: wrap;
  }
  .pp-sale-pill {
    background: var(--white); color: var(--rust);
    font-weight: 700; font-size: 11px; letter-spacing: 2px;
    padding: 4px 10px; text-transform: uppercase; flex-shrink: 0;
  }

  /* ── GRID ── */
  .pp-grid-wrap { padding: 48px 80px 80px; }
  .pp-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2px; background: var(--ash);
  }

  /* ── CARD ── */
  .pp-card {
    background: var(--white);
    position: relative; overflow: hidden;
    cursor: pointer;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .pp-card:hover { transform: translateY(-6px); z-index: 2; box-shadow: 0 16px 48px rgba(59,42,26,0.15); }

  .pp-card-img-wrap {
    position: relative; overflow: hidden;
    aspect-ratio: 4/3;
    background: var(--linen);
  }
  .pp-card-img {
    width: 100%; height: 100%; object-fit: cover;
    display: block; transition: transform 0.5s ease;
    filter: sepia(8%);
  }
  .pp-card:hover .pp-card-img { transform: scale(1.06); filter: sepia(0%); }

  .pp-card-badge {
    position: absolute; top: 14px; left: 14px;
    padding: 5px 12px;
    font-size: 10px; font-weight: 600; letter-spacing: 1.5px;
    text-transform: uppercase; color: white;
  }
  .pp-card-discount-tag {
    position: absolute; top: 14px; right: 14px;
    background: var(--rust); color: white;
    font-size: 12px; font-weight: 700;
    padding: 6px 10px; letter-spacing: 0.5px;
  }
  .pp-card-wish {
    position: absolute; bottom: 14px; right: 14px;
    background: rgba(253,252,250,0.9); border: none; cursor: pointer;
    width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, transform 0.2s;
    opacity: 0; transform: translateY(6px);
  }
  .pp-card:hover .pp-card-wish { opacity: 1; transform: translateY(0); }
  .pp-card-wish:hover { background: var(--linen); }
  .pp-card-wish--active svg { fill: var(--rust); stroke: var(--rust); }

  .pp-card-body { padding: 20px 22px 24px; }
  .pp-card-meta {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 6px;
  }
  .pp-card-cat {
    font-size: 9px; letter-spacing: 3px; text-transform: uppercase;
    color: var(--gold);
  }
  .pp-card-rating {
    display: flex; align-items: center; gap: 4px;
    font-size: 11px; color: var(--oak); font-weight: 500;
  }
  .pp-card-rating svg { color: var(--gold); fill: var(--gold); }

  .pp-card-name {
    font-family: 'Playfair Display', serif;
    font-size: 18px; font-weight: 700; color: var(--walnut);
    margin-bottom: 4px; line-height: 1.2;
  }
  .pp-card-material {
    font-size: 11px; color: var(--muted); margin-bottom: 16px;
    letter-spacing: 0.5px;
  }

  .pp-card-price-row {
    display: flex; align-items: center; justify-content: space-between;
    gap: 12px; flex-wrap: wrap;
  }
  .pp-card-prices { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
  .pp-card-sale {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 700; color: var(--walnut);
  }
  .pp-card-original {
    font-size: 13px; color: var(--muted);
    text-decoration: line-through;
  }
  .pp-card-save {
    font-size: 10px; font-weight: 600; color: var(--rust);
    letter-spacing: 0.5px;
  }

  .pp-card-actions {
    display: flex; gap: 8px; flex-shrink: 0; margin-left: auto;
  }

  .pp-card-add {
    background: var(--walnut); color: var(--linen);
    border: none; cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 11px; font-weight: 600; letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 10px 16px;
    display: flex; align-items: center; gap: 6px;
    transition: background 0.2s, transform 0.15s;
    flex-shrink: 0;
  }
  .pp-card-add:hover { background: var(--gold); color: var(--walnut); }
  .pp-card-add:active { transform: scale(0.97); }
  .pp-card-add--added { background: var(--sage); }
  .pp-card-add--added:hover { background: var(--sage); color: var(--linen); }

  .pp-card-buy {
    background: var(--rust); color: var(--white);
    border: none; cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 11px; font-weight: 600; letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 10px 16px;
    display: flex; align-items: center; gap: 6px;
    transition: background 0.2s, transform 0.15s;
    flex-shrink: 0;
  }
  .pp-card-buy:hover { background: #8B3A1E; }
  .pp-card-buy:active { transform: scale(0.97); }

  /* ── EMPTY ── */
  .pp-empty {
    text-align: center; padding: 80px 24px;
    color: var(--muted);
  }
  .pp-empty-icon { font-size: 48px; margin-bottom: 16px; }
  .pp-empty-title { font-family: 'Playfair Display', serif; font-size: 24px; color: var(--oak); margin-bottom: 8px; }

  /* ── CART TOAST ── */
  .pp-toast {
    position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%) translateY(80px);
    background: var(--walnut); color: var(--linen);
    padding: 14px 28px; font-size: 13px; font-weight: 500;
    display: flex; align-items: center; gap: 10px;
    box-shadow: 0 8px 32px rgba(59,42,26,0.3);
    transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s;
    opacity: 0; z-index: 999; pointer-events: none;
    max-width: calc(100vw - 32px);
  }
  .pp-toast--show { transform: translateX(-50%) translateY(0); opacity: 1; }
  .pp-toast-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); flex-shrink: 0; }
  .pp-toast strong {
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }

  /* ── FOOTER STRIP ── */
  .pp-footer {
    background: var(--linen); border-top: 1px solid var(--ash);
    padding: 28px 80px;
    display: flex; justify-content: space-between; align-items: center;
    font-size: 12px; color: var(--oak); flex-wrap: wrap; gap: 12px;
  }
  .pp-footer-brand { font-family: 'Playfair Display', serif; font-size: 16px; color: var(--walnut); }
  .pp-footer-brand span { color: var(--gold); }

  /* ── ORDER PAGE ── */
  .op-header {
    background: var(--walnut);
    padding: 32px 80px;
    display: flex; align-items: center; gap: 20px;
  }
  .op-back {
    background: transparent; border: 1.5px solid var(--gold);
    color: var(--gold); cursor: pointer;
    width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, color 0.2s;
    flex-shrink: 0;
  }
  .op-back:hover { background: var(--gold); color: var(--walnut); }
  .op-header-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(22px, 5vw, 36px);
    color: var(--white); font-weight: 700;
  }
  .op-header-title span { color: var(--gold); }

  .op-body {
    max-width: 1000px; margin: 0 auto;
    padding: 56px 24px 100px;
    display: grid; grid-template-columns: 1fr 1.2fr; gap: 64px;
  }

  .op-summary-card {
    background: var(--linen); padding: 28px;
    position: sticky; top: 24px; align-self: start;
  }
  .op-summary-img {
    width: 100%; aspect-ratio: 4/3; object-fit: cover; margin-bottom: 20px;
  }
  .op-summary-cat {
    font-size: 9px; letter-spacing: 3px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 8px;
  }
  .op-summary-name {
    font-family: 'Playfair Display', serif;
    font-size: 26px; font-weight: 700; color: var(--walnut);
    margin-bottom: 6px; line-height: 1.2;
  }
  .op-summary-material { font-size: 12px; color: var(--muted); margin-bottom: 20px; }
  .op-summary-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 14px 0; border-top: 1px solid var(--ash);
    font-size: 13px; color: var(--oak); gap: 12px; flex-wrap: wrap;
  }
  .op-summary-row:last-child {
    border-top: 2px solid var(--walnut); margin-top: 4px;
    font-family: 'Playfair Display', serif; font-size: 20px; color: var(--walnut); font-weight: 700;
  }
  .op-summary-qty {
    display: flex; align-items: center; gap: 12px;
  }
  .op-qty-btn {
    width: 28px; height: 28px; border: 1.5px solid var(--ash);
    background: var(--white); cursor: pointer;
    font-size: 16px; color: var(--walnut);
    display: flex; align-items: center; justify-content: center;
    transition: border-color 0.2s; flex-shrink: 0;
  }
  .op-qty-btn:hover { border-color: var(--gold); }
  .op-qty-val { font-weight: 600; min-width: 20px; text-align: center; }

  .op-form-title {
    font-family: 'Playfair Display', serif;
    font-size: 22px; color: var(--walnut); font-weight: 700;
    margin-bottom: 6px;
  }
  .op-form-sub { font-size: 13px; color: var(--muted); margin-bottom: 28px; }

  .op-field { margin-bottom: 20px; }
  .op-field label {
    display: block; font-size: 11px; font-weight: 600; letter-spacing: 1.5px;
    text-transform: uppercase; color: var(--oak); margin-bottom: 8px;
  }
  .op-field input, .op-field textarea, .op-field select {
    width: 100%; border: 1.5px solid var(--ash); background: var(--white);
    font-family: 'Inter', sans-serif; font-size: 16px; color: var(--charcoal);
    padding: 12px 14px; outline: none; transition: border-color 0.2s;
  }
  .op-field input:focus, .op-field textarea:focus, .op-field select:focus { border-color: var(--gold); }
  .op-field textarea { resize: vertical; min-height: 80px; font-family: 'Inter', sans-serif; }
  .op-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  .op-payment {
    display: flex; gap: 12px; margin-bottom: 28px; flex-wrap: wrap;
  }
  .op-pay-opt {
    flex: 1; min-width: 140px; border: 1.5px solid var(--ash); padding: 16px;
    cursor: pointer; text-align: center; font-size: 12px; font-weight: 600;
    letter-spacing: 1px; text-transform: uppercase; color: var(--oak);
    transition: all 0.2s;
  }
  .op-pay-opt--active { border-color: var(--walnut); background: var(--walnut); color: var(--linen); }

  .op-submit {
    width: 100%; background: var(--walnut); color: var(--linen);
    border: none; cursor: pointer; padding: 16px;
    font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600;
    letter-spacing: 2px; text-transform: uppercase;
    transition: background 0.2s, transform 0.15s;
  }
  .op-submit:hover { background: var(--gold); color: var(--walnut); }
  .op-submit:active { transform: scale(0.99); }

  .op-error { font-size: 11px; color: var(--rust); margin-top: 6px; }

  /* ── CONFIRMATION ── */
  .op-confirm {
    max-width: 560px; margin: 0 auto; padding: 100px 24px;
    text-align: center;
  }
  .op-confirm-icon {
    width: 64px; height: 64px; border-radius: 50%;
    background: var(--sage); color: var(--white);
    display: flex; align-items: center; justify-content: center;
    font-size: 28px; margin: 0 auto 24px;
  }
  .op-confirm-title {
    font-family: 'Playfair Display', serif; font-size: clamp(24px, 6vw, 32px);
    color: var(--walnut); font-weight: 700; margin-bottom: 12px;
  }
  .op-confirm-sub { font-size: 14px; color: var(--oak); line-height: 1.7; margin-bottom: 32px; }
  .op-confirm-back {
    background: var(--walnut); color: var(--linen); border: none;
    padding: 14px 32px; cursor: pointer; font-size: 12px; font-weight: 600;
    letter-spacing: 2px; text-transform: uppercase; transition: background 0.2s;
    width: 100%; max-width: 280px;
  }
  .op-confirm-back:hover { background: var(--gold); color: var(--walnut); }

  /* ══════════ RESPONSIVE ══════════ */
  @media(max-width: 900px) {
    .pp-header { padding: 40px 24px 36px; flex-direction: column; align-items: flex-start; }
    .pp-header-count { font-size: 36px; }
    .pp-toolbar { padding: 16px 20px; }
    .pp-sale-banner { padding: 12px 20px; font-size: 12px; }
    .pp-grid-wrap { padding: 32px 20px 60px; }
    .pp-grid { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
    .pp-footer { padding: 20px 24px; }
    .pp-card-price-row { flex-direction: column; align-items: flex-start; gap: 12px; }
    .pp-card-actions { width: 100%; }
    .pp-card-add, .pp-card-buy { flex: 1; justify-content: center; }

    .op-header { padding: 24px 20px; }
    .op-body { grid-template-columns: 1fr; gap: 40px; padding: 40px 20px 80px; }
    .op-summary-card { position: static; }
  }

  @media(max-width: 640px) {
    .pp-header { padding: 32px 16px 28px; }
    .pp-header-title { font-size: clamp(26px, 8vw, 40px); }
    .pp-header-sub { font-size: 13px; }
    .pp-header-count { font-size: 32px; align-self: flex-start; }
    .pp-header-count span { font-size: 11px; }

    .pp-toolbar { padding: 14px 16px; gap: 12px; flex-direction: column; align-items: stretch; }
    .pp-cats { width: 100%; }
    .pp-sort { width: 100%; justify-content: space-between; }
    .pp-sort select { flex: 1; }

    .pp-sale-banner { padding: 10px 16px; font-size: 11px; line-height: 1.6; }

    .pp-grid-wrap { padding: 24px 12px 48px; }
    .pp-grid { grid-template-columns: 1fr; gap: 12px; background: transparent; }
    .pp-card { border: 1px solid var(--ash); }
    .pp-card:hover { transform: none; }
    .pp-card-wish { opacity: 1; transform: translateY(0); }
    .pp-card-img:active { filter: sepia(0%); }

    .pp-card-body { padding: 16px 18px 20px; }
    .pp-card-name { font-size: 17px; }

    .pp-footer { padding: 16px 16px; flex-direction: column; align-items: flex-start; text-align: left; font-size: 11px; }

    .pp-toast {
      bottom: 16px; left: 16px; right: 16px;
      transform: translateY(80px); translate: 0;
      max-width: none; padding: 12px 18px;
      justify-content: center;
    }
    .pp-toast--show { transform: translateY(0); }

    .op-header { padding: 20px 16px; gap: 14px; }
    .op-back { width: 36px; height: 36px; }
    .op-body { padding: 28px 16px 60px; gap: 32px; }
    .op-summary-card { padding: 20px; }
    .op-summary-name { font-size: 22px; }
    .op-row2 { grid-template-columns: 1fr; gap: 0; }
    .op-payment { flex-direction: column; }
    .op-pay-opt { min-width: 0; }
    .op-confirm { padding: 60px 16px; }
  }

  @media(max-width: 380px) {
    .pp-card-actions { flex-direction: column; }
    .pp-card-add, .pp-card-buy { width: 100%; }
  }
`;

function OrderPage({ product, onBack }) {
  const [qty, setQty] = useState(1);
  const [payment, setPayment] = useState("cod");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    notes: "",
  });

  const salePrice = discounted(product.original, product.discount);
  const subtotal = salePrice * qty;
  const delivery = subtotal >= 50000 ? 0 : 1000;
  const total = subtotal + delivery;

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.address.trim()) newErrors.address = "Delivery address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "Enter a valid email";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="op">
        <style>{styles}</style>
        <div className="op-header">
          <button className="op-back" onClick={onBack} aria-label="Back to collection">
            <ArrowLeft size={18} />
          </button>
          <h1 className="op-header-title">Order <span>Confirmation</span></h1>
        </div>
        <div className="op-confirm">
          <div className="op-confirm-icon">✓</div>
          <div className="op-confirm-title">Order Placed</div>
          <p className="op-confirm-sub">
            Thank you, {form.fullName.split(" ")[0]}. Your order for <strong>{product.name}</strong> (×{qty}) has been received.
            Our team will contact you at {form.phone} to confirm delivery details to {form.city}.
            Total due: <strong>{fmt(total)}</strong> ({payment === "cod" ? "Cash on Delivery" : "Bank Transfer"}).
          </p>
          <button className="op-confirm-back" onClick={onBack}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="op">
      <style>{styles}</style>
      <div className="op-header">
        <button className="op-back" onClick={onBack} aria-label="Back to collection">
          <ArrowLeft size={18} />
        </button>
        <h1 className="op-header-title">Order <span>Details</span></h1>
      </div>

      <div className="op-body">
        {/* SUMMARY */}
        <div className="op-summary-card">
          <img className="op-summary-img" src={product.img} alt={product.name} />
          <div className="op-summary-cat">{product.category}</div>
          <div className="op-summary-name">{product.name}</div>
          <div className="op-summary-material">{product.material}</div>

          <div className="op-summary-row">
            <span>Quantity</span>
            <span className="op-summary-qty">
              <button className="op-qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <span className="op-qty-val">{qty}</span>
              <button className="op-qty-btn" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">+</button>
            </span>
          </div>
          <div className="op-summary-row">
            <span>Price</span>
            <span>{fmt(salePrice)} each</span>
          </div>
          <div className="op-summary-row">
            <span>Delivery</span>
            <span>{delivery === 0 ? "Free" : fmt(delivery)}</span>
          </div>
          <div className="op-summary-row">
            <span>Total</span>
            <span>{fmt(total)}</span>
          </div>
        </div>

        {/* FORM */}
        <div>
          <div className="op-form-title">Delivery & Contact</div>
          <div className="op-form-sub">Tell us where to send your {product.name.toLowerCase()}.</div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="op-field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="e.g. Sita Sharma"
              />
              {errors.fullName && <div className="op-error">{errors.fullName}</div>}
            </div>

            <div className="op-row2">
              <div className="op-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="98XXXXXXXX"
                />
                {errors.phone && <div className="op-error">{errors.phone}</div>}
              </div>
              <div className="op-field">
                <label htmlFor="email">Email (optional)</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                />
                {errors.email && <div className="op-error">{errors.email}</div>}
              </div>
            </div>

            <div className="op-field">
              <label htmlFor="address">Delivery Address</label>
              <textarea
                id="address"
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                placeholder="House no, street, ward, municipality"
              />
              {errors.address && <div className="op-error">{errors.address}</div>}
            </div>

            <div className="op-field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                type="text"
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                placeholder="e.g. Kathmandu, Bhaktapur, Lalitpur"
              />
              {errors.city && <div className="op-error">{errors.city}</div>}
            </div>

            <div className="op-field">
              <label htmlFor="notes">Order Notes (optional)</label>
              <textarea
                id="notes"
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Special instructions for delivery or assembly"
              />
            </div>

            <div className="op-field">
              <label>Payment Method</label>
              <div className="op-payment">
                <div
                  className={`op-pay-opt${payment === "cod" ? " op-pay-opt--active" : ""}`}
                  onClick={() => setPayment("cod")}
                >
                  Cash on Delivery
                </div>
                <div
                  className={`op-pay-opt${payment === "bank" ? " op-pay-opt--active" : ""}`}
                  onClick={() => setPayment("bank")}
                >
                  Bank Transfer
                </div>
              </div>
            </div>

            <button type="submit" className="op-submit">Place Order · {fmt(total)}</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function Product() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState({ show: false, name: "" });
  const [orderProduct, setOrderProduct] = useState(null);

  const toggleWish = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    setCart((prev) =>
      prev.includes(product.id) ? prev : [...prev, product.id]
    );
    setToast({ show: true, name: product.name });
    setTimeout(() => setToast({ show: false, name: "" }), 2800);
  };

  const filtered = PRODUCTS.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc")
      return discounted(a.original, a.discount) - discounted(b.original, b.discount);
    if (sortBy === "price-desc")
      return discounted(b.original, b.discount) - discounted(a.original, a.discount);
    if (sortBy === "discount") return b.discount - a.discount;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  // ── ORDER PAGE VIEW ──
  if (orderProduct) {
    return <OrderPage product={orderProduct} onBack={() => setOrderProduct(null)} />;
  }

  return (
    <div className="pp">
      <style>{styles}</style>

      {/* PAGE HEADER */}
      <div className="pp-header">
        <div className="pp-header-left">
          <div className="pp-header-eyebrow">KāṭhWorks Collection</div>
          <h1 className="pp-header-title">
            Our <span>Furniture</span><br />Collection
          </h1>
          <p className="pp-header-sub">
            Every piece is handcrafted in Bhaktapur using sustainably sourced timber.
            Built to last generations, priced for this one.
          </p>
        </div>
        <div className="pp-header-count">
          {filtered.length}
          <span>Pieces Available</span>
        </div>
      </div>

      {/* SALE BANNER */}
      <div className="pp-sale-banner">
        <span className="pp-sale-pill">Season Sale</span>
        Up to <strong style={{ margin: "0 4px" }}>30% off</strong> on selected pieces · Free delivery within Kathmandu Valley
      </div>

      {/* TOOLBAR */}
      <div className="pp-toolbar">
        <div className="pp-cats">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`pp-cat-btn${activeCategory === cat ? " pp-cat-btn--active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="pp-sort">
          <SlidersHorizontal size={14} />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* GRID */}
      <div className="pp-grid-wrap">
        {sorted.length === 0 ? (
          <div className="pp-empty">
            <div className="pp-empty-icon">🪵</div>
            <div className="pp-empty-title">No pieces in this category yet</div>
            <p>Check back soon — our craftsmen are always at work.</p>
          </div>
        ) : (
          <div className="pp-grid">
            {sorted.map((product) => {
              const salePrice = discounted(product.original, product.discount);
              const saved = product.original - salePrice;
              const inCart = cart.includes(product.id);
              const inWish = wishlist.includes(product.id);

              return (
                <div className="pp-card" key={product.id}>
                  <div className="pp-card-img-wrap">
                    <img
                      className="pp-card-img"
                      src={product.img}
                      alt={product.name}
                      loading="lazy"
                    />
                    {product.badge && (
                      <span
                        className="pp-card-badge"
                        style={{ background: product.badgeColor }}
                      >
                        {product.badge}
                      </span>
                    )}
                    {product.discount > 0 && (
                      <span className="pp-card-discount-tag">−{product.discount}%</span>
                    )}
                    <button
                      className={`pp-card-wish${inWish ? " pp-card-wish--active" : ""}`}
                      onClick={() => toggleWish(product.id)}
                      aria-label={inWish ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart size={16} color={inWish ? "#B85C38" : "#7B5B3A"} fill={inWish ? "#B85C38" : "none"} />
                    </button>
                  </div>

                  <div className="pp-card-body">
                    <div className="pp-card-meta">
                      <span className="pp-card-cat">{product.category}</span>
                      <span className="pp-card-rating">
                        <Star size={11} />
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    <div className="pp-card-name">{product.name}</div>
                    <div className="pp-card-material">{product.material}</div>

                    <div className="pp-card-price-row">
                      <div className="pp-card-prices">
                        <span className="pp-card-sale">{fmt(salePrice)}</span>
                        {product.discount > 0 && (
                          <>
                            <span className="pp-card-original">{fmt(product.original)}</span>
                          </>
                        )}
                        {product.discount > 0 && (
                          <span className="pp-card-save">Save {fmt(saved)}</span>
                        )}
                      </div>
                      <div className="pp-card-actions">
                        <button
                          className={`pp-card-add${inCart ? " pp-card-add--added" : ""}`}
                          onClick={() => addToCart(product)}
                          aria-label={inCart ? "Added to cart" : "Add to cart"}
                        >
                          <ShoppingBag size={13} />
                          {inCart ? "Added" : "Add"}
                        </button>
                        <button
                          className="pp-card-buy"
                          onClick={() => setOrderProduct(product)}
                          aria-label={`Buy ${product.name} now`}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* FOOTER STRIP */}
      <div className="pp-footer">
        <div className="pp-footer-brand">Kāṭh<span>Works</span></div>
        <div>All prices in Nepali Rupees · Free shipping above Rs. 50,000</div>
        <div>{cart.length} item{cart.length !== 1 ? "s" : ""} in cart · {wishlist.length} wishlisted</div>
      </div>

      {/* TOAST */}
      <div className={`pp-toast${toast.show ? " pp-toast--show" : ""}`}>
        <span className="pp-toast-dot" />
        <ShoppingBag size={14} />
        <strong>{toast.name}</strong> added to cart
      </div>
    </div>
  );
}