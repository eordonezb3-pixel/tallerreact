import { useState, useEffect } from "react";


   //DATOS DE PRODUCTOS

const PRODUCTS = [
  {
    id: 1,
    category: "Skincare",
    name: "Sérum Vitamina C",
    price: "$28.99",
    description: "Ilumina y unifica el tono de piel con vitamina C estabilizada al 15%.",
    emoji: "✨",
    badge: "Más Vendido",
    color: "#FFD166",
  },
  {
    id: 2,
    category: "Bloqueador",
    name: "SPF 50+ Invisible",
    price: "$18.99",
    description: "Protección solar de amplio espectro, textura ultraligera y sin residuo blanco.",
    emoji: "☀️",
    badge: "Nuevo",
    color: "#06D6A0",
  },
  {
    id: 3,
    category: "Maquillaje",
    name: "Base Fluida HD",
    price: "$34.99",
    description: "Cobertura buildable con acabado satinado. 40 tonos disponibles.",
    emoji: "💄",
    badge: "Top Rated",
    color: "#EF476F",
  },
  {
    id: 4,
    category: "Skincare",
    name: "Crema Hidratante 72h",
    price: "$22.99",
    description: "Hidratación profunda con ácido hialurónico y ceramidas. Piel suave y tersa.",
    emoji: "💧",
    badge: "Eco-Friendly",
    color: "#118AB2",
  },
  {
    id: 5,
    category: "Maquillaje",
    name: "Máscara de Pestañas",
    price: "$16.99",
    description: "Volumen, longitud y definición sin grumos. Fórmula resistente al agua.",
    emoji: "👁️",
    badge: "Tendencia",
    color: "#073B4C",
  },
  {
    id: 6,
    category: "Bloqueador",
    name: "SPF 30 Tinted",
    price: "$24.99",
    description: "Bloqueador con tinte ligero que unifica el tono y protege todo el día.",
    emoji: "🌸",
    badge: "2-en-1",
    color: "#F4A261",
  },
  {
    id: 7,
    category: "Anua",
    name: "SPF 50 Anua",
    price: "$29,99",
    description: "Bloqueador con tinte ligero que unifica el tono y protege todo el día.",
    emoji: ":)",
    badge: "2-en-1",
    color: "#75087d43",
  },
  {
    id: 8,
    category: "Bloqueador",
    name: "SPF 50 Anua",
    price: "$40,99",
    description: "Bloqueador con tinte ligero que unifica el tono y protege todo el día.",
    emoji: "",
    badge: "2-en-1",
    color: "#75087d43",
  },
];

const CATEGORIES = ["Todos", "Skincare", "Bloqueador", "Maquillaje"];

const TESTIMONIALS = [
  { name: "Emily", text: "Mi piel cambió completamente con el sérum de vitamina C. ¡Increíble!", stars: 5 },
  { name: "Mayte", text: "El bloqueador SPF 50 es el mejor que he probado, no deja sensación grasosa.", stars: 5 },
  { name: "Mayy", text: "La base HD dura todo el día sin retoques. La recomiendo al 100%.", stars: 5 },
];


  // COMPONENTE: NAVBAR

function Navbar({ cartCount, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
 

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(255,248,245,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
      transition: "all 0.4s ease",
      padding: "0 2rem",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 70,
      }}>
        {/* LOGO */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>🌿</span>
          <span style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 22, fontWeight: 700,
            color: "#2D1B12", letterSpacing: 1,
          }}>
            Lumière <span style={{ color: "#C85A5A", fontStyle: "italic" }}>Beauty</span>
          </span>
        </div>

        {/* LINKS */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {["Inicio", "Productos", "Nosotros", "Contacto"].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 16, color: "#2D1B12", textDecoration: "none",
              fontWeight: 500, letterSpacing: 0.5,
              transition: "color 0.2s",
            }}
              onMouseEnter={e => e.target.style.color = "#C85A5A"}
              onMouseLeave={e => e.target.style.color = "#2D1B12"}
            >{link}</a>
          ))}

          {/* CARRITO */}
          <button onClick={onCartClick} style={{
            background: "#C85A5A", color: "#fff", border: "none",
            borderRadius: 50, padding: "8px 18px", cursor: "pointer",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 15, fontWeight: 600,
            display: "flex", alignItems: "center", gap: 8,
            transition: "transform 0.2s, background 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#A03E3E"; e.currentTarget.style.transform = "scale(1.05)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#C85A5A"; e.currentTarget.style.transform = "scale(1)"; }}
          >
            🛒 <span style={{
              background: "#fff", color: "#C85A5A",
              borderRadius: "50%", width: 20, height: 20,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, lineHeight: 1,
            }}>{cartCount}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}


  // COMPONENTE: HERO

const words = ["Radiante", "Natural", "Luminosa", "Perfecta", ]; // ← fuera del componente

function Hero({ onShopNow }) {
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWord(prev => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="Inicio" style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #FFF8F5 0%, #FDEEE8 40%, #F9D8D0 100%)",
      display: "flex", alignItems: "center",
      padding: "100px 2rem 4rem",
      position: "relative", overflow: "hidden",
    }}>
      {/* Círculos decorativos */}
      <div style={{
        position: "absolute", top: -100, right: -100,
        width: 500, height: 500,
        background: "radial-gradient(circle, rgba(200,90,90,0.12) 0%, transparent 70%)",
        borderRadius: "50%",
      }} />
      <div style={{
        position: "absolute", bottom: -80, left: -80,
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(255,209,178,0.3) 0%, transparent 70%)",
        borderRadius: "50%",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", gap: 60 }}>
        {/* Texto */}
        <div style={{ flex: 1, zIndex: 2 }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 14, letterSpacing: 4, color: "#C85A5A",
            textTransform: "uppercase", marginBottom: 16,
          }}>Tu Ritual de Belleza</p>

          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(42px, 6vw, 72px)",
            lineHeight: 1.1, color: "#2D1B12",
            marginBottom: 8, fontWeight: 700,
          }}>
            Piel
          </h1>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(42px, 6vw, 72px)",
            lineHeight: 1.1, color: "#C85A5A",
            marginBottom: 24, fontStyle: "italic",
            fontWeight: 700,
            transition: "opacity 0.4s ease",
          }}>
            {words[activeWord]}
          </h1>

          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 20, color: "#6B4C40", lineHeight: 1.7,
            maxWidth: 480, marginBottom: 40,
          }}>
            Descubre nuestra colección de skincare, bloqueadores y maquillaje 
            formulados con ingredientes de origen natural para resaltar tu 
            belleza única.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={onShopNow} style={{
              background: "#C85A5A", color: "#fff",
              border: "none", borderRadius: 50,
              padding: "16px 40px", fontSize: 16,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 600, cursor: "pointer", letterSpacing: 1,
              transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "#A03E3E"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 25px rgba(200,90,90,0.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#C85A5A"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              Explorar Productos →
            </button>
            <button style={{
              background: "transparent", color: "#2D1B12",
              border: "2px solid #2D1B12", borderRadius: 50,
              padding: "16px 40px", fontSize: 16,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 600, cursor: "pointer",
              transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "#2D1B12"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#2D1B12"; }}
            >
              Nuestra Historia
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 40, marginTop: 56 }}>
            {[["50+", "Productos"], ["10K+", "Clientas"], ["4.9★", "Valoración"]].map(([num, label]) => (
              <div key={label}>
                <div style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 28, fontWeight: 700, color: "#C85A5A",
                }}>{num}</div>
                <div style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 14, color: "#6B4C40", letterSpacing: 1,
                }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Imagen decorativa */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center", position: "relative" }}>
          <div style={{
            width: 340, height: 420,
            background: "linear-gradient(160deg, #FDEEE8, #F9D0C4)",
            borderRadius: "60% 40% 70% 30% / 50% 60% 40% 60%",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 120, boxShadow: "0 30px 60px rgba(200,90,90,0.15)",
            animation: "float 4s ease-in-out infinite",
          }}>
            🌸
          </div>
          {/* Badges flotantes */}
          <div style={{
            position: "absolute", top: 40, left: 20,
            background: "#fff", borderRadius: 16,
            padding: "12px 16px", boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 14, color: "#2D1B12",
          }}>
            🌿 100% Natural
          </div>
          <div style={{
            position: "absolute", bottom: 60, right: 10,
            background: "#C85A5A", borderRadius: 16,
            padding: "12px 16px", boxShadow: "0 8px 24px rgba(200,90,90,0.3)",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 14, color: "#fff",
          }}>
            ✨ Sin Parabenos
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Cormorant+Garamond:wght@400;500;600&display=swap');
      `}</style>
    </section>
  );
}


 //  COMPONENTE: CARD de PRODUCTO

function Card({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: hovered ? "0 20px 50px rgba(0,0,0,0.13)" : "0 4px 20px rgba(0,0,0,0.07)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        transition: "all 0.35s ease",
        cursor: "pointer",
        display: "flex", flexDirection: "column",
      }}
    >
      {/* Imagen / visual del producto */}
      <div style={{
        height: 180,
        background: `linear-gradient(135deg, ${product.color}22, ${product.color}44)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 72, position: "relative",
      }}>
        {product.emoji}
        <span style={{
          position: "absolute", top: 12, right: 12,
          background: product.color, color: "#fff",
          fontSize: 11, fontWeight: 700,
          padding: "4px 10px", borderRadius: 20,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          letterSpacing: 0.5,
        }}>{product.badge}</span>
        <span style={{
          position: "absolute", top: 12, left: 12,
          background: "rgba(255,255,255,0.9)",
          color: "#6B4C40", fontSize: 11,
          padding: "4px 10px", borderRadius: 20,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
        }}>{product.category}</span>
      </div>

      {/* Contenido */}
      <div style={{ padding: "20px 22px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 20, color: "#2D1B12",
          margin: "0 0 8px", fontWeight: 700,
        }}>{product.name}</h3>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 15, color: "#6B4C40", lineHeight: 1.6,
          margin: "0 0 16px", flex: 1,
        }}>{product.description}</p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 22, color: "#C85A5A", fontWeight: 700,
          }}>{product.price}</span>

          <button onClick={handleAdd} style={{
            background: added ? "#06D6A0" : "#C85A5A",
            color: "#fff", border: "none", borderRadius: 50,
            padding: "10px 20px", cursor: "pointer",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 14, fontWeight: 600,
            transition: "all 0.3s",
            transform: added ? "scale(0.95)" : "scale(1)",
          }}>
            {added ? "✓ Agregado" : "+ Agregar"}
          </button>
        </div>
      </div>
    </div>
  );
}


//   COMPONENTE: SECCIÓN DE PRODUCTOS

function ProductSection({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered = activeCategory === "Todos"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="productos" style={{
      padding: "100px 2rem",
      background: "#FFF8F5",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Encabezado */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 13, letterSpacing: 5, color: "#C85A5A",
            textTransform: "uppercase", marginBottom: 12,
          }}>Nuestra Colección</p>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(32px, 4vw, 52px)",
            color: "#2D1B12", margin: 0,
          }}>Productos Destacados</h2>
        </div>

        {/* Filtros de categoría - EVENTO: filtrar productos dinámicamente */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 50, flexWrap: "wrap" }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                background: activeCategory === cat ? "#C85A5A" : "#fff",
                color: activeCategory === cat ? "#fff" : "#6B4C40",
                border: "2px solid",
                borderColor: activeCategory === cat ? "#C85A5A" : "#E8D5CF",
                borderRadius: 50, padding: "10px 24px",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 15, fontWeight: 600, cursor: "pointer",
                transition: "all 0.25s",
              }}
              onMouseEnter={e => { if (activeCategory !== cat) { e.currentTarget.style.borderColor = "#C85A5A"; e.currentTarget.style.color = "#C85A5A"; } }}
              onMouseLeave={e => { if (activeCategory !== cat) { e.currentTarget.style.borderColor = "#E8D5CF"; e.currentTarget.style.color = "#6B4C40"; } }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid de tarjetas */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: 28,
        }}>
          {filtered.map(product => (
            <Card key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}


 //  COMPONENTE: SECCIÓN NOSOTROS / BENEFICIOS

function AboutSection() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    { icon: "🌿", title: "Ingredientes Naturales", text: "Todos nuestros productos están formulados con ingredientes de origen natural y vegano, sin parabenos, sulfatos ni fragancias artificiales." },
    { icon: "🔬", title: "Respaldado por Ciencia", text: "Cada fórmula es desarrollada y testeada dermatológicamente para garantizar eficacia y seguridad en todo tipo de piel." },
    { icon: "♻️", title: "Compromiso Sostenible", text: "Empaque 100% reciclable, cero crueldad animal y carbono neutro. Belleza que cuida el planeta." },
  ];

  return (
    <section id="nosotros" style={{
      padding: "100px 2rem",
      background: "linear-gradient(180deg, #FFF8F5, #FDEEE8)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 80, alignItems: "center", flexWrap: "wrap" }}>
        {/* Decorativo */}
        <div style={{ flex: 1, minWidth: 260, textAlign: "center" }}>
          <div style={{
            width: 280, height: 320, margin: "0 auto",
            background: "linear-gradient(160deg, #F9D0C4, #C85A5A22)",
            borderRadius: "40% 60% 50% 50% / 60% 40% 60% 40%",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 100,
          }}>🧴</div>
        </div>

        {/* Texto */}
        <div style={{ flex: 2, minWidth: 280 }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 13, letterSpacing: 5, color: "#C85A5A",
            textTransform: "uppercase", marginBottom: 12,
          }}>¿Por Qué Nosotros?</p>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(28px, 3vw, 42px)",
            color: "#2D1B12", marginBottom: 36,
          }}>Belleza con propósito</h2>

          {/* Tabs interactivos - EVENTO: cambiar contenido al hacer clic */}
          <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
            {tabs.map((tab, i) => (
              <button key={i} onClick={() => setActiveTab(i)} style={{
                background: activeTab === i ? "#2D1B12" : "#fff",
                color: activeTab === i ? "#fff" : "#6B4C40",
                border: "2px solid",
                borderColor: activeTab === i ? "#2D1B12" : "#E8D5CF",
                borderRadius: 12, padding: "10px 16px",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 14, cursor: "pointer", transition: "all 0.25s",
              }}>
                {tab.icon} {tab.title}
              </button>
            ))}
          </div>

          <div style={{
            background: "#fff",
            borderRadius: 20, padding: "28px 32px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
            borderLeft: "4px solid #C85A5A",
          }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 18, color: "#6B4C40", lineHeight: 1.8, margin: 0,
            }}>
              {tabs[activeTab].text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


  // COMPONENTE: TESTIMONIALES

function Testimonials() {
  return (
    <section style={{
      padding: "80px 2rem",
      background: "#2D1B12",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 13, letterSpacing: 5, color: "#C85A5A",
            textTransform: "uppercase", marginBottom: 12,
          }}>Opiniones Reales</p>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(28px, 3vw, 40px)",
            color: "#FFF8F5", margin: 0,
          }}>Lo que dicen nuestros clientes</h2>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 24,
        }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.06)",
              borderRadius: 20, padding: "28px 26px",
              border: "1px solid rgba(200,90,90,0.2)",
            }}>
              <div style={{ color: "#C85A5A", fontSize: 20, marginBottom: 14 }}>
                {"★".repeat(t.stars)}
              </div>
              <p style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 17, color: "#F9D0C4",
                lineHeight: 1.7, margin: "0 0 18px", fontStyle: "italic",
              }}>
                "{t.text}"
              </p>
              <p style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 14, color: "#C85A5A",
                fontWeight: 700, margin: 0,
              }}>— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


  // COMPONENTE: CARRITO MODAL

function CartModal({ cart, onClose, onRemove }) {
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price.replace("$", "")), 0);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 2000,
      background: "rgba(45,27,18,0.6)",
      backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "flex-end",
    }} onClick={onClose}>
      <div style={{
        background: "#FFF8F5", width: "min(420px, 100vw)",
        height: "100vh", padding: "32px 28px",
        overflowY: "auto",
        boxShadow: "-10px 0 50px rgba(0,0,0,0.2)",
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 26, color: "#2D1B12", margin: 0,
          }}>Mi carrito </h2>
          <button onClick={onClose} style={{
            background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "#6B4C40",
          }}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div style={{ textAlign: "center", paddingTop: 190 }}>
            <div style={{ fontSize: 84, marginBottom: 16 }}>🦦</div>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 18, color: "#6B4C40",
            }}>Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            {cart.map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "14px 0", borderBottom: "1px solid #F0E0DA",
              }}>
                <span style={{ fontSize: 36 }}>{item.emoji}</span>
                <div style={{ flex: 1 }}>
                  <p style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 15, color: "#2D1B12", margin: "0 0 4px",
                  }}>{item.name}</p>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 16, color: "#C85A5A", margin: 0, fontWeight: 600,
                  }}>{item.price}</p>
                </div>
                <button onClick={() => onRemove(i)} style={{
                  background: "#FDE8E3", border: "none", borderRadius: 8,
                  padding: "6px 10px", cursor: "pointer", color: "#C85A5A", fontSize: 16,
                }}>✕</button>
              </div>
            ))}

            <div style={{
              marginTop: 24, padding: "20px 0",
              borderTop: "2px solid #2D1B12",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <span style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 18, color: "#2D1B12", fontWeight: 600,
                }}>Total:</span>
                <span style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 22, color: "#C85A5A", fontWeight: 700,
                }}>${total.toFixed(2)}</span>
              </div>
              <button style={{
                width: "100%", background: "#C85A5A", color: "#fff",
                border: "none", borderRadius: 50, padding: "16px",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 17, fontWeight: 600, cursor: "pointer",
                transition: "background 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "#A03E3E"}
                onMouseLeave={e => e.currentTarget.style.background = "#C85A5A"}
              >
                Proceder al Pago 
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

  // COMPONENTE: FOOTER

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer id="contacto" style={{
      background: "#1A0F09",
      color: "#F9D0C4",
      padding: "70px 2rem 30px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 48, marginBottom: 56,
        }}>
          {/* Marca */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 26 }}>🌿</span>
              <span style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 20, color: "#FFF8F5", fontWeight: 700,
              }}>Lumière Beauty</span>
            </div>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 15, lineHeight: 1.7, color: "#C4A99A",
            }}>
              Belleza consciente para mujeres que cuidan su piel y su planeta.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              {["📸", "🐦", "📘", "▶"].map((icon, i) => (
                <button key={i} style={{
                  background: "rgba(255,255,255,0.08)", border: "none",
                  borderRadius: 10, width: 40, height: 40, fontSize: 18,
                  cursor: "pointer", transition: "background 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(200,90,90,0.3)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                >{icon}</button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 16, color: "#FFF8F5", marginBottom: 20,
            }}>Categorías</h4>
            {["Skincare", "Bloqueadores", "Maquillaje", "Kits & Sets", "Novedades"].map(link => (
              <a key={link} href="#productos" style={{
                display: "block", color: "#C4A99A", textDecoration: "none",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 15, marginBottom: 10,
                transition: "color 0.2s",
              }}
                onMouseEnter={e => e.target.style.color = "#f4f4f4"}
                onMouseLeave={e => e.target.style.color = "#C4A99A"}
              >{link}</a>
            ))}
          </div>

          {/* Ayuda */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 18, color: "#FFF8F5", marginBottom: 20,
            }}>Ayuda</h4>
            {["FAQ", "Envíos", "Devoluciones", "Guía de talla", "Contacto"].map(link => (
              <a key={link} href="#" style={{
                display: "block", color: "#C4A99A", textDecoration: "none",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 15, marginBottom: 10,
                transition: "color 0.2s",
              }}
                onMouseEnter={e => e.target.style.color = "#ffffff"}
                onMouseLeave={e => e.target.style.color = "#C4A99A"}
              >{link}</a>
            ))}
          </div>

          {/* Newsletter - EVENTO: suscripción dinámica */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 16, color: "#FFF8F5", marginBottom: 12,
            }}>Newsletter</h4>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 14, color: "#C4A99A", lineHeight: 1.6, marginBottom: 16,
            }}>
              Recibe ofertas exclusivas, novedades, productos nuevos y consejos de skincare.
            </p>
            {subscribed ? (
              <div style={{
                background: "rgba(6,214,160,0.15)",
                borderRadius: 12, padding: "14px 16px",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 15, color: "#06D6A0",
              }}>
                ✓ ¡Gracias por suscribirte!
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <input
                  type="email"
                  placeholder="mae@correo.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSubscribe()}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 12, border: "1px solid rgba(255,255,255,0.15)",
                    background: "rgba(255,255,255,0.07)",
                    color: "#FFF8F5", fontSize: 14,
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    outline: "none",
                  }}
                />
                <button onClick={handleSubscribe} style={{
                  background: "#C85A5A", color: "#fff", border: "none",
                  borderRadius: 12, padding: "12px",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 15.9, fontWeight: 600, cursor: "pointer",
                  transition: "background 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "#ff6464"}
                  onMouseLeave={e => e.currentTarget.style.background = "#C85A5A"}
                >Suscribirme</button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: 28, textAlign: "center",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 14, color: "#6B5247",
        }}>
          © 2026 Mae Mua · Todos los derechos reservados · Hecho con mucho amor para ustedes!! 
        </div>
      </div>
    </footer>
  );
}


  // COMPONENTE RAÍZ: APP

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const handleAddToCart = (product) => {
    setCart(prev => [...prev, product]);
    setToast(`✓ ${product.name} agregado al carrito`);
    setTimeout(() => setToast(null), 2500);
  };

  const handleRemoveFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const scrollToProducts = () => {
    document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "sans-serif", margin: 0, padding: 0 }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Cormorant+Garamond:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <Navbar cartCount={cart.length} onCartClick={() => setCartOpen(true)} />
      <Hero onShopNow={scrollToProducts} />
      <ProductSection onAddToCart={handleAddToCart} />
      <AboutSection />
      <Testimonials />
      <Footer />

      {/* Modal del carrito */}
      {cartOpen && (
        <CartModal
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={handleRemoveFromCart}
        />
      )}

      {/* Toast notification - EVENTO: feedback visual al agregar productos */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 32, left: "50%",
          transform: "translateX(-50%)",
          background: "#2D1B12", color: "#FFF8F5",
          padding: "14px 28px", borderRadius: 50,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 15, fontWeight: 500,
          boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
          zIndex: 3000,
          animation: "slideUp 0.5s ease",
        }}>
          {toast}
        </div>
      )}

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #FFF8F5; }
        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(20px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}