gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

window.addEventListener("load", () => {
  const videoHero = document.querySelector(".hero video");
  const videoFooter = document.querySelector("footer video");

  videoHero.src = "img/video-hero.mp4";
  videoHero.autoplay = true;
  videoHero.loop = true;

  videoFooter.src = "img/video-footer.mp4";
  videoFooter.autoplay = true;
  videoFooter.loop = true;

  const linhaDoTempo = gsap.timeline({
    scrollTrigger: {
      trigger: ".transicao",
      markers: false,
      scrub: 2,
      start: "0% 0%",
      end: "+=3000",
      pin: ".transicao",
    },
  });

  linhaDoTempo.to(".retangulos div", {
    y: 0,
    stagger: 0.4,
    duration: 4,
  });

  linhaDoTempo.to(".secao2", {
    opacity: 1,
    duration: 0.1,
  });

  const split = new SplitText(".secao2 h2", {
    type: "lines, chars",
    mask: "lines",
  });

  linhaDoTempo.from(split.chars, {
    y: 100,
    stagger: 0.1,
    duration: 1,
  });

  // Animações dos textos
  const linhaDoTempo2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".transicao2",
      markers: false,
      scrub: 2,
      pin: true,
      end: "+=3000",
    },
  });

  const textosSecao4 = document.querySelectorAll(".secao4 h2");
  textosSecao4.forEach((texto) => {
    const split2 = new SplitText(texto, {
      type: "chars",
    });
    linhaDoTempo2.from(split2.chars, {
      opacity: 0,
      filter: "blur(20px)",
      stagger: {
        each: 0.2,
        from: "random",
      },
    });

    linhaDoTempo2.to(
      split2.chars,
      {
        opacity: 0,
        stagger: {
          each: 0.2,
          from: "random",
        },
      },
      "+=2",
    );
  });

  // THREEJS
  // CENA
  const cena = new THREE.Scene();
  // CAMERA
  const camera = new THREE.PerspectiveCamera(
    40,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );

  camera.position.z = 4;

  // RENDERIZADOR
  const renderizador = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
  });
  renderizador.setSize(window.innerWidth, window.innerHeight);

  const divDiamante = document.querySelector(".divDiamante");
  divDiamante.appendChild(renderizador.domElement);

  // INSERIR MODELO 3D
  let diamante = null;
  const loader = new GLTFLoader();
  loader.load("img/diamond-compressed.glb", (obj) => {
    diamante = obj.scene;
    diamante.position.z = -8;
    diamante.position.y = 2;

    const linhaDoTempo3 = gsap.timeline({
      scrollTrigger: {
        trigger: ".transicao2",
        scrub: 2,
        end: "+=3900",
      },
    });

    linhaDoTempo3.to(diamante.position, {
      y: 0,
      duration: 2,
    });
    linhaDoTempo3.to(
      diamante.rotation,
      {
        x: 4.7,
        duration: 2,
      },
      "<",
    );
    linhaDoTempo3.to(diamante.position, {
      z: 3.3,
      duration: 0.3,
    });
    linhaDoTempo3.to("footer", {
      opacity: 1,
      duration: 0.3,
    });

    cena.add(diamante);
  });

  // INSERIR TEXTURA
  const txtLoader = new THREE.TextureLoader();
  txtLoader.load("img/hdri.webp", async (textura) => {
    textura.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderizador);
    const ambiente = pmrem.fromEquirectangular(textura).texture;
    cena.environment = ambiente;
  });

  function animar() {
    if (diamante !== null) {
      diamante.rotation.y = diamante.rotation.y + 0.01;
    }

    renderizador.render(cena, camera);
    requestAnimationFrame(animar);
  }

  animar();
});
