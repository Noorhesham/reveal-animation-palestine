// import gsap from "gsap";
// import { CustomEase } from "gsap/CustomEase";
// import SplitType from "split-type";
// import { projectsData } from "./projects.js";

// gsap.registerPlugin(CustomEase);
// CustomEase.create("hop", "0.9, 0, 0.1, 1");

// document.addEventListener("DOMContentLoaded", () => {
//   const projectsContainer = document.querySelector(".projects");
//   const locationsContainer = document.querySelector(".locations");
//   const gridImages = gsap.utils.toArray(".img");
//   const heroImage = document.querySelector(".img.hero-img");
//   const images = gridImages.filter((img) => img !== heroImage);

//   const introCopy = new SplitType(".intro-copy h3", {
//     types: "words",
//     absolute: false,
//   });

//   const titleHeading = new SplitType(".title h1", {
//     types: "words",
//     absolute: false,
//   });

//   const allImageSources = Array.from(
//     { length: 35 },
//     (_, i) => `/img${i + 1}.jpeg`
//   );

//   const getRandomImageSet = () => {
//     const shuffled = [...allImageSources].sort(() => 0.5 - Math.random());
//     return shuffled.slice(0, 9);
//   };

//   function initializeDynamicContent() {
//     projectsData.forEach((project) => {
//       const projectItem = document.createElement("div");
//       projectItem.className = "project-item";

//       const projectName = document.createElement("p");
//       projectName.textContent = project.name;

//       const directorName = document.createElement("p");
//       directorName.textContent = project.director;

//       projectItem.appendChild(projectName);
//       projectItem.appendChild(directorName);

//       projectsContainer.appendChild(projectItem);
//     });

//     projectsData.forEach((project) => {
//       const locationItem = document.createElement("div");
//       locationItem.className = "location-item";

//       const locationName = document.createElement("p");
//       locationName.textContent = project.location;

//       locationItem.appendChild(locationName);
//       locationsContainer.appendChild(locationItem);
//     });
//   }

//   function startImageRotation() {
//     const totalCycles = 20;

//     for (let cycle = 0; cycle < totalCycles; cycle++) {
//       const randomImages = getRandomImageSet();

//       gsap.to(
//         {},
//         {
//           duration: 0,
//           delay: cycle * 0.15,
//           onComplete: () => {
//             gridImages.forEach((img, index) => {
//               const imgElement = img.querySelector("img");

//               if (cycle === totalCycles - 1 && img === heroImage) {
//                 imgElement.src = "/img5.jpeg";
//                 gsap.set(".hero-img img", { scale: 2 });
//               } else {
//                 imgElement.src = randomImages[index];
//               }
//             });
//           },
//         }
//       );
//     }
//   }

//   function setupInitialStates() {
//     gsap.set("nav", {
//       y: "-125%",
//     });

//     gsap.set(introCopy.words, {
//       y: "110%",
//     });

//     gsap.set(titleHeading.words, {
//       y: "110%",
//     });
//   }

//   function init() {
//     initializeDynamicContent();
//     setupInitialStates();
//     createAnimationTimelines();
//   }

//   init();

//   function createAnimationTimelines() {
//     const overlayTimeline = gsap.timeline();
//     const imagesTimeline = gsap.timeline();
//     const textTimeline = gsap.timeline();

//     overlayTimeline.to(".logo-line-1", {
//       backgroundPosition: "0% 0%",
//       color: "#fff",
//       duration: 1,
//       ease: "none",
//       delay: 0.5,
//       onComplete: () => {
//         gsap.to(".logo-line-2", {
//           backgroundPosition: "0% 0%",
//           color: "#fff",
//           duration: 1,
//           ease: "none",
//         });
//       },
//     });

//     overlayTimeline.to([".projects-header", ".project-item"], {
//       opacity: 1,
//       duration: 0.15,
//       stagger: 0.075,
//       delay: 1,
//     });

//     overlayTimeline.to(
//       [".locations-header", ".location-item"],
//       {
//         opacity: 1,
//         duration: 0.15,
//         stagger: 0.075,
//       },
//       "<"
//     );

//     overlayTimeline.to(".project-item", {
//       color: "#fff",
//       duration: 0.15,
//       stagger: 0.075,
//     });

//     overlayTimeline.to(
//       ".location-item",
//       {
//         color: "#fff",
//         duration: 0.15,
//         stagger: 0.075,
//       },
//       "<"
//     );

//     overlayTimeline.to([".projects-header", ".project-item"], {
//       opacity: 0,
//       duration: 0.15,
//       stagger: 0.075,
//     });

//     overlayTimeline.to(
//       [".locations-header", ".location-item"],
//       {
//         opacity: 0,
//         duration: 0.15,
//         stagger: 0.075,
//       },
//       "<"
//     );

//     overlayTimeline.to(".overlay", {
//       opacity: 0,
//       duration: 0.5,
//       delay: 1.5,
//     });

//     imagesTimeline.to(".img", {
//       clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
//       duration: 1,
//       delay: 2.5,
//       stagger: 0.05,
//       ease: "hop",
//       onStart: () => {
//         setTimeout(() => {
//           startImageRotation();
//           gsap.to(".loader", { opacity: 0, duration: 0.3 });
//         }, 1000);
//       },
//     });

//     imagesTimeline.to(images, {
//       clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
//       duration: 1,
//       delay: 2.5,
//       stagger: 0.05,
//       ease: "hop",
//     });

//     imagesTimeline.to(".hero-img", {
//       y: -50,
//       duration: 1,
//       ease: "hop",
//     });

//     imagesTimeline.to(".hero-img", {
//       scale: 4,
//       clipPath: "polygon(20% 10%, 80% 10%, 80% 90%, 20% 90%)",
//       duration: 1.5,
//       ease: "hop",
//       onStart: () => {
//         gsap.to(".hero-img img", {
//           scale: 1,
//           duration: 1.5,
//           ease: "hop",
//         });

//         gsap.to(".banner-img", { scale: 1, delay: 0.5, duration: 0.5 });
//         gsap.to("nav", { y: "0%", duration: 1, ease: "hop", delay: 0.25 });
//       },
//     });

//     imagesTimeline.to(
//       ".banner-img-1",
//       {
//         left: "40%",
//         rotate: -20,
//         duration: 1.5,
//         delay: 0.5,
//         ease: "hop",
//       },
//       "<"
//     );

//     imagesTimeline.to(
//       ".banner-img-2",
//       {
//         left: "60%",
//         rotate: 20,
//         duration: 1.5,
//         ease: "hop",
//       },
//       "<"
//     );

//     textTimeline.to(titleHeading.words, {
//       y: "0%",
//       duration: 1,
//       stagger: 0.1,
//       delay: 9.5,
//       ease: "power3.out",
//     });

//     textTimeline.to(
//       introCopy.words,
//       {
//         y: "0%",
//         duration: 1,
//         stagger: 0.1,
//         delay: 0.25,
//         ease: "power3.out",
//       },
//       "<"
//     );
//   }
// });

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import SplitType from "split-type";
import { projectsData } from "./projects.js";

gsap.registerPlugin(CustomEase);
CustomEase.create("hop", "0.9, 0, 0.1, 1");
document.addEventListener("DOMContentLoaded", () => {
  //choosing all the elements from the dom
  const projectsContainer = document.querySelector(".projects");
  const locationsContainer = document.querySelector(".locations");
  const gridImages = gsap.utils.toArray(".img");
  const heroImage = document.querySelector(".img.hero-img");
  const images = gridImages.filter((img) => img !== heroImage);
  //splitting the text of  .intro-copy & .title
  const introCopy = new SplitType(".intro-copy h3", {
    types: "words",
    absolute: false,
  });
  const titleHeading = new SplitType(".title h1", {
    types: "words",
    absolute: false,
  });
  const imgSrcs = Array.from({ length: 12 }, (_, i) => `/${i + 1}.jpg`);
  const getRandomImageSet = () => {
    const shuffled = [...imgSrcs].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 9);
  };
  function initializeDynamicContent() {
    projectsData.forEach((project) => {
      const projectItem = document.createElement("div");
      projectItem.className = "project-item";
      const projectName = document.createElement("p");
      projectName.textContent = project.name;
      const directorName = document.createElement("p");
      directorName.textContent = project.director;
      projectItem.appendChild(projectName);
      projectItem.appendChild(directorName);
      projectsContainer.appendChild(projectItem);
    });
    projectsData.forEach((project) => {
      const locationItem = document.createElement("div");
      locationItem.className = "location-item";
      const locationName = document.createElement("p");
      locationName.textContent = project.location;
      locationItem.appendChild(locationName);
      locationsContainer.appendChild(locationItem);
    });
  }
  /*
  1 هبدأ سايكل والسايكل دي عباره عن لوب هتتكرر لعدد معين
  2. هبدا اعمل ديلاي عن طريق زمن وايندكس معين 
  3. بعد كل مره الديلاي يخلص هلوب علي كل الصور واغير السورز بتاعتهم بالراندو اراي الي طلعلي من كل اوتر سايكل
  4. لما اكون عن الهيرو واخر سايكل هحط الصورة الي اانا عاوزها في النص 
  
  
  */
  function startImageRotation() {
    const totalCycles = 20;
    //for 20 times we will randomize that array
    //then using gsap we will delay each cycle with 0.15 milliseconds multiplied by the index of the cycle
    for (let cycle = 0; cycle < totalCycles; cycle++) {
      const randomImages = getRandomImageSet();
      //after the delay ends theanimation will be marked as complete
      //so we will have access to gridImages that has images in the dom and choose  each image separately
      //we will set the src of the img to the corresponding image from the randomized array via index
      //if we are in the last cycle amd the img is the hero img then we will set that src to 5th img
      gsap.to(
        {},
        {
          duration: 0,
          delay: cycle * 0.15,
          onComplete: () => {
            gridImages.forEach((img, index) => {
              const imgElement = img.querySelector("img");
              //anyways in each loop in the inner loop of the cycle animation we will access teh hero img
              //so when we are on it we will set  it tothe fifth
              if (cycle === totalCycles - 1 && img === heroImage) {
                imgElement.src = "/1.jpg";
                gsap.set(".hero-img img", { scale: 2 });
              } else {
                imgElement.src = randomImages[index];
              }
            });
          },
        }
      );
    }
  }
  function setupInitialStates() {
    gsap.set("nav", {
      y: "-125%",
    });

    gsap.set(introCopy.words, {
      y: "110%",
      opacity: 0,
    });

    gsap.set(titleHeading.words, {
      y: "110%",
      opacity: 0,
    });
  }

  function init() {
    initializeDynamicContent();
    setupInitialStates();
    createAnimationTimelines();
  }

  init();
  function createAnimationTimelines() {
    const overlayTimeline = gsap.timeline();
    const imagesTimeline = gsap.timeline();
    const textTimeline = gsap.timeline();

    overlayTimeline.to(".logo-line-1", {
      backgroundPosition: "0% 0%",
      color: "#fff",
      duration: 1,
      ease: "none",
      delay: 0.5,
      onComplete: () => {
        gsap.to(".logo-line-2", {
          backgroundPosition: "0% 0%",
          color: "#fff",
          duration: 1,
          ease: "none",
        });
      },
    });
    //reveal the projects on the left with a stagger
    overlayTimeline.to([".projects-header", ".project-item"], {
      opacity: 1,
      duration: 0.15,
      stagger: 0.075,
      delay: 1,
    });
    //reveal the locations on the right with a stagger

    overlayTimeline.to(
      [".locations-header", ".location-item"],
      {
        opacity: 1,
        duration: 0.15,
        stagger: 0.075,
      },
      "<"
    );
    //make the color of locations and projects white at the same time together
    overlayTimeline.to(".project-item", {
      color: "#fff",
      duration: 0.15,
      stagger: 0.075,
    });

    overlayTimeline.to(
      ".location-item",
      {
        color: "#fff",
        duration: 0.15,
        stagger: 0.075,
      },
      "<"
    );

    //hide both of them
    overlayTimeline.to([".projects-header", ".project-item"], {
      opacity: 0,
      duration: 0.15,
      stagger: 0.075,
    });

    overlayTimeline.to(
      [".locations-header", ".location-item"],
      {
        opacity: 0,
        duration: 0.15,
        stagger: 0.075,
      },
      "<"
    );

    overlayTimeline.to(".overlay", {
      opacity: 0,
      duration: 0.5,
      delay: 1.5,
    });
    //the second tl after the locations and projcets
    //once this animation starts after 1 second the images start to change in a random manner
    imagesTimeline.to(".img", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 1, //overall duration
      delay: 2.5,
      stagger: 0.05,
      ease: "hop",
      onStart: () => {
        setTimeout(() => {
          startImageRotation();
          gsap.to(".loader", { opacity: 0, duration: 0.3 });
        }, 1000);
      },
    });
    //hide all images exccep hero
    imagesTimeline.to(images, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      duration: 1,
      delay: 2.5,
      stagger: 0.05,
      ease: "hop",
    });

    imagesTimeline.to(".hero-img", {
      y: -50,
      duration: 1,
      ease: "hop",
    });

    imagesTimeline.to(".hero-img", {
      scale: 4,
      clipPath: "polygon(20% 10%, 80% 10%, 80% 90%, 20% 90%)",
      duration: 1.5,
      ease: "hop",
      onStart: () => {
        //scale the outer div set the scale here to 1 !
        gsap.to(".hero-img img", {
          scale: 1,
          duration: 1.5,
          ease: "hop",
        });

        gsap.to(".banner-img", { scale: 1, delay: 0.5, duration: 0.5 });
        gsap.to("nav", { y: "0%", duration: 1, ease: "hop", delay: 0.25 });
      },
    });

    imagesTimeline.to(
      ".banner-img-1",
      {
        left: "40%",
        rotate: -20,
        duration: 1.5,
        delay: 0.5,
        ease: "hop",
      },
      "<"
    );

    imagesTimeline.to(
      ".banner-img-2",
      {
        left: "60%",
        rotate: 20,
        duration: 1.5,
        ease: "hop",
      },
      "<"
    );

    textTimeline.to(titleHeading.words, {
      y: "0%",
      duration: 1,
      stagger: 0.1,
      delay: 9.5,
      ease: "power3.out",
      autoAlpha: 1,
    });

    textTimeline.to(
      introCopy.words,
      {
        y: "0%",
        duration: 1,
        stagger: 0.1,
        delay: 0.25,
        ease: "power3.out",
        autoAlpha: 1,
      },
      "<"
    );
  }
});
// 1 randomize array 2split text new way with clippath 3 position text animation on logo 4 cycles for loop woth the delay animation
