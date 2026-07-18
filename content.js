const content = {
  hero: {
    eyebrow: "Hivemind Fire",
    title: "Smart Protection When Every Second Counts.",
    description:
      "Built for the extreme conditions of modern firefighting, Hivemind Fire turns chaotic data into life-saving clarity. With built-in thermal imaging, real-time heads-up navigation through dense smoke, and an interconnected squad network, it gives first responders the technological edge needed to navigate hazards faster and bring everyone home safely.",
    images: [
      {
        src: "Gemini_Generated_Image_rxvo7xrxvo7xrxvo.png",
        alt: "Front view of the product",
        caption: "Front view"
      },
      {
        src: "Side3d.png",
        alt: "Side view of the product",
        caption: "Side view"
      }
    ]
  },
  video: {
    title: "See it in motion",
    description: "This is the depiction of the product in action, showcasing its features and capabilities.",
    poster: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    source: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  creators: {
    title: "Creators",
    body: "Designed for makers, engineers, and teams building immersive experiences around a compact product story."
  },
  inspiration: {
    title: "Inspiration",
    body: " This is inspired by the Anduril Industries Futuristic Equipment Called Hivemind or EagleEye.",
    image: {
      src: "InspirationPic.png",
      alt: "Inspiration mood board"
    },
    mediaTitle: "Visual inspiration",
    mediaText: "Explore a bold creative reference that blends futuristic form and cinematic atmosphere.",
    links: [
      {
        label: "Anduril Industries",
        url: "https://www.anduril.com/"
      },
      {
        label: "Watch inspiration video",
        url: "https://youtu.be/cu_BHfP32Pc?si=rx9YyBmXGMdethHr"
      }
    ]
  },
  pricing: {
    title: "Components",
    items: [
      { name: "Mesh Network Module", price: "" },
      { name: "Thermal Array Camera", price: "" },
      { name: "Gas Sensor", price: "" },
      { name: "Acoustic Sensor", price: "" },
      { name: "Shared Squad HUD", price: "" },
      { name: "NVIDIA Jetson Nano", price: "" }
    ]
  },
  specs: {
    title: "Specifications",
    items: [
      { label: "Material", value: "Aluminum" },
      { label: "Weight", value: "1.8 kg" },
      { label: "Battery", value: "12 hrs" },
      { label: "Color", value: "Matte black" }
    ],
    documents: [
      { label: "CPEN20_Castillo_Decena_Sibayan_FreFighterGear.pdf", file: "CPEN20_Castillo_Decena_Sibayan_FreFighterGear.pdf" },
      { label: "Firefighting_Swarm_Intelligence_2.pdf", file: "Firefighting_Swarm_Intelligence_2.pdf" }
    ]
  },
  model: {
    title: "3D model",
    placeholder: "Interactive 3D preview",
    description: "Place your model here for a full rotating showcase."
  },
  blueprint: {
    title: "Blueprint",
    items: [
      "Frame housing with precision-cut edge detailing",
      "Internal mounting rails for modular parts",
      "Integrated cable routing and cooling channels",
      "Embedded power and connection reference points"
    ]
  },
  featureSection: {
    title: "Built for the field",
    description: "Designed to keep firefighters focused, connected, and informed in the most demanding conditions through a compact, rugged system that delivers instant awareness when it matters most.",
    image: {
      src: "Gemini_Generated_Image_xl6i1sxl6i1sxl6i.png",
      alt: "Field-ready protective equipment"
    }
  }
};

function getYouTubeEmbedUrl(url) {
  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtube.com")) {
      const videoId = parsedUrl.searchParams.get("v");
      if (videoId) {
        return `https://www.youtube-nocookie.com/embed/${videoId}`;
      }
    }

    if (parsedUrl.hostname.includes("youtu.be")) {
      const videoId = parsedUrl.pathname.split("/").filter(Boolean)[0];
      if (videoId) {
        return `https://www.youtube-nocookie.com/embed/${videoId}`;
      }
    }
  } catch (error) {
    console.warn("Invalid YouTube URL", error);
  }

  return url;
}

function renderPage() {
  const hero = document.getElementById("hero");
  hero.querySelector(".eyebrow").textContent = content.hero.eyebrow;
  hero.querySelector("h1").textContent = content.hero.title;
  hero.querySelector(".hero-description").textContent = content.hero.description;

  const imageContainer = hero.querySelector(".hero-images");
  imageContainer.innerHTML = content.hero.images
    .map(
      (image) => `
        <figure class="card">
          <img src="${image.src}" alt="${image.alt}" />
          <figcaption>${image.caption}</figcaption>
        </figure>
      `
    )
    .join("");

  const videoSection = document.getElementById("video-section");
  videoSection.querySelector("h2").textContent = content.video.title;
  videoSection.querySelector("p").textContent = content.video.description;
  videoSection.querySelector("video").setAttribute("poster", content.video.poster);
  videoSection.querySelector("source").setAttribute("src", content.video.source);

  const creatorsCard = document.getElementById("creators-card");
  creatorsCard.querySelector("h2").textContent = content.creators.title;
  creatorsCard.querySelector("p").textContent = content.creators.body;

  const inspirationCard = document.getElementById("inspiration-card");
  inspirationCard.querySelector("p").textContent = content.inspiration.body;

  const inspirationMedia = document.getElementById("inspiration-media");
  inspirationMedia.querySelector("img").src = content.inspiration.image.src;
  inspirationMedia.querySelector("img").alt = content.inspiration.image.alt;
  inspirationMedia.querySelector("h3").textContent = content.inspiration.mediaTitle;
  inspirationMedia.querySelector("p").textContent = content.inspiration.mediaText;

  const linksContainer = document.getElementById("inspiration-links");
  linksContainer.querySelector("h3").textContent = "Quick links";
  linksContainer.querySelector(".link-list").innerHTML = content.inspiration.links
    .map((link) => {
      if (link.url.includes("youtu")) {
        const videoId = link.url.includes("watch?v=")
          ? new URL(link.url).searchParams.get("v")
          : link.url.split("/").filter(Boolean).pop().split("?")[0];
        return `
          <a class="link-box link-box--video" href="${link.url}" target="_blank" rel="noopener noreferrer">
            <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="${link.label}" />
            <span>${link.label}</span>
          </a>
        `;
      }

      return `
        <a class="link-box" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>
      `;
    })
    .join("");

  const videoFrame = linksContainer.querySelector(".video-player");
  if (videoFrame) {
    videoFrame.src = getYouTubeEmbedUrl(content.inspiration.videoUrl);
    videoFrame.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
  }

  const pricingList = document.getElementById("price-list");
  pricingList.innerHTML = content.pricing.items
    .map((item) => `<li><span>${item.name}</span>${item.price ? `<strong>${item.price}</strong>` : ""}</li>`)
    .join("");

  const specsList = document.getElementById("spec-grid");
  specsList.innerHTML = [
    ...content.specs.items.map((item) => `<div><span>${item.label}</span><strong>${item.value}</strong></div>`),
    ...content.specs.documents.map((doc) => `
      <div class="spec-document">
        <a href="${doc.file}" target="_blank" rel="noopener noreferrer">
          <span class="spec-document-icon">📄</span>
          <span class="spec-document-label">${doc.label}</span>
        </a>
      </div>
    `)
  ].join("");

  const modelCard = document.getElementById("model-card");
  modelCard.querySelector("h2").textContent = content.model.title;

  const blueprintCard = document.getElementById("blueprint-card");
  blueprintCard.querySelector("h2").textContent = content.blueprint.title;

  const featureSection = document.getElementById("bottom-feature");
  if (featureSection) {
    featureSection.querySelector("img").src = content.featureSection.image.src;
    featureSection.querySelector("img").alt = content.featureSection.image.alt;
    featureSection.querySelector("h3").textContent = content.featureSection.title;
    featureSection.querySelector("p").textContent = content.featureSection.description;
  }
}

renderPage();
