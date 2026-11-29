/* ===================== APP 1 : Sterling Fashions  (mounts on #app) ===================== */
(function () {
  const { createApp } = Vue;

  createApp({
    data() {
      return {
        year: new Date().getFullYear(),
        active: 0,
        error: "",
        form: { name: "", email: "", product: "Sweaters", message: "" },
        photo: 0,

        images: {
          hero: "image/hero.jpg",
          about: "image/about.jpg",
          logo: "image/logo.png",
        },
        company: {
          tagline: "Innovation meets elegance",
          intro:
            "We connect global brands and retailers with trusted garment manufacturers, from first sketch to final delivery.",
          about:
            "Sterling Fashions is an apparel buying house. We streamline the complex sourcing process so quality, compliance and efficiency hold from design to delivery.",
          compliance:
            "Certifications are the quality and ethics currency of global trade. They turn a workshop into a globally compliant manufacturing partner and reduce your operational risk.",
        },
        stats: [
          { value: "10+", label: "Years of industry expertise" },
          { value: "3M", label: "Pieces per month, all categories" },
          { value: "3", label: "Inspection stages: inline, mid-line, final" },
          { value: "ISO 9001", label: "Certified company (2015)" },
        ],
        mission: [
          {
            title: "Our mission",
            text: "A future where exceptional design and ethical integrity coexist. We aim to lead the industry toward a circular economy, where every thread is sourced responsibly and every garment is made to last.",
          },
          {
            title: "Mindful elegance",
            text: "Fashion as a force for good: building confidence in the wearer while protecting the planet for generations to come.",
          },
        ],

        services: [
          {
            title: "Sourcing and vendor management",
            text: "We test and work with a wide network of reliable factories across knit, woven, denim and activewear.",
          },
          {
            title: "Product development and sampling",
            text: "We guide your designs from sketches and tech packs to high-quality physical samples.",
          },
          {
            title: "Quality assurance and control",
            text: "Multi-stage inspections (inline, mid-line and final) so every garment meets international AQL standards.",
          },
        ],
        products: [
          {
            name: "Premium Sweaters",
            capacity: "Multiple sizes",
            image: "image/Sweaters/Sweaters(10).jpg",
            items: [
              "Premium knit fabric",
              "Multiple colors and sizes",
              "Custom branding available",
            ],
          },
          {
            name: "Fashion Collection",
            capacity: "Multiple styles",
            image: "image/fasion/fasion (2).jpg",
            items: [
              "Premium Fashion Collection",
              "Modern washes and fits",
              "Custom designs available",
            ],
          },
          {
            name: "Premium Outerwea",
            capacity: "Multiple styles",
            image: "image/Outerwear/Outerwear (5).jpg",
            items: [
              "Premium Outerwear fabric",
              "Modern washes and fits",
              "Custom designs available",
            ],
          },
        ],

        galleryCategories: [
          "All",
          "Sweaters",
          "Hoodies",
          "Fashion",
          "Outerwear",
        ],

        activeGalleryCategory: "All",

        galleryProducts: [
          {
            name: "Premium Sweaters",
            category: "Sweaters",
            img: "image/Sweaters/Sweaters (2).jpg",
          },
          {
            name: "Premium Sweaters",
            category: "Sweaters",
            img: "image/Sweaters/Sweaters (3).jpg",
          },
          {
            name: "Premium Sweaters",
            category: "Sweaters",
            img: "image/Sweaters/Sweaters(7).jpg",
          },
          {
            name: "Premium Sweaters",
            category: "Sweaters",
            img: "image/Sweaters/Sweaters(8).jpg",
          },
          {
            name: "Premium Sweaters",
            category: "Sweaters",
            img: "image/Sweaters/Sweaters(9).jpg",
          },
          {
            name: "Premium Sweaters",
            category: "Sweaters",
            img: "image/Sweaters/Sweaters(10).jpg",
          },

          {
            name: "Premium Hoodies",
            category: "Hoodies",
            img: "image/hoodie/hoodie (2).jpg",
          },
          {
            name: "Premium Hoodies",
            category: "Hoodies",
            img: "image/hoodie/hoodie (3).jpg",
          },
          {
            name: "Premium Hoodies",
            category: "Hoodies",
            img: "image/hoodie/hoodie (4).jpg",
          },
          {
            name: "Premium Hoodies",
            category: "Hoodies",
            img: "image/hoodie/hoodie (5).jpg",
          },
          {
            name: "Premium Hoodies",
            category: "Hoodies",
            img: "image/hoodie/hoodie (6).jpg",
          },
          {
            name: "Premium Hoodies",
            category: "Hoodies",
            img: "image/hoodie/hoodie (7).jpg",
          },
          {
            name: "Premium Hoodies",
            category: "Hoodies",
            img: "image/hoodie/hoodie (8).jpg",
          },

          {
            name: "Premium Outerwear",
            category: "Outerwear",
            img: "image/Outerwear/Outerwear (3).jpg",
          },
          {
            name: "Premium Outerwear",
            category: "Outerwear",
            img: "image/Outerwear/Outerwear (4).jpg",
          },
          {
            name: "Premium Outerwear",
            category: "Outerwear",
            img: "image/Outerwear/Outerwear (5).jpg",
          },
          {
            name: "Premium Outerwear",
            category: "Outerwear",
            img: "image/Outerwear/Outerwear (6).jpg",
          },
          {
            name: "Premium Outerwear",
            category: "Outerwear",
            img: "image/Outerwear/Outerwear (7).jpg",
          },
          {
            name: "Premium Outerwear",
            category: "Outerwear",
            img: "image/Outerwear/Outerwear (8).jpg",
          },
          {
            name: "Premium Outerwear",
            category: "Outerwear",
            img: "image/Outerwear/Outerwear (9).jpg",
          },

          {
            name: "Premium Cloth",
            category: "fasion",
            img: "image/fasion/fasion (1).jpg",
          },

          {
            name: "Premium Cloth",
            category: "fasion",
            img: "image/fasion/fasion (2).jpg",
          },

          {
            name: "Premium Cloth",
            category: "fasion",
            img: "image/fasion/fasion (3).jpg",
          },

          {
            name: "Premium Cloth",
            category: "fasion",
            img: "image/fasion/fasion (4).jpg",
          },

          {
            name: "Premium Cloth",
            category: "fasion",
            img: "image/fasion/fasion (5).jpg",
          },
          {
            name: "Premium Cloth",
            category: "fasion",
            img: "image/fasion/fasion (6).jpg",
          },
        ],

        // Set img to a file path (e.g. 'images/sweaters.jpg') to show your own photo.
        collections: [
          {
            name: "Sweaters",
            gallery: [
              "image/Sweaters/Sweaters.jpg",
              "image/Sweaters/Sweaters (2).jpg",
              "image/Sweaters/Sweaters (3).jpg",
              "image/Sweaters/Sweaters(7).jpg",
              "image/Sweaters/Sweaters(8).jpg",
              "image/Sweaters/Sweaters(9).jpg",
              "image/Sweaters/Sweaters(10).jpg",
            ],
            color: "linear-gradient(160deg,#1f3a73,#0f1f45)",
            text: "Cable-knit crews, half-zip pullovers and striped knits for men and women, up to 2XL.",
            styles: [
              "Cable-knit crew neck",
              "Half-zip pullover",
              "Striped knit",
              "Classic crew",
            ],
          },
          {
            name: "Fashion",
            gallery: [
              "image/fasion/fasion (1).jpg",
              "image/fasion/fasion (2).jpg",
              "image/fasion/fasion (3).jpg",
              "image/fasion/fasion (4).jpg",
              "image/fasion/fasion (5).jpg",
              "image/fasion/fasion (6).jpg",
            ],
            color: "linear-gradient(160deg,#ef4035,#a52620)",
            text: "Polos and zip-neck tops in solids and bright colours.",
            styles: [
              "Zip-neck top",
              "Classic polo",
              "Contrast-trim polo",
              "Embroidered polo",
            ],
          },

          {
            name: "Hoodies",
            gallery: [
              "image/hoodie/hoodie (2).jpg",
              "image/hoodie/hoodie (3).jpg",
              "image/hoodie/hoodie (5).jpg",
              "image/hoodie/hoodie (6).jpg",
              "image/hoodie/hoodie (7).jpg",
              "image/hoodie/hoodie (8).jpg",
            ],
            color: "linear-gradient(160deg,#5f8bbf,#2c4c73)",
            text: "Jackets and wide-leg denim in light, mid and dark washes.",
            styles: [
              "Denim jacket",
              "Collar-trim jacket",
              "Wide-leg jeans",
              "Oversized trucker",
            ],
          },

          {
            name: "Outerwear",
            gallery: [
              "image/Outerwear/Outerwear (3).jpg",
              "image/Outerwear/Outerwear (4).jpg",
              "image/Outerwear/Outerwear (5).jpg",
              "image/Outerwear/Outerwear (6).jpg",
              "image/Outerwear/Outerwear (7).jpg",
              "image/Outerwear/Outerwear (8).jpg",
              "image/Outerwear/Outerwear (9).jpg",
            ],
            color: "linear-gradient(160deg,#c98a5b,#6f4528)",
            text: "Puffers, parkas and hooded winter jackets for cold-weather retail.",
            styles: [
              "Puffer jacket",
              "Belted puffer",
              "Fur-hood parka",
              "Hooded winter coat",
            ],
          },
        ],
        certs: [
          "GOTS",
          "BSCI",
          "OEKO-TEX",
          "Accord on Fire and Building Safety",
          "Recycled Claim Standard 100",
          "WRAP",
          "Organic Content Standard 100",
          "Better Cotton Initiative",
          "ISO 9001:2015",
        ],
        values: [
          {
            title: "Ethical sourcing",
            text: "Fair labour practices: safe working conditions, fair wages, and no child or forced labour.",
          },
          {
            title: "Quality assurance",
            text: "Proactive by design: we fix the processes that create a product, not just the defects in the finished one.",
          },
          {
            title: "Transparency and integrity",
            text: "Open sharing of information builds accountability and long-term trust.",
          },
          {
            title: "Continuous improvement",
            text: "Small, steady changes over time, with the belief that there is always a better way.",
          },
        ],
        offers: [
          "Value-added product sourcing",
          "Integrated supply chain",
          "Mutually beneficial, fair business trade",
          "Result-oriented team",
          "Required and acceptable quality",
          "Competitive pricing for fashion trade",
          "Timely delivery",
          "Outstanding quality in workwear items",
        ],
        contacts: [
          { label: "Phone", value: "+88 02 55092282" },
          { label: "Mobile", value: "+880 1915 569233" },
          { label: "Email", value: "info@sterlingfashions.com" },
          {
            label: "Corporate office",
            value:
              "Level 02, House 52, Road 12, Sector 10, Uttara, Dhaka 1230, Bangladesh",
          },
          {
            label: "USA office",
            value: "1164 East 37th Street, Brooklyn, NY 11210",
          },
          { label: "Web", value: "www.sterlingfashions.com" },
        ],
      };
    },
    computed: {
      current() {
        return this.collections[this.active];
      },

      currentBg() {
        const gallery = this.current.gallery;

        if (gallery && gallery.length) {
          return {
            backgroundImage: `url("${gallery[this.photo]}")`,
          };
        }

        return {
          background: this.current.color,
        };
      },

      allPhotos() {
        return this.collections.flatMap((collection) =>
          (collection.gallery || []).map((src) => ({
            src,
            name: collection.name,
          })),
        );
      },

      filteredGallery() {
        if (this.activeGalleryCategory === "All") {
          return this.galleryProducts;
        }

        return this.galleryProducts.filter(
          (product) => product.category === this.activeGalleryCategory,
        );
      },
    },
    methods: {
      pick(i) {
        this.active = i;
        this.photo = 0;
      },

      next() {
        const gallery = this.current.gallery || [];

        if (!gallery.length) return;

        this.photo = (this.photo + 1) % gallery.length;
      },

      prev() {
        const gallery = this.current.gallery || [];

        if (!gallery.length) return;

        this.photo = (this.photo - 1 + gallery.length) % gallery.length;
      },

      send() {
        const f = this.form;

        if (!f.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
          this.error = "Enter your name and a valid email address.";
          return;
        }

        this.error = "";

        const body =
          `Name: ${f.name}\n` +
          `Email: ${f.email}\n` +
          `Category: ${f.product}\n\n` +
          `${f.message}`;

        window.location.href =
          "mailto:info@sterlingfashions.com?subject=" +
          encodeURIComponent("Sourcing enquiry: " + f.product) +
          "&body=" +
          encodeURIComponent(body);
      },
      setGalleryCategory(category) {
        this.activeGalleryCategory = category;
      },
      showDetails(product) {
        localStorage.setItem("selectedProduct", JSON.stringify(product));
        window.location.href = "product-details.html";
      },
    },
  }).mount("#app");
})();

/* ===================== APP 2 : Stubknot  (mounts on #app2) ===================== */
(function () {
 const D = {
        cats: [
          {
            id: "round-jute",
            name: "Round Jute Rugs",
            tag: "Touch of Elegance",
            cover: "p04-1.jpg",
            imgs: [
              "p05-1.jpg",
              "p05-2.jpg",
              "p05-3.jpg",
              "p06-1.jpg",
              "p06-2.jpg",
              "p06-3.jpg",
              "p07-1.jpg",
              "p07-2.jpg",
              "p07-3.jpg",
              "p08-1.jpg",
              "p08-2.jpg",
              "p08-3.jpg",
              "p09-1.jpg",
              "p09-2.jpg",
              "p09-3.jpg",
              "p10-1.jpg",
              "p10-2.jpg",
              "p10-3.jpg",
              "p11-1.jpg",
              "p11-2.jpg",
              "p11-3.jpg",
            ],
          },
          {
            id: "rect-jute",
            name: "Rectangular Jute Rugs",
            tag: "Timeless Texture",
            cover: "p12-1.jpg",
            imgs: [
              "p13-1.jpg",
              "p13-2.jpg",
              "p13-3.jpg",
              "p14-1.jpg",
              "p14-2.jpg",
              "p14-3.jpg",
              "p15-1.jpg",
              "p15-2.jpg",
              "p15-3.jpg",
              "p16-1.jpg",
              "p16-2.jpg",
              "p16-3.jpg",
              "p17-1.jpg",
              "p17-2.jpg",
              "p17-3.jpg",
              "p18-1.jpg",
              "p18-2.jpg",
              "p18-3.jpg",
              "p19-1.jpg",
              "p19-2.jpg",
              "p19-3.jpg",
            ],
          },
          {
            id: "flat",
            name: "Jute & Cotton Rugs",
            tag: "Hand woven",
            cover: "p49-1.jpg",
            imgs: [
              "p50-1.jpg",
              "p50-2.jpg",
              "p50-3.jpg",
              "p50-4.jpg",
              "p51-1.jpg",
              "p51-2.jpg",
              "p51-3.jpg",
              "p52-1.jpg",
              "p52-2.jpg",
              "p52-3.jpg",
              "p53-1.jpg",
              "p53-2.jpg",
              "p53-3.jpg",
              "p54-1.jpg",
              "p54-2.jpg",
              "p54-3.jpg",
              "p55-1.jpg",
              "p55-2.jpg",
              "p55-3.jpg",
            ],
          },
          {
            id: "sotoronji",
            name: "Sotoronji Rugs",
            tag: "The Heritage We Weave",
            cover: "p56-1.jpg",
            imgs: [
              "p57-1.jpg",
              "p57-2.jpg",
              "p57-3.jpg",
              "p58-1.jpg",
              "p58-2.jpg",
              "p58-3.jpg",
              "p59-1.jpg",
              "p59-2.jpg",
              "p59-3.jpg",
            ],
          },
          {
            id: "laundry",
            name: "Laundry Baskets",
            tag: "Smart Storage Solution",
            cover: "p20-1.jpg",
            imgs: [
              "p21-1.jpg",
              "p21-2.jpg",
              "p21-3.jpg",
              "p22-1.jpg",
              "p22-2.jpg",
              "p22-3.jpg",
              "p23-1.jpg",
              "p23-2.jpg",
              "p23-3.jpg",
              "p24-1.jpg",
              "p24-2.jpg",
              "p24-3.jpg",
              "p25-1.jpg",
              "p25-2.jpg",
              "p25-3.jpg",
            ],
          },
          {
            id: "sari",
            name: "Sari Kaisa Baskets",
            tag: "Modern Utility Basket",
            cover: "p26-1.jpg",
            imgs: [
              "p27-1.jpg",
              "p27-2.jpg",
              "p27-3.jpg",
              "p28-1.jpg",
              "p28-2.jpg",
              "p28-3.jpg",
              "p29-1.jpg",
              "p29-2.jpg",
              "p29-3.jpg",
              "p30-1.jpg",
              "p30-2.jpg",
              "p30-3.jpg",
            ],
          },
          {
            id: "baskets",
            name: "Baskets & Trays",
            tag: "Rustic Reflection",
            cover: "p31-1.jpg",
            imgs: [
              "p32-1.jpg",
              "p32-2.jpg",
              "p32-3.jpg",
              "p33-1.jpg",
              "p33-2.jpg",
              "p33-3.jpg",
              "p34-1.jpg",
              "p34-2.jpg",
              "p34-3.jpg",
              "p34-4.jpg",
              "p34-5.jpg",
              "p35-1.jpg",
              "p35-2.jpg",
              "p35-3.jpg",
              "p36-1.jpg",
              "p36-2.jpg",
              "p36-3.jpg",
              "p37-1.jpg",
              "p37-2.jpg",
              "p37-3.jpg",
              "p38-1.jpg",
              "p38-2.jpg",
              "p38-3.jpg",
            ],
          },
          {
            id: "table",
            name: "Table Accessories",
            tag: "For the dining table",
            cover: "p41-1.jpg",
            imgs: [
              "p41-1.jpg",
              "p41-2.jpg",
              "p41-3.jpg",
              "p42-1.jpg",
              "p42-2.jpg",
              "p42-3.jpg",
              "p42-4.jpg",
              "p42-5.jpg",
            ],
          },
          {
            id: "baby",
            name: "Baskets for Babies",
            tag: "Playful storage",
            cover: "p39-1.jpg",
            imgs: [
              "p39-1.jpg",
              "p39-2.jpg",
              "p40-1.jpg",
              "p40-2.jpg",
              "p40-3.jpg",
            ],
          },
          {
            id: "plant",
            name: "Plant Pots",
            tag: "Woven planters",
            cover: "p43-1.jpg",
            imgs: [
              "p43-1.jpg",
              "p43-2.jpg",
              "p44-1.jpg",
              "p44-2.jpg",
              "p44-3.jpg",
              "p44-4.jpg",
              "p45-1.jpg",
              "p45-2.jpg",
              "p45-3.jpg",
              "p46-1.jpg",
              "p46-2.jpg",
              "p46-3.jpg",
              "p47-1.jpg",
              "p47-2.jpg",
              "p47-3.jpg",
              "p47-4.jpg",
              "p47-5.jpg",
              "p48-1.jpg",
              "p48-2.jpg",
              "p48-3.jpg",
              "p48-4.jpg",
              "p48-5.jpg",
            ],
          },
          {
            id: "cat",
            name: "Cat Houses",
            tag: "Luxury Cat Shelter",
            cover: "p60-1.jpg",
            imgs: [
              "p61-1.jpg",
              "p61-2.jpg",
              "p61-3.jpg",
              "p62-1.jpg",
              "p62-2.jpg",
              "p62-3.jpg",
              "p63-1.jpg",
              "p63-2.jpg",
              "p63-3.jpg",
            ],
          },
        ],
        mats: [
          { img: "p03-1.jpg", name: "Jute" },
          { img: "p03-2.jpg", name: "Cotton" },
          { img: "p03-3.jpg", name: "Water Hyacinth" },
          { img: "p03-4.jpg", name: "Palm Fiber" },
          { img: "p03-5.jpg", name: "Hogla Pata" },
          { img: "p03-6.jpg", name: "Sedge Grass" },
          { img: "p03-7.jpg", name: "Kanch Grass" },
          { img: "p03-8.jpg", name: "Textile Wastage Fabric" },
        ],
      };
  Vue.createApp({
    data() {
      return {
        cats: D.cats,
        mats: D.mats,
        active: null,
        lb: null,
        f: { name: "", email: "", cat: "", msg: "" },
        links: [
          ["why", "Why us"],
          ["materials", "Materials"],
          ["collections", "Collections"],
          ["artisans", "Artisans"],
          ["contact", "Contact"],
        ],
        why: [
          {
            i: "1",
            t: "Ethical & sustainable sourcing",
            d: "Eco-conscious materials and responsible production practices.",
          },
          {
            i: "2",
            t: "Strong artisan network",
            d: "Partnerships with 100+ skilled rural craftspeople across Bangladesh.",
          },
          {
            i: "3",
            t: "Competitive pricing",
            d: "High-quality handmade products at fair and transparent prices.",
          },
          {
            i: "4",
            t: "Flexible order quantities",
            d: "Small batch to bulk orders accommodated with ease.",
          },
          {
            i: "5",
            t: "Custom design support",
            d: "Bespoke designs tailored to your brand or personal aesthetic.",
          },
          {
            i: "6",
            t: "Reliable & timely delivery",
            d: "Consistent logistics and on-time fulfillment you can count on.",
          },
        ],
      };
    },
    computed: {
      mailto() {
        const b = `Name: ${this.f.name}\nEmail: ${this.f.email}\nCollection: ${this.f.cat}\n\n${this.f.msg}`;
        return (
          "mailto:info@stubknot.com?subject=" +
          encodeURIComponent("Enquiry from stubknot.com") +
          "&body=" +
          encodeURIComponent(b)
        );
      },
    },
    methods: {
   open(c) {
        this.active = c;

        this.$nextTick(() => {
            // Only search inside App 2
            const target = this.$el.querySelector("#collections");

            if (target) {
                const top =
                    target.getBoundingClientRect().top +
                    window.scrollY - 100;

                window.scrollTo({
                    top: top,
                    behavior: "smooth"
                });
            }
        });
    },

    step(d) {
        if (!this.active || !this.active.imgs.length) return;

        const n = this.active.imgs.length;
        this.lb = (this.lb + d + n) % n;
    }
},
    mounted() {
      window.addEventListener("keydown", (e) => {
        if (this.lb === null) return;
        if (e.key === "Escape") this.lb = null;
        if (e.key === "ArrowRight") this.step(1);
        if (e.key === "ArrowLeft") this.step(-1);
      });
    },
  }).mount("#app2");
})();
